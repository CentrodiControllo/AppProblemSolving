const toolGuides = {
  "5 Why": [
    "Parti da un effetto osservabile e misurabile.",
    "Indica la prima spiegazione che vuoi verificare.",
    "Chiediti perché si verifica la condizione precedente.",
    "Cerca un fattore nel processo o nel metodo.",
    "Risali alla condizione che permette al problema di ripetersi.",
    "Prosegui se serve per arrivare a una causa su cui puoi intervenire.",
    "Riassumi la causa più plausibile e indica se è ancora un’ipotesi.",
    "Annota la prova, il risultato e i dubbi rimasti."
  ],
  "Ishikawa": [
    "Descrivi l’effetto che vuoi spiegare, con numeri se disponibili.",
    "Considera istruzioni, sequenza e modalità di lavoro.",
    "Considera attrezzatura, regolazioni e manutenzione.",
    "Considera specifiche, lotti e differenze tra fornitori.",
    "Considera formazione, carico di lavoro e condizioni operative.",
    "Considera strumenti, metodo di misura e taratura.",
    "Considera temperatura, umidità, luce e altre condizioni.",
    "Per ogni ipotesi, annota come la proverai e cosa hai osservato."
  ],
  "5W2H": [
    "Che cosa succede? Specifica prodotto, difetto o attività.",
    "Perché è importante? Indica l’impatto o lo scopo.",
    "Dove succede? Scrivi sede, linea e fase.",
    "Quando succede? Scrivi periodo, turno o frequenza.",
    "Chi è coinvolto? Indica ruoli e responsabilità.",
    "Come avviene? Descrivi il passaggio osservato.",
    "Quanto vale? Indica numero, costo o tempo con unità e denominatore."
  ],
  "8D": [
    "Indica persone, ruoli e referente della squadra.",
    "Descrivi dove, quando e quanto osservato rispetto al requisito.",
    "Scrivi come proteggi il cliente o fermi i lotti in sospeso.",
    "Indaga sia perché il difetto nasce sia perché non viene rilevato.",
    "Indica le azioni scelte e il criterio per verificarle.",
    "Registra cosa hai fatto e confronta i risultati con l’obiettivo.",
    "Aggiorna istruzioni, controlli o formazione per evitare ricadute.",
    "Registra chiusura, evidenze, approvazione e lezioni apprese."
  ],
  "PDCA": [
    "Definisci problema, obiettivo, dati iniziali e prova.",
    "Indica cosa hai provato, in quali condizioni e su quali pezzi.",
    "Confronta prima e dopo rispetto al criterio deciso in partenza.",
    "Standardizza il risultato o imposta un nuovo ciclo con ciò che hai imparato."
  ],
  "A3": [
    "Spiega perché il problema è importante e per chi.",
    "Riporta lo stato attuale, la misura e il periodo osservato.",
    "Fissa un traguardo con valore, unità e scadenza.",
    "Riporta le ipotesi principali e le evidenze che le sostengono.",
    "Descrivi le contromisure scelte e il perché.",
    "Assegna chi fa cosa e entro quando.",
    "Documenta il risultato, il controllo nel tempo e l’eventuale nuovo ciclo."
  ],
  "5S": [
    "Individua ciò che serve e separa il superfluo.",
    "Decidi un posto riconoscibile per gli oggetti necessari.",
    "Registra cosa pulire e quali anomalie emergono.",
    "Definisci uno standard visibile e chi lo verifica.",
    "Indica come mantenere e verificare lo standard nel tempo."
  ],
  "Matrice priorità": [
    "Elenca le opzioni che vuoi confrontare.",
    "Indica i criteri e concorda i pesi prima di assegnare i voti.",
    "Scrivi le ragioni dei punteggi o usa la tabella guidata qui sotto.",
    "Indica la scelta e gli eventuali vincoli che il punteggio non coglie."
  ],
  "RCA": [
    "Descrivi il difetto e il requisito che non è stato rispettato.",
    "Riporta fatti osservati, misure e condizioni, incluse quelle in cui il difetto non appare.",
    "Elenca cause alternative senza considerarle già dimostrate.",
    "Descrivi prove, confronti e cosa smentirebbe ciascuna ipotesi.",
    "Indica la causa sostenuta dai dati e i limiti della verifica."
  ],
  "Piano azioni": [
    "Scrivi il risultato che il piano deve ottenere.",
    "Elenca le azioni concrete, distinguendo contenimento e correzione della causa.",
    "Assegna un referente per ogni azione.",
    "Stabilisci una data per ciascun impegno.",
    "Spiega con quale metrica e in quale periodo misurerai l’efficacia."
  ]
};
const toolSheets = {
  "Pareto": {
    "title": "Dati per il grafico",
    "intro": "Usa una categoria per riga e la stessa unità per tutte le quantità. Per esempio: Graffi, 8 casi. Il grafico si aggiorna mentre compili.",
    "columns": [
      [
        "Categoria",
        "Graffi"
      ],
      [
        "Quantità",
        "8",
        "decimal"
      ]
    ]
  },
  "Ishikawa": {
    "title": "Ipotesi da verificare",
    "intro": "Usa i campi sopra per il diagramma. Qui puoi tenere il registro delle verifiche.",
    "columns": [
      [
        "Categoria",
        "Macchina"
      ],
      [
        "Ipotesi",
        "Sede usurata"
      ],
      [
        "Come verificarla",
        "Misura dimensionale"
      ],
      [
        "Esito",
        "Da verificare"
      ]
    ]
  },
  "5 Why": {
    "title": "Verifiche dei perché",
    "intro": "Per ogni passaggio importante, indica come cercare una prova.",
    "columns": [
      [
        "Passaggio",
        "Perché 1"
      ],
      [
        "Prova o dato da cercare",
        "Misurare la pressione"
      ],
      [
        "Risultato",
        "Da verificare"
      ]
    ]
  },
  "8D": {
    "title": "Verifica delle azioni",
    "intro": "Tieni traccia dell’esecuzione e della verifica delle azioni permanenti.",
    "columns": [
      [
        "Azione",
        "Controllare la dima"
      ],
      [
        "Responsabile",
        "Qualità"
      ],
      [
        "Scadenza",
        "",
        "date"
      ],
      [
        "Verifica",
        "Controllo su tre lotti"
      ]
    ]
  },
  "PDCA": {
    "title": "Risultati della prova",
    "intro": "Confronta valori con la stessa unità e in condizioni comparabili.",
    "columns": [
      [
        "Indicatore",
        "Scarti"
      ],
      [
        "Prima",
        "8",
        "decimal"
      ],
      [
        "Obiettivo",
        "3",
        "decimal"
      ],
      [
        "Dopo",
        "2",
        "decimal"
      ],
      [
        "Unità",
        "%"
      ]
    ]
  },
  "A3": {
    "title": "Indicatori del progetto",
    "intro": "Registra uno scostamento per riga usando sempre la stessa unità.",
    "columns": [
      [
        "Indicatore",
        "Scarti"
      ],
      [
        "Attuale",
        "8",
        "decimal"
      ],
      [
        "Obiettivo",
        "3",
        "decimal"
      ],
      [
        "Risultato",
        "2",
        "decimal"
      ],
      [
        "Unità",
        "%"
      ]
    ]
  },
  "5S": {
    "title": "Controlli e azioni",
    "intro": "Usa una riga per ciascun controllo o osservazione.",
    "columns": [
      [
        "Controllo",
        "Utensili al loro posto"
      ],
      [
        "Esito",
        "Da migliorare"
      ],
      [
        "Prossima azione",
        "Etichettare le sedi"
      ]
    ]
  },
  "Matrice priorità": {
    "title": "Confronto delle alternative",
    "intro": "Inserisci un criterio per riga. Usa voti da 1 a 5, dove 5 è il più favorevole. Usi lo stesso peso quando confronti quel criterio tra alternative.",
    "columns": [
      [
        "Alternativa",
        "Dima"
      ],
      [
        "Criterio",
        "Efficacia"
      ],
      [
        "Peso",
        "3",
        "decimal"
      ],
      [
        "Voto (1–5)",
        "5",
        "score"
      ]
    ]
  },
  "RCA": {
    "title": "Registro delle evidenze",
    "intro": "Collega ciascuna ipotesi a una prova e registra l’esito.",
    "columns": [
      [
        "Ipotesi",
        "Lubrificante a freddo"
      ],
      [
        "Verifica",
        "Prova con due gruppi"
      ],
      [
        "Evidenza",
        "Misure per lotto"
      ],
      [
        "Esito",
        "Da verificare"
      ]
    ]
  },
  "Piano azioni": {
    "title": "Piano di lavoro",
    "intro": "Qui puoi pianificare le attività. Per collegarle a ToDoApp usa le Azioni correttive del fascicolo.",
    "columns": [
      [
        "Azione",
        "Controllare la dima"
      ],
      [
        "Responsabile",
        "Qualità"
      ],
      [
        "Scadenza",
        "",
        "date"
      ],
      [
        "Criterio di efficacia",
        "Nessun errore su tre lotti"
      ]
    ]
  }
};

const measurementSheet = {
  title:"Raccolta dati",
  intro:"Usa una riga per ogni misura o controllo. Registra lotto e momento per confrontare condizioni diverse. Per un’osservazione senza numero lascia vuoto il valore e scrivi la nota.",
  columns:[["Data","","date"],["Lotto / turno","Lotto 24 / mattina"],["Caratteristica","Tensione"],["Valore","9,37","decimal"],["Unità","V"],["Osservazione / fonte","Pezzo 2, prova a −40 °C"]]
};

const caseFieldGuidance = {
  title:["Scegli un nome che faccia riconoscere subito prodotto, fase e problema.","Relè · tensione troppo alta nel collaudo a freddo."],
  type:["Scegli se stai gestendo un requisito mancato, un reclamo, un miglioramento o una prevenzione."],
  code:["Indica il codice prodotto o il riferimento tecnico, se disponibile."],
  process:["Scrivi la fase, la macchina o il reparto in cui si osserva il problema."],
  date:["Indica la data di apertura del fascicolo. Nella descrizione puoi indicare tutto il periodo osservato."],
  tags:["Aggiungi parole brevi per ritrovare fascicoli simili.","Collaudo, relè, lotto 24."],
  status:["Aggiorna lo stato quando inizi l’analisi o chiudi il fascicolo dopo la verifica."],
  priority:["Valuta l’impatto su cliente, sicurezza, qualità o tempi, e l’urgenza di intervenire."],
  description:["Scrivi cosa hai osservato, dove e quando, quanti pezzi sono coinvolti e rispetto a quale requisito.","A −40 °C dopo 60 min, 2 relè su 5 superano il limite di 9,0 V."],
  notes:["Riporta fatti osservati, lotto, turno, misura o documento. Nella raccolta dati puoi registrare ogni osservazione in una riga.","Pezzo 2 del lotto 24: 9,37 V, strumento verificato."],
  effect:["Confronta prima e dopo, a parità di condizioni. Riporta campione, risultato, confronto con l’obiettivo e prossima verifica.","Da 6 pezzi fuori limite su 12 a 0 su 12 nella prova. Da confermare su altri lotti."],
  rootCause:["Indica il meccanismo che produce il problema. Usa la prova per distinguere una causa da un’ipotesi.","La dima usurata lascia muovere il relè durante il montaggio."],
  rootProof:["Descrivi il confronto o la prova che collega la causa al difetto.","Su 5 pezzi con dima usurata si osservano 2 fuori limite. Con dima integra, 0 su 5 nelle stesse condizioni."],
  goal:["Definisci un risultato misurabile e in quale periodo verificarlo.","Al massimo 1 relè su 50 oltre 9,0 V nei prossimi tre lotti."],
  verifyDate:["Indica la data prevista per controllare che il risultato si mantenga. Registra la data effettiva nella verifica."],
  actionTitle:["Scrivi un’attività concreta, iniziando con un verbo.","Verificare l’usura della dima."],
  owner:["Indica chi risponde dell’azione."],
  actionDate:["Scegli entro quando eseguire l’azione."],
  done:["Spunta quando l’azione è stata eseguita. Verifica poi se è stata efficace nel campo dedicato."]
};

function guidedHint(message, example) {
  return '<small class="guided-hint">'+esc(message)+'</small>'
    +(example?'<details class="guided-example"><summary>Vedi esempio</summary><p>'+esc(example)+'</p></details>':'');
}

const caseExampleGroups = {
  rele:{
    description:['I relè non funzionano bene.','A −40 °C dopo 60 min, 2 relè su 5 superano 9,0 V: 9,37 e 9,61 V.'],
    rootCause:['Colpa dell’operatore.','La dima usurata non trattiene il pezzo durante il montaggio.'],
    actionTitle:['Controllare.','Sostituire la dima D12 entro il 20/12.']
  },
  saldatura:{
    title:'Scheda S20 · ponti di stagno al collaudo visivo.',
    tags:'Saldatura, ponte di stagno, lotto S20.',
    description:['La saldatura è brutta.','Nel lotto S20, 22 schede su 200 hanno ponti di stagno (11%), contro un limite del 5%.'],
    notes:'Campione di 200 schede sul turno mattina, controllo visivo alla stessa postazione.',
    rootCause:['La macchina è sbagliata.','La maschera usurata deposita pasta in eccesso tra due piazzole.'],
    rootProof:'Con maschera usurata: 11 su 100 con ponti. Con maschera integra: 2 su 100 a parità di impostazioni.',
    goal:'Al massimo il 5% di schede con ponti nei prossimi tre lotti.',
    effect:'Da 11 a 2 su 100 con stesso controllo; ripetere su altri due lotti.',
    actionTitle:['Sistemare la macchina.','Sostituire la maschera M08 prima del prossimo lotto.']
  },
  trip:{
    title:'Trip coil T40 · tempo di intervento oltre limite.',
    tags:'Trip coil, tempo di intervento, lotto T40.',
    description:['I trip coil sono lenti.','Nel lotto T40, 4 bobine su 30 superano il limite di intervento di 45 ms a 24 V.'],
    notes:'Banco B2, 24 V e 23 °C; tempo rilevato dal comando alla commutazione.',
    rootCause:['Il componente sembra scarso.','Il supporto del nucleo è disallineato e aumenta l’attrito.'],
    rootProof:'Con supporto disallineato 4 su 30 oltre 45 ms; dopo il riallineamento 0 su 30 sullo stesso banco.',
    goal:'0 bobine su 30 oltre 45 ms nel primo lotto validato.',
    effect:'Da 4 a 0 su 30 oltre limite con lo stesso banco; controllare altri due lotti.',
    actionTitle:['Fare un controllo.','Verificare il centraggio del supporto T40 prima di riavviare il banco.']
  }
};
let caseExampleSector = 'rele';

function caseExampleBody(key) {
  const example = caseExampleGroups[caseExampleSector][key] ?? caseFieldGuidance[key]?.[1];
  if (Array.isArray(example)) {
    const [weak,strong] = example;
    return '<div class="case-example-pair"><p><strong>✗ Debole</strong><br>'+esc(weak)+'</p>'
      +'<p><strong>✓ Buono</strong><br>'+esc(strong)+'</p></div>';
  }
  return '<p>'+esc(example)+'</p>';
}

function changeCaseExamples(sector) {
  if (!Object.hasOwn(caseExampleGroups,sector)) return;
  caseExampleSector = sector;
  document.querySelectorAll('[data-case-example]').forEach(node=>{
    node.innerHTML = caseExampleBody(node.dataset.caseExample);
  });
}

function caseHint(key) {
  const hint = caseFieldGuidance[key];
  if (!hint) return '';
  return guidedHint(hint[0])+(hint[1]?'<details class="guided-example"><summary>Vedi esempio</summary>'
    +'<div data-case-example="'+key+'">'+caseExampleBody(key)+'</div></details>':'');
}

function guidedNumber(value) {
  const text = String(value ?? '').trim().replace(',', '.');
  return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(text) ? Number(text) : NaN;
}

function readParetoRows(tool) {
  if (Array.isArray(tool.table)) return guidedNormalizeRows(tool.table,toolSheets.Pareto);
  return String(tool.data[0] ?? '').split(/\r?\n/).filter(line => line.trim()).map(line => {
    const [category,quantity] = line.split(';');
    return [category.trim(),String(quantity ?? '').trim()];
  });
}

function hasGuidedData(tool) {
  if (tool.name === 'Pareto') return readParetoRows(tool).some(([label,value]) => label.trim() && guidedNumber(value)>0);
  return Object.values(tool.data).some(value => typeof value === 'string' && value.trim());
}

function guidedSheet(tool) {
  return tool ? toolSheets[tool.name] : measurementSheet;
}

function sheetRows(tool) {
  return tool?.name === 'Pareto' ? readParetoRows(tool) : tool ? guidedNormalizeRows(tool.table,guidedSheet(tool)) : guidedNormalizeRows(getC()?.measurements,measurementSheet);
}

function guidedSummary(tool, rows) {
  if (!tool) {
    const measured = rows.filter(row => row[2]?.trim() && Number.isFinite(guidedNumber(row[3])));
    return rows.some(row=>row.some(Boolean))
      ? measured.length+' misure numeriche registrate. Confronta solo righe con la stessa caratteristica e unità.'
      : 'La tabella è vuota. Aggiungi la prima osservazione.';
  }
  if (tool.name === 'Pareto') {
    const values = rows.map(([category,value]) => [category.trim(),guidedNumber(value)])
      .filter(([category,value]) => category && Number.isFinite(value) && value > 0);
    if (!values.length) return 'Inserisci almeno una categoria e una quantità maggiore di zero.';
    const total = values.reduce((sum,row) => sum + row[1],0);
    const [label,quantity] = values.reduce((a,b) => a[1] >= b[1] ? a : b);
    const display = number => number.toLocaleString('it-IT',{maximumFractionDigits:2});
    const incomplete = rows.length-values.length;
    const uniqueLeader = values.filter(([,value]) => value === quantity).length === 1;
    return 'Categoria con il valore più alto: '+label+' · '+display(quantity)+' su '+display(total)
      +(incomplete ? '. Righe vuote, incomplete o a zero escluse: '+incomplete : '')
      +(uniqueLeader ? '. Apri un 5 Perché su '+label+' per indagare la categoria.' : '. Le categorie al primo posto sono a pari merito.');
  }
  if (tool.name === 'Matrice priorità') {
    const alternatives = new Map();
    for (const row of rows.filter(values => values.some(value => value.trim()))) {
      const [option,criterion,weight,score] = row;
      const w = guidedNumber(weight), v = guidedNumber(score);
      if (!option?.trim() || !criterion?.trim() || !Number.isFinite(w) || w <= 0 ||
          !Number.isInteger(v) || v < 1 || v > 5) {
        return 'Completa le righe con un peso positivo e un voto intero da 1 a 5.';
      }
      const key = option.trim();
      if (!alternatives.has(key)) alternatives.set(key,new Map());
      const scores = alternatives.get(key), criterionKey = criterion.trim().toLowerCase();
      if (scores.has(criterionKey)) return 'Inserisci ogni criterio una sola volta per alternativa.';
      scores.set(criterionKey,{weight:w,score:v});
    }
    const compare = [...alternatives.entries()];
    const baseline = compare[0]?.[1];
    if (!baseline) return 'Completa almeno una riga con alternativa, criterio, peso e voto.';
    if (compare.some(([,criteria]) => criteria.size !== baseline.size ||
        [...baseline.entries()].some(([criterion,value]) => criteria.get(criterion)?.weight !== value.weight))) {
      return 'Per confrontare i totali, completa gli stessi criteri con gli stessi pesi per tutte le alternative.';
    }
    return compare.map(([option,criteria]) => option+': '+[...criteria.values()]
      .reduce((sum,item) => sum+item.weight*item.score,0).toLocaleString('it-IT')).join(' · ');
  }
  return '';
}

function renderGuidedTable(tool = null, quickMode = false) {
  const spec = guidedSheet(tool);
  if (!spec) return '';
  const key = tool ? tool.id : 'measurements';
  const selector = JSON.stringify(key).replaceAll('"','&quot;')+','+quickMode;
  const rows = sheetRows(tool);
  const title = '<h3>'+esc(spec.title)+'</h3>';
  return '<div class="guided-data" id="guided-'+esc(key)+'">'+title+guidedHint(spec.intro)
    +'<div class="guided-scroll" role="region" aria-label="'+esc(spec.title)+'" tabindex="0">'
      +'<table><thead><tr>'+spec.columns.map(([label])=>'<th scope="col">'+esc(label)+'</th>').join('')
      +'<th scope="col"><span class="guided-visually-hidden">Comandi</span></th></tr></thead><tbody>'
      +rows.map((row,index)=>'<tr>'+spec.columns.map(([label,example,type],column)=>{
        const value = row[column] ?? '';
        const decimal = type === 'decimal' || type === 'score';
        return '<td><input aria-label="'+esc(label+', riga '+(index+1))+'" type="'+(type==='date'?'date':'text')+'"'
          +(decimal?' inputmode="'+(type==='score'?'numeric':'decimal')+'"':'')
          +' placeholder="'+esc(example)+'" value="'+esc(value)+'" maxlength="400"'
          +' oninput="guidedEdit('+selector+','+index+','+column+',this.value)"></td>';
      }).join('')+'<td><button type="button" class="danger" onclick="guidedRemove('+selector+','+index+')"'
        +' aria-label="Rimuovi riga '+(index+1)+'">'+(rows.length===1?'Rimuovi':'×')+'</button></td></tr>').join('')
      +'</tbody></table></div>'
    +'<div class="row"><button type="button" onclick="guidedAdd('+selector+')">＋ Aggiungi riga</button>'
    +'<small class="guided-summary" id="guided-summary-'+esc(key)+'">'+esc(guidedSummary(tool,rows))+'</small>'
    +'</div></div>';
}

function guidedTarget(key, quickMode) {
  return key === 'measurements' ? getC() : (quickMode ? s.quick : getC()?.tools || []).find(item => item.id === key);
}

function saveGuidedRows(key, target, rows) {
  if (key === 'measurements') target.measurements = rows;
  else target.table = rows;
  save();
  if (key === 'measurements') refreshCasePath(target);
}

function updateGuidedPreview(key, tool) {
  const output = $('guided-summary-'+key);
  if (output) output.textContent = guidedSummary(tool,sheetRows(tool));
  const chart = tool?.name === 'Pareto' ? $('chart-'+key) : null;
  if (chart) chart.innerHTML = pareto(tool);
}

function guidedEdit(key, quickMode, row, column, value) {
  const target = guidedTarget(key,quickMode);
  if (!target) return;
  const tool = key === 'measurements' ? null : target;
  const rows = sheetRows(tool);
  if (!rows[row]) return;
  rows[row][column] = value;
  saveGuidedRows(key,target,rows);
  updateGuidedPreview(key,tool);
}

function redrawGuidedTable(key, tool, quickMode) {
  const old = $('guided-'+key);
  if (old) old.outerHTML = renderGuidedTable(tool,quickMode);
  updateGuidedPreview(key,tool);
}

function guidedAdd(key, quickMode) {
  const target = guidedTarget(key,quickMode);
  if (!target) return;
  const tool = key === 'measurements' ? null : target;
  const rows = sheetRows(tool);
  rows.push(guidedSheet(tool).columns.map(()=> ''));
  saveGuidedRows(key,target,rows);
  redrawGuidedTable(key,tool,quickMode);
  $('guided-'+key)?.querySelector('tr:last-child input')?.focus();
}

function guidedRemove(key, quickMode, index) {
  const target = guidedTarget(key,quickMode);
  if (!target) return;
  const tool = key === 'measurements' ? null : target;
  const rows = sheetRows(tool);
  if (rows[index]?.some(value=>value.trim()) && !confirm('Rimuovere questa riga e i dati inseriti?')) return;
  rows.splice(index,1);
  saveGuidedRows(key,target,rows);
  redrawGuidedTable(key,tool,quickMode);
  $('guided-'+key)?.querySelector('button[onclick^="guidedAdd"]')?.focus();
}

function studyToolForm(tool, quickMode) {
  const labels = fields[tool.name] || [];
  const hints = toolGuides[tool.name] || [];
  let html = labels.map((label,index)=>{
    const field = 'guided-field-'+tool.id+'-'+index;
    return '<label for="'+esc(field)+'">'+esc(label)+'</label>'
      +(hints[index]?guidedHint(hints[index]):'')
      +'<textarea id="'+esc(field)+'" onchange="toolChange(\''+tool.id+'\','+quickMode+','+index+',this.value)">'+esc(tool.data[index])+'</textarea>';
  }).join('');
  html += renderGuidedTable(tool,quickMode);
  if (tool.name === 'Pareto' || tool.name === 'Ishikawa') {
    html += '<div id="chart-'+tool.id+'">'+(tool.name==='Pareto'?pareto(tool):fish(tool))+'</div>';
  }
  return html;
}

function guidedNormalizeRows(value, spec) {
  if (!Array.isArray(value) || !spec) return [];
  return value.filter(Array.isArray).map(row => spec.columns.map((_,i) => typeof row[i] === 'string' ? row[i] : ''));
}

function guidedReportRows(rows, spec) {
  const filled = rows.filter(row => row.some(value => value.trim()));
  return filled.length ? [spec.title,spec.columns.map(([label])=>label).join(' | '),...filled.map(row=>row.join(' | '))] : [];
}

function guidedToolReport(tool) {
  return [tool.name,...Object.entries(tool.data)
    .filter(([key]) => tool.name !== 'Pareto' || key !== '0')
    .map(([key,value]) => ((fields[tool.name] || [])[key] || 'Dati')+': '+value),
    ...(toolSheets[tool.name]?guidedReportRows(sheetRows(tool),toolSheets[tool.name]):[])];
}
