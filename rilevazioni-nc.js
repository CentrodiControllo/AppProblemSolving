const ncIdPattern = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/;
const ncOrigins = {interna:'Interna',cliente:'Cliente',fornitore:'Fornitore','non-specificata':'Non specificata'};
const ncDefects = {dimensionale:'Dimensionale',superficiale:'Superficiale',funzionale:'Funzionale',
  saldatura:'Saldatura',montaggio:'Montaggio',imballaggio:'Imballaggio',altro:'Altro','non-specificato':'Non specificato'};
const ncRate = new Intl.NumberFormat('it-IT',{minimumFractionDigits:2,maximumFractionDigits:2});
let ncInbox = new Map();
let ncGateway;
let ncUnsubscribe;
let ncMessage = 'Accedi a Firebase per vedere le rilevazioni condivise.';
let ncPending = false;

function isNcCase(item) {
  return typeof item?.ncObservationId === 'string' && ncIdPattern.test(item.ncObservationId);
}

function archiveWithoutNc(archive) {
  const cases = archive.cases.filter(item => !isNcCase(item));
  return cases.length === archive.cases.length ? archive :
    {...archive,cases,pin:cases.some(item => item.id === archive.pin) ? archive.pin : null};
}

function ncDescription(data) {
  const text = [
    'Origine: ' + (ncOrigins[data.origin] || 'Non specificata') + '.',
    'Categoria del difetto: ' + (ncDefects[data.defect] || 'Non specificato') + '.'
  ];
  for (const [key,label] of [['total','Lotto'],['checked','Controllati'],['failed','Non conformi']]) {
    if (Number.isSafeInteger(data[key]) && data[key] >= 0) text.push(label + ': ' + data[key] + '.');
  }
  if (Number.isSafeInteger(data.checked) && data.checked > 0 &&
      Number.isSafeInteger(data.failed) && data.failed >= 0 && data.failed <= data.checked) {
    text.push('Difettosità: ' + ncRate.format(data.failed / data.checked * 100) + '%.');
  }
  return text.join(' ');
}

const ncArchivedStatus = value => typeof value === 'string' && value.startsWith('archived_');

function ncCaseVisible(item) {
  if (!isNcCase(item)) return true;
  const remote = ncInbox.get(item.ncObservationId);
  return remote ? !ncArchivedStatus(remote.status) : item.ncArchived !== true;
}

async function removeNcCase(item) {
  if (ncPending || !confirm('Sei sicuro di voler rimuovere il fascicolo, la rilevazione e l’attività collegata? Puoi ripristinarli in ToDoApp, sotto Rilevazioni rimosse.')) return;
  const key = item.ncObservationId;
  const data = ncInbox.get(key);
  if (!data || !ncGateway || ncArchivedStatus(data.status)) {
    alert('La rilevazione non è disponibile. Verifica la connessione e riprova.');
    return;
  }
  ncPending = true;
  try {
    const status = await changeNcRemote(key,'archived_' + data.status,data.status,ncGateway);
    ncInbox.set(key,{...data,status});
    item.ncArchived = true;
    save();
    go('Home');
  } catch {
    alert('Rimozione non riuscita. Riapri la rilevazione dalla Home e riprova.');
  } finally {
    ncPending = false;
    mountNcInbox();
  }
}

const ncPrivateStorage = 'todoapp-nc-local-v1:';
const ncFieldDefinitions = [
  ['observed','Data e ora della rilevazione','datetime-local'],
  ['origin','Origine','select'],
  ['company','Nome azienda','text'],
  ['article','Codice articolo','text'],
  ['lot','Lotto','text'],
  ['defect','Tipologia di difetto','text'],
  ['description','Descrizione del difetto','textarea'],
  ['started','Data di inizio del problema','date'],
  ['total','Quantità totale del lotto','number'],
  ['checked','Quantità controllata','number'],
  ['failed','Quantità non conforme','number'],
  ['containment','Azione di contenimento','textarea'],
  ['notes','Note aggiuntive','textarea']
];
const ncFieldKeys = new Set(ncFieldDefinitions.map(([key]) => key));

function ncOriginalFields(key, shared) {
  let privateRecord;
  try {
    privateRecord = JSON.parse(localStorage.getItem(ncPrivateStorage + key));
  } catch {
    // The shared data remains available if the private record cannot be read.
  }
  if (privateRecord?.id === key && privateRecord.fields && privateRecord.archived !== true) {
    return {source:'browser',fields:Object.fromEntries(Object.entries(privateRecord.fields)
      .filter(([name,value]) => ncFieldKeys.has(name) && typeof value === 'string'))};
  }
  if (!shared) return null;
  const fields = {};
  if (shared.origin !== 'non-specificata' && Object.hasOwn(ncOrigins,shared.origin)) fields.origin = ncOrigins[shared.origin];
  if (shared.defect !== 'non-specificato' && Object.hasOwn(ncDefects,shared.defect)) fields.defect = ncDefects[shared.defect];
  for (const name of ['total','checked','failed']) {
    if (Number.isSafeInteger(shared[name]) && shared[name] >= 0) fields[name] = String(shared[name]);
  }
  return {source:'firebase',fields};
}

function ncFieldRate(fields) {
  if (fields.checked == null || fields.checked === '' || fields.failed == null || fields.failed === '') return '';
  const checked = Number(fields.checked), failed = Number(fields.failed);
  if (!Number.isSafeInteger(checked) || checked <= 0 || !Number.isSafeInteger(failed) ||
      failed < 0 || failed > checked) return '';
  if (fields.total != null && fields.total !== '') {
    const total = Number(fields.total);
    if (!Number.isSafeInteger(total) || total < checked) return '';
  }
  return ncRate.format(failed / checked * 100) + '%';
}

function renderNcFields(item) {
  const section = document.createElement('section');
  section.className = 'nc-case-fields';
  section.setAttribute('aria-labelledby','nc-case-fields-title');
  const heading = document.createElement('h2');
  heading.id = 'nc-case-fields-title';
  heading.textContent = 'Dati della rilevazione NC';
  const notice = document.createElement('p');
  notice.textContent = item.ncSource === 'browser'
    ? 'Scheda ripresa da ToDoApp in questo browser. Puoi modificare tutti i campi per il fascicolo.'
    : 'Qui trovi i dati condivisi da ToDoApp. Puoi completare o correggere tutti i campi in questo browser.';
  const grid = document.createElement('div');
  grid.className = 'nc-case-grid';
  const status = document.createElement('p');
  status.setAttribute('role','status');
  const rate = document.createElement('output');
  rate.setAttribute('aria-live','polite');
  const fields = item.ncFields ?? {};
  rate.value = ncFieldRate(fields) || '—';
  for (const [key,labelText,type] of ncFieldDefinitions) {
    const label = document.createElement('label');
    label.textContent = labelText;
    const input = document.createElement(type === 'textarea' || type === 'select' ? type : 'input');
    input.name = key;
    if (type === 'select') {
      for (const choice of ['','Interna','Cliente','Fornitore']) input.add(new Option(choice || 'Da definire',choice));
    } else if (type === 'textarea') {
      input.rows = 3;
      label.className = 'nc-case-wide';
    } else {
      input.type = type;
      if (type === 'number') {
        input.min = '0';
        input.max = String(Number.MAX_SAFE_INTEGER);
        input.step = '1';
        input.inputMode = 'numeric';
        input.addEventListener('input', () => {
          rate.value = ncFieldRate({...item.ncFields,[key]:input.value}) || '—';
        });
      }
    }
    input.value = fields[key] ?? '';
    input.addEventListener('change', () => {
      if (!input.reportValidity()) return;
      const previous = item.ncFields;
      item.ncFields = {...previous,[key]:input.value};
      if (!save()) {
        item.ncFields = previous;
        input.value = previous?.[key] ?? '';
      } else {
        status.textContent = 'Modifica salvata nel fascicolo su questo browser.';
      }
      rate.value = ncFieldRate(item.ncFields ?? {}) || '—';
    });
    label.append(input);
    grid.append(label);
  }
  const calculation = document.createElement('p');
  calculation.append('Difettosità: ',rate,' (non conformi ÷ controllati × 100)');
  const actions = document.createElement('div');
  actions.className = 'nc-case-actions';
  const update = document.createElement('button');
  update.type = 'button';
  update.textContent = 'Ricarica i dati da ToDoApp';
  update.addEventListener('click', () => {
    const original = ncOriginalFields(item.ncObservationId,ncInbox.get(item.ncObservationId));
    if (!original) {
      status.textContent = 'I dati di origine non sono disponibili in questo browser.';
      return;
    }
    if (!confirm('Sostituire i campi di questa scheda con i dati disponibili in ToDoApp? Le analisi e le azioni del fascicolo verranno conservate.')) return;
    const previous = {ncFields:item.ncFields,ncSource:item.ncSource};
    item.ncFields = original.fields;
    item.ncSource = original.source;
    if (!save()) {
      Object.assign(item,previous);
      return;
    }
    const refreshed = renderNcFields(item);
    section.replaceWith(refreshed);
    refreshed.querySelector('[role=status]').textContent = 'Dati ricaricati da ToDoApp.';
  });
  actions.append(update);
  section.append(heading,notice,grid,calculation,actions,status);
  return section;
}

function mountNcInbox() {
  if (page !== 'Home' || current) return;
  let section = $('nc-inbox');
  if (!section) {
    section = document.createElement('section');
    section.id = 'nc-inbox';
    section.className = 'home-favorites';
    $('main').append(section);
  }
  const heading = document.createElement('h2');
  heading.textContent = 'Rilevazioni da elaborare';
  const notice = document.createElement('p');
  notice.setAttribute('role','status');
  notice.textContent = ncMessage;
  const list = document.createElement('div');
  list.className = 'grid';
  for (const [key,data] of ncInbox) {
    if (ncArchivedStatus(data.status)) continue;
    const row = document.createElement('article');
    row.className = 'panel';
    const title = document.createElement('h3');
    title.style.overflowWrap = 'anywhere';
    title.textContent = 'NC-' + key.toUpperCase();
    const excerpt = document.createElement('p');
    const date = data.createdAt?.toDate?.();
    excerpt.textContent = (date ? date.toLocaleDateString('it-IT') + ' · ' : '') + ncDescription(data);
    const button = document.createElement('button');
    button.type = 'button';
    button.disabled = ncPending;
    button.textContent = data.status === 'todo' ? 'Crea fascicolo' : 'Apri fascicolo';
    button.addEventListener('click', () => void openNcCase(key));
    row.append(title,excerpt,button);
    list.append(row);
  }
  section.replaceChildren(heading,notice,list);
}

function watchNcInbox(connection) {
  ncUnsubscribe?.();
  ncUnsubscribe = undefined;
  ncGateway = connection;
  ncInbox = new Map();
  ncMessage = connection ? 'Caricamento delle rilevazioni…' :
    'Accedi con l’account Firebase autorizzato per vedere le rilevazioni condivise.';
  mountNcInbox();
  if (!connection) return;
  const {db,dbSdk} = connection;
  ncUnsubscribe = dbSdk.onSnapshot(dbSdk.collection(db,'rilevazioni_nc'),
    {includeMetadataChanges:true}, snapshot => {
      if (ncGateway !== connection || snapshot.metadata.fromCache) return;
      ncInbox = new Map(snapshot.docs
        .filter(doc => ncIdPattern.test(doc.id))
        .map(doc => [doc.id,doc.data()]));
      ncMessage = [...ncInbox.values()].some(data => !ncArchivedStatus(data.status))
        ? '' : 'Nessuna rilevazione condivisa da elaborare.';
      if (isNcCase(getC()) && !ncCaseVisible(getC())) go('Home');
      else if (page === 'Home' && !current) home();
      else if (page === 'Fascicoli' && !current) listCases();
    }, () => {
      if (ncGateway !== connection) return;
      ncInbox = new Map();
      ncMessage = 'Rilevazioni non disponibili. Verifica la connessione e i permessi Firebase.';
      mountNcInbox();
    });
}

async function changeNcRemote(key, status, expected, connection) {
  if (!connection || connection.auth.currentUser?.uid !== connection.uid) throw Error('Sessione Firebase assente.');
  const {db,dbSdk} = connection;
  return dbSdk.runTransaction(db, async transaction => {
    if (ncGateway !== connection || connection.auth.currentUser?.uid !== connection.uid) throw Error('Sessione cambiata.');
    const ref = dbSdk.doc(db,'rilevazioni_nc',key);
    const snap = await transaction.get(ref);
    if (!snap.exists()) throw Error('Rilevazione non disponibile.');
    const actual = snap.data().status;
    if (actual === status) return actual;
    if (actual !== expected) throw Error('Stato aggiornato da un altro dispositivo.');
    transaction.update(ref,{status});
    return status;
  });
}

async function openNcCase(key) {
  const data = ncInbox.get(key);
  if (!data || !ncGateway || ncPending || ncArchivedStatus(data.status)) return;
  const connection = ncGateway;
  const description = ncDescription(data);
  const title = 'NC-' + key.toUpperCase();
  const prior = s.cases.find(item => item.ncObservationId === key);
  const original = ncOriginalFields(key,data);
  const item = prior || {id:key,ncObservationId:key,title,description,type:'Non conformità',
    ncFields:original.fields,ncSource:original.source,
    date:original.fields.observed?.slice(0,10) || data.createdAt?.toDate?.()?.toISOString().slice(0,10) || today(),
    code:'',process:'',tags:'',
    priority:'Media',status:data.status === 'done' ? 'Chiuso' : 'In analisi',notes:'',effect:'',
    rootCause:'',rootProof:'',verifyDate:'',goal:'',effectiveness:{},tools:[],actions:[]};
  if (!prior) {
    if (s.cases.some(existing => existing.id === item.id)) {
      ncMessage = 'Il riferimento è già usato da un altro fascicolo.';
      mountNcInbox();
      return;
    }
    s.cases.unshift(item);
    if (!save()) {
      s.cases.shift();
      return;
    }
  }
  ncPending = true;
  try {
    if (data.status === 'todo') await changeNcRemote(key,'doing','todo',connection);
    if (ncGateway !== connection) return;
    const updated = ncInbox.get(key)?.status || data.status;
    const previousStatus = item.status;
    item.status = updated === 'done' ? 'Chiuso' : 'In analisi';
    const wasArchived = item.ncArchived === true;
    delete item.ncArchived;
    const needsFields = !item.ncFields;
    if (needsFields) {
      item.ncFields = original.fields;
      item.ncSource = original.source;
    }
    if (previousStatus !== item.status || wasArchived || needsFields) save();
    if (!prior || data.status === 'todo') {
      prepareGeminiDraft(item.id,description + ' Aiutami a impostare l’analisi del problema, un passo alla volta.',true);
    }
    openCase(item.id);
  } catch {
    ncMessage = 'Fascicolo conservato nel browser. Avvio non sincronizzato: riprova dalla Home.';
  } finally {
    ncPending = false;
    mountNcInbox();
  }
}

function mountNcCaseNotice(item) {
  if (!isNcCase(item)) return;
  const notice = document.createElement('p');
  notice.textContent = 'Fascicolo NC · I dettagli che aggiungi restano su questo dispositivo. Solo lo stato viene aggiornato in ToDoApp.';
  const label = $('case-status');
  label.before(notice);
  const measurements = document.querySelector('section[aria-label="Raccolta dati"]');
  measurements?.before(renderNcFields(item));
}

async function syncNcCaseStatus(item,value) {
  const select = $('case-status');
  const message = $('closure-message');
  const old = item.status === 'Chiuso' ? 'done' : 'doing';
  const next = value === 'Chiuso' ? 'done' : 'doing';
  if (old === next) return true;
  if (localStorage.getItem(KEY) !== localSource) {
    select.value = item.status;
    message.textContent = 'Il fascicolo è cambiato in un’altra scheda. Ricarica prima di modificare lo stato.';
    return false;
  }
  select.disabled = true;
  try {
    await changeNcRemote(item.ncObservationId,next,old,ncGateway);
    return true;
  } catch {
    select.value = item.status;
    message.textContent = 'Stato non aggiornato in ToDoApp. Verifica la sessione e riapri la rilevazione dalla Home prima di riprovare.';
    return false;
  } finally {
    select.disabled = false;
  }
}
