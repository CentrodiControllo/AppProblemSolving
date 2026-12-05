const casePath = [
  ['Problema','Descrivi dove e quando hai osservato il problema e quanti pezzi sono coinvolti.'],
  ['Misure','Registra le osservazioni nella raccolta dati.'],
  ['Cause','Usa il Pareto per scegliere da dove partire, poi verifica l’ipotesi con i 5 Perché e una prova.'],
  ['Contromisure','Definisci le azioni, il responsabile e la scadenza.'],
  ['Verifica','Confronta prima e dopo con lo stesso metodo di misura e condizioni comparabili.'],
  ['Chiuso','Controlla il riepilogo A3 e chiudi il fascicolo.']
];
const caseText = value => String(value ?? '').trim();

function caseMilestones(c) {
  const description = caseText(c.description);
  return [
    /\d/.test(description) && description.length >= 40,
    Boolean(caseText(c.notes)) || guidedNormalizeRows(c.measurements,measurementSheet)
      .some(row=>row.some(value=>value.trim())),
    Boolean(caseText(c.rootCause) && caseText(c.rootProof)),
    c.actions.length > 0,
    closureChecks(c).hasEvidence,
    c.status === 'Chiuso'
  ];
}

function caseWritingChecks(c) {
  const messages = [];
  if (!/\d/.test(c.description ?? '')) messages.push('Descrizione: indica quanti pezzi o quanto è lo scostamento.');
  if (caseText(c.description) && !/(requisito|limite|specifica|tolleranza)/i.test(c.description))
    messages.push('Descrizione: indica il requisito o il limite di riferimento.');
  if (/\b(forse|probabilmente|credo|sembra|dovrebbe)\b/i.test(c.rootCause ?? ''))
    messages.push('Causa radice: sembra un’ipotesi. Indica come la verifichi.');
  if (caseText(c.rootCause) && !caseText(c.rootProof)) messages.push('Causa radice: aggiungi la prova che la sostiene.');
  if (c.priority === 'Alta' && !c.actions.some(action=>action.kind==='Contenimento'))
    messages.push('Priorità alta: valuta un’azione di contenimento.');
  if (c.actions.some(action=>!/^\p{L}+(?:are|ere|ire|rre)\b/iu.test(caseText(action.title))))
    messages.push('Azioni: prova a iniziare il titolo con un verbo, ad esempio «Sostituire la dima».');
  if (c.actions.some(action=>!caseText(action.owner)||!action.date))
    messages.push('Azioni: indica responsabile e scadenza per ogni azione.');
  if (/\b(errore|colpa|svista|distrazion\w*|disattenzion\w*|dimentic\w*|operator\w*)\b/i.test(c.rootCause ?? ''))
    messages.push('Causa radice: l’errore umano è un punto di partenza, non una causa. Chiediti perché era possibile: distrazione, dimenticanza, sbaglio di valutazione o violazione? Il pezzo permette di sbagliare? C’erano fretta, fine turno o istruzioni poco chiare? Lo stesso errore è capitato ad altri operatori?');
  if (c.actions.some(action=>action.kind!=='Contenimento'&&/\b(formazion\w*|formar\w*|addestr\w*|sensibilizz\w*|richiam\w*|avvis\w*|riunion\w*)/i.test(caseText(action.title))))
    messages.push('Azioni: formazione, richiami e avvisi da soli di rado eliminano la causa. Se l’errore era involontario, valuta qualcosa che lo renda impossibile o subito visibile: pezzi non confondibili, un blocco, una checklist, un segnale.');
  if (caseText(c.rootCause) && c.actions.length && !c.actions.some(action=>(caseActionKinds.includes(action.kind)?action.kind:'Correttiva')!=='Contenimento'))
    messages.push('Azioni: ci sono solo azioni di contenimento. Proteggono il cliente ma non eliminano la causa: aggiungi un’azione correttiva.');
  const evidence = [c.effect,c.effectiveness?.baseline,c.effectiveness?.result].map(caseText).filter(Boolean).join(' ');
  if (evidence && !/\d/.test(evidence)) messages.push('Verifica: aggiungi dati misurabili prima e dopo.');
  return messages;
}

function refreshCasePath(c = getC()) {
  const path = $('case-path');
  if (!path || !c) return;
  const states = caseMilestones(c);
  path.innerHTML = casePath.map(([label],i)=>'<li class="'+(states[i]?'ok':'')+'">'
    +(states[i]?'<span aria-label="Completato">✓</span> ':'')+esc(label)+'</li>').join('');
  const next = states.indexOf(false);
  $('case-next').textContent = next < 0 ? 'Percorso completato.' : 'Prossimo passo · '+casePath[next][1];
  const messages = caseWritingChecks(c);
  $('case-writing-checks').innerHTML = messages.length
    ? '<ul>'+messages.map(message=>'<li>'+esc(message)+'</li>').join('')+'</ul>'
    : '<p>Nessun suggerimento dai controlli automatici.</p>';
}

function verificationDateField(c) {
  return '<label for="case-verify-date">Data verifica efficacia prevista</label>'+caseHint('verifyDate')
    +'<input id="case-verify-date" type="date" value="'+esc(c.verifyDate)+'" onchange="change(\'verifyDate\',this.value)">';
}
function actionKindField(action) {
  const kind = caseActionKinds.includes(action.kind)?action.kind:'Correttiva';
  return '<label>Tipo di azione<select onchange="actionChange(\''+esc(action.id)+'\',\'kind\',this.value)">'
    +caseActionKinds.map(name=>'<option'+(kind===name?' selected':'')+'>'+name+'</option>').join('')
    +'</select></label>'+guidedHint('Contenimento: protegge subito il cliente. Correttiva: elimina la causa. Preventiva: riduce il rischio che si ripeta altrove.');
}
function refreshActionDeadlines(c) {
  const actions = new Map(c.actions.map(action=>[action.id,action]));
  document.querySelectorAll('[data-action-deadline]').forEach(input=>{
    const action = actions.get(input.dataset.actionDeadline);
    const late = Boolean(action?.date && !action.done && action.date < today());
    input.classList.toggle('late',late);
    input.nextElementSibling.hidden = !late;
  });
}
function verificationBadge(c) {
  if (!c.verifyDate || c.verifyDate > today()) return '';
  const label = c.status === 'Chiuso'
    ? (!closureChecks(c).hasEvidence ? 'Verifica mancante' : '')
    : 'Da verificare';
  return label ? '<span class="case-verification-badge">'+label+'</span>' : '';
}

function openA3() {
  const c = getC();
  if (!c) return;
  $('main').innerHTML = '<div class="row noprint a3-controls">'+btn('← Torna al fascicolo','detail()')+' '
    +btn('Stampa / Salva PDF','window.print()')+'</div>'+a3Html(c);
  $('case-a3-title').focus();
}

function a3Html(c) {
  const lines = values => values.filter(value=>caseText(value)).map(value=>'<p>'+esc(value)+'</p>').join('');
  const field = (label,value) => caseText(value) ? label+': '+value : '';
  const block = (number,title,body) => '<section class="a3-b'+number+'"><h2>'+number+' · '+title+'</h2>'
    +(body||'<p>Da compilare.</p>')+'</section>';
  const open = c.actions.filter(action=>!action.done).length;
  const groups = caseActionKinds.map(kind=>{
    const actions = c.actions.filter(action=>(caseActionKinds.includes(action.kind)?action.kind:'Correttiva')===kind);
    return actions.length?'<h3>'+kind+'</h3><ul>'+actions.map(action=>'<li>'+esc(action.title||'Azione senza titolo')
      +' · '+esc(action.owner||'Responsabile da definire')+' · '+esc(action.date||'Scadenza da definire')
      +' · '+(action.done?'Completata':'Aperta')+'</li>').join('')+'</ul>':'';
  }).join('');
  return '<article class="case-a3"><h1 id="case-a3-title" tabindex="-1">'+esc(c.title||'Fascicolo senza titolo')+'</h1>'
    +'<p class="a3-total">Strumenti usati: '+c.tools.length+' · Azioni: '+c.actions.length+' ('+open+' aperte) · Passi completati: '
    +caseMilestones(c).filter(Boolean).length+' su '+casePath.length+'</p><div class="a3-grid">'
    +block(1,'Problema',lines([c.description,field('Codice',c.code),field('Processo',c.process),field('Data',c.date),field('Priorità',c.priority)]))
    +block(2,'Situazione attuale',lines([...guidedReportRows(guidedNormalizeRows(c.measurements,measurementSheet),measurementSheet),c.notes]))
    +block(3,'Obiettivo',lines([c.goal||c.effectiveness?.target]))
    +block(4,'Cause',lines([c.rootCause,field('Prova',c.rootProof),...c.tools.flatMap(guidedToolReport)]))
    +block(5,'Contromisure',groups)
    +block(6,'Verifica',lines([...effectivenessFields.map(([key,label])=>field(label,c.effectiveness?.[key])),c.effect,field('Verifica prevista',c.verifyDate)]))
    +'</div></article>';
}
function bindCaseLiveChecks() {
  $('main').querySelectorAll('[data-case-draft]').forEach(input=>{
    input.addEventListener('input',()=>{
      refreshCasePath({...getC(),[input.dataset.caseDraft]:input.value});
    });
  });
}
