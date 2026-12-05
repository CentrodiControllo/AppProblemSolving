// Percorso tratto dal Manuale di Problem Solving industriale, novembre 2026.
const academyModules = [
  {
    "title": "Definire il problema",
    "reference": "Parte 1 · pp. 8–15",
    "lessons": [
      {
        "id": "1-1",
        "name": "Dal sintomo al problema misurabile",
        "level": "Base",
        "lesson": "Scrivi una descrizione operativa usando cosa, dove, quando, quanto e rispetto a quale requisito. Un'anomalia è uno scostamento dal comportamento atteso. Un difetto riguarda l’uso previsto. Una non conformità è il mancato rispetto di un requisito applicabile. Registra separatamente osservazione, ipotesi e azioni.",
        "example": "Nel collaudo a −40 °C dopo 60 min, 2 relè su 5 richiedono più di 9,0 V: 9,37 e 9,61 V. I 5 pezzi sono il denominatore. Il 40% descrive il campione osservato.",
        "exercise": "Riscrivi «I relè non funzionano perché il grasso è sbagliato».",
        "solution": "Indica fase, temperatura, tempo, numero di pezzi e limite. Tieni il tipo di grasso tra le ipotesi da verificare.",
        "questions": [
          {
            "question": "Quale frase descrive il problema?",
            "options": [
              "2 relè su 5 superano 9,0 V dopo 60 min a −40 °C",
              "Il grasso è sempre la causa",
              "Bisogna cambiare fornitore"
            ],
            "correct": 0,
            "explanation": "La prima frase contiene l’osservazione, il denominatore e il requisito."
          },
          {
            "question": "Che cosa indica il 40% dell’esempio?",
            "options": [
              "La quota esatta in tutta la produzione",
              "Il costo della non conformità",
              "La quota osservata nei cinque pezzi"
            ],
            "correct": 2,
            "explanation": "Un piccolo campione descrive ciò che hai osservato."
          }
        ]
      },
      {
        "id": "1-2",
        "name": "Priorità, obiettivo e PDCA",
        "level": "Base",
        "lesson": "Dai precedenza ai rischi per cliente, sicurezza o conformità, poi confronta frequenza, gravità e costo con criteri concordati. Fissa una metrica, un valore obiettivo, un perimetro e una scadenza. Nel PDCA pianifica la prova, eseguila, confronta i risultati con l’obiettivo e decidi se standardizzare o avviare un nuovo ciclo.",
        "example": "Scarti iniziali 8 su 100, obiettivo al massimo 3 su 100 entro il trimestre. La riduzione attesa è di cinque punti percentuali; per verificarla usa criteri e condizioni comparabili.",
        "exercise": "Scrivi un obiettivo e una prima prova PDCA per ridurre scarti in montaggio.",
        "solution": "Per esempio: ≤3% di scarti su tre lotti comparabili entro il trimestre. Rileva il riferimento, prova una modifica, confronta gli scarti e documenta la decisione.",
        "questions": [
          {
            "question": "Quale elemento rende verificabile l’obiettivo?",
            "options": [
              "Un titolo breve",
              "Un valore misurabile con scadenza",
              "Il nome della soluzione"
            ],
            "correct": 1,
            "explanation": "Valore e scadenza permettono di verificare il raggiungimento."
          },
          {
            "question": "In quale fase confronti risultato e obiettivo?",
            "options": [
              "Check",
              "Plan",
              "Act"
            ],
            "correct": 0,
            "explanation": "Check valuta le evidenze raccolte nella prova."
          }
        ]
      }
    ]
  },
  {
    "title": "Dati, campioni e misure",
    "reference": "Parte 2 · pp. 16–28",
    "lessons": [
      {
        "id": "2-1",
        "name": "Campionare e descrivere i dati",
        "level": "Base",
        "lesson": "Definisci popolazione, unità e periodo. Una tensione è una misura continua, un numero di difetti è un conteggio. Pianifica la raccolta per turno, lotto e macchina e registra anche data, operatore e strumento. Usa media e mediana per la posizione e range o deviazione standard per la dispersione.",
        "example": "Misure 2, 4, 6: media e mediana 4, range 4, deviazione standard campionaria 2. Nel calcolo della varianza campionaria si divide per n − 1.",
        "exercise": "Prepara un piano per stimare una quota di scarto su tre turni.",
        "solution": "Definisci cosa conta come scarto, rileva pezzi controllati e difettosi per turno e lotto, alterna i prelievi nel periodo e conserva i risultati separati.",
        "questions": [
          {
            "question": "Qual è il range di 2, 4, 6?",
            "options": [
              "2",
              "4",
              "6"
            ],
            "correct": 1,
            "explanation": "Massimo meno minimo: 6 − 2 = 4."
          },
          {
            "question": "Per confrontare i tre turni cosa registri?",
            "options": [
              "Scarti e pezzi controllati per turno",
              "Solo il totale degli scarti",
              "Solo la media generale"
            ],
            "correct": 0,
            "explanation": "Ogni quota richiede il suo denominatore."
          }
        ]
      },
      {
        "id": "2-2",
        "name": "Variabilità e affidabilità della misura",
        "level": "Avanzato",
        "lesson": "Controlla la forma della distribuzione prima di usare un modello normale. Distingui variazione del processo da variazione introdotta dallo strumento. In uno studio Gauge R&R, la ripetibilità riguarda repliche nelle stesse condizioni e la riproducibilità riguarda differenze tra operatori o condizioni definite. Valuta anche risoluzione e possibile scostamento rispetto a un riferimento.",
        "example": "Un %P/T del 17,5% significa che la dispersione di misura, espressa come 6 × GRR, occupa il 17,5% della tolleranza. Il giudizio dipende dall’uso, dal rischio e dai requisiti applicabili.",
        "exercise": "Disegna una prova incrociata con 3 operatori e 10 pezzi.",
        "solution": "Ogni operatore misura tutti i pezzi in ordine variato, almeno due volte e senza vedere i risultati precedenti. Mantieni il metodo costante.",
        "questions": [
          {
            "question": "Quale confronto riguarda la riproducibilità?",
            "options": [
              "Misure di due prodotti diversi",
              "Confronto fra i limiti di specifica",
              "Misure dello stesso pezzo tra operatori"
            ],
            "correct": 2,
            "explanation": "Il confronto deve isolare l’effetto dell’operatore."
          },
          {
            "question": "Su cosa basi l’accettabilità della misura?",
            "options": [
              "Sulla sola media",
              "Sull’uso previsto e sui requisiti applicabili",
              "Sul colore del grafico"
            ],
            "correct": 1,
            "explanation": "Lo stesso errore può avere conseguenze diverse secondo l’applicazione."
          }
        ]
      }
    ]
  },
  {
    "title": "Scegliere e leggere i grafici",
    "reference": "Parte 3 · pp. 29–42",
    "lessons": [
      {
        "id": "3-1",
        "name": "Istogramma, Pareto, dispersione e serie temporale",
        "level": "Base",
        "lesson": "L’istogramma mostra la distribuzione di una misura, il box plot confronta gruppi, il Pareto ordina categorie per frequenza o costo, la dispersione mostra la relazione fra due variabili e la serie temporale conserva l’ordine delle osservazioni. Indica sempre unità, periodo e numero di dati.",
        "example": "Con 40, 25 e 15 casi sulle prime tre categorie, su 100 casi totali, la quota cumulata è 80%. Un Pareto per costo potrebbe cambiare l’ordine delle priorità.",
        "exercise": "Quale grafico useresti per confrontare due macchine e quale per capire se gli scarti sono aumentati durante il mese?",
        "solution": "Box plot affiancati per confrontare le misure delle macchine e serie temporale per l’andamento. Per le quote, conserva anche il numero di controlli nel tempo.",
        "questions": [
          {
            "question": "Quale grafico ordina i tipi di difetto per frequenza?",
            "options": [
              "Istogramma",
              "Dispersione",
              "Pareto"
            ],
            "correct": 2,
            "explanation": "Il Pareto lavora su categorie ordinate in base alla misura scelta."
          },
          {
            "question": "Quale grafico conserva l’ordine degli eventi?",
            "options": [
              "Box plot",
              "Serie temporale",
              "Istogramma"
            ],
            "correct": 1,
            "explanation": "La posizione sull’asse orizzontale rappresenta il tempo o la sequenza."
          }
        ]
      },
      {
        "id": "3-2",
        "name": "Carte di controllo per misure e attributi",
        "level": "Avanzato",
        "lesson": "Per misure continue usa X̄–R se disponi di sottogruppi razionali e I–MR se osservi un valore per volta. In X̄–R leggi prima la carta dei range. Per attributi usa p per la quota di unità difettose, np per il numero con numerosità fissa, c per difetti con opportunità costanti e u per difetti per unità con opportunità variabili. I limiti di controllo sono stimati dal processo; la specifica viene dal requisito.",
        "example": "In una carta p con riferimento 5% e 200 pezzi per lotto, il limite superiore a tre deviazioni standard è circa 9,6%. Un lotto con 22 difettosi su 200 vale 11% e merita indagine.",
        "exercise": "Scegli la carta per la tensione di cinque relè consecutivi per lotto e per la quota difettosa con lotti campionati in quantità diverse.",
        "solution": "X̄–R per le tensioni se i cinque pezzi costituiscono un sottogruppo razionale. Carta p con limiti per la numerosità di ciascun lotto per le quote.",
        "questions": [
          {
            "question": "Con sottogruppi X̄–R, quale carta leggi per prima?",
            "options": [
              "R",
              "X̄",
              "Nessuna"
            ],
            "correct": 0,
            "explanation": "Prima valuta la stabilità della dispersione all’interno dei sottogruppi."
          },
          {
            "question": "Quale limite deriva dal requisito?",
            "options": [
              "Il limite superiore di controllo",
              "La linea centrale",
              "Il limite di specifica"
            ],
            "correct": 2,
            "explanation": "Il requisito è esterno alla carta di controllo."
          }
        ]
      }
    ]
  },
  {
    "title": "Verificare le cause radice",
    "reference": "Parte 4 · pp. 43–52",
    "lessons": [
      {
        "id": "4-1",
        "name": "5 Perché e Ishikawa",
        "level": "Base",
        "lesson": "Parti da un effetto osservabile. Nei 5 Perché collega ogni risposta a un fatto o a una verifica. Con Ishikawa usa persone, macchine, metodi, materiali, misure e ambiente per generare ipotesi. Cerca sia la causa che genera il difetto sia quella per cui il difetto non viene rilevato.",
        "example": "Una cianfrinatura incompleta suggerisce una sede usurata. La misura dimensionale verifica l’usura. Il piano di manutenzione permette di investigare perché non sia stata scoperta.",
        "exercise": "Per un relè che supera la tensione limite, scrivi un’ipotesi sui materiali e una sul sistema di misura.",
        "solution": "Materiali: la lubrificazione irrigidisce a freddo, da confrontare in prova. Misura: lo strumento deriva a freddo, da verificare con un riferimento.",
        "questions": [
          {
            "question": "Cosa produce l’Ishikawa?",
            "options": [
              "Ipotesi da verificare",
              "Cause già dimostrate",
              "Una stima del Cpk"
            ],
            "correct": 0,
            "explanation": "Il diagramma organizza ipotesi per categoria."
          },
          {
            "question": "Qual è una possibile causa di mancata rilevazione?",
            "options": [
              "Il prodotto è spedito martedì",
              "Il grafico ha cinque colonne",
              "Il collaudo non prova alla temperatura di impiego"
            ],
            "correct": 2,
            "explanation": "Il difetto può sfuggire se il controllo non riproduce le condizioni rilevanti."
          }
        ]
      },
      {
        "id": "4-2",
        "name": "Dalla correlazione alla verifica",
        "level": "Base",
        "lesson": "Una relazione osservata può dipendere da un fattore comune. Stratifica per lotto, turno, macchina o altro fattore plausibile. Una regressione semplice quantifica una relazione lineare entro il campo osservato; osserva anche scarti dalla retta e valori anomali. Una prova controllata può sostenere la causalità se i gruppi sono comparabili, il sistema di misura è affidabile e l’effetto è ripetibile.",
        "example": "Con r = 0,85, le variabili hanno un’associazione lineare positiva nel campione. Una differenza fra turni può essere dovuta al lotto usato prevalentemente in uno dei due.",
        "exercise": "Indica come separare l’effetto del turno da quello del materiale.",
        "solution": "Confronta i turni a parità di macchina e lotto e assegna i lotti in modo bilanciato nella verifica, se operativamente possibile.",
        "questions": [
          {
            "question": "Un r elevato dimostra che X causa Y?",
            "options": [
              "Sì, sempre",
              "No",
              "Solo se positivo"
            ],
            "correct": 1,
            "explanation": "La correlazione da sola non esclude fattori confondenti."
          },
          {
            "question": "Come verifichi un’ipotesi con più fattori in gioco?",
            "options": [
              "Confronti condizioni comparabili e controlli i fattori alternativi",
              "Cambi tutto insieme senza registrarlo",
              "Elimini i dati discordanti"
            ],
            "correct": 0,
            "explanation": "Il disegno della verifica determina ciò che puoi concludere."
          }
        ]
      }
    ]
  },
  {
    "title": "Progettare e provare le contromisure",
    "reference": "Parte 5 · pp. 53–64",
    "lessons": [
      {
        "id": "5-1",
        "name": "Contenimento, correzione e poka-yoke",
        "level": "Base",
        "lesson": "Il contenimento protegge subito il cliente. La correzione gestisce le non conformità già rilevate. L’azione correttiva interviene sulla causa per prevenirne il ripetersi. Genera più soluzioni, confronta efficacia, tempi, costo e rischi, e preferisci modifiche che impediscono l’errore o lo rilevano automaticamente.",
        "example": "Per una piastrina montata al contrario, separa i lotti in sospeso, correggi i pezzi secondo procedura e valuta una dima che consenta un solo orientamento.",
        "exercise": "Ordina dalla più alla meno robusta: formazione, sensore che blocca, dima che impedisce l’errore.",
        "solution": "Dima, poi sensore, poi formazione. La formazione resta utile per applicare il nuovo standard.",
        "questions": [
          {
            "question": "Bloccare i lotti sospetti è…",
            "options": [
              "Azione correttiva",
              "Contenimento",
              "Verifica d’efficacia"
            ],
            "correct": 1,
            "explanation": "Il blocco riduce il rischio immediato per il cliente."
          },
          {
            "question": "Quale azione previene fisicamente l’inversione?",
            "options": [
              "Una dima con un solo orientamento",
              "Un promemoria",
              "Una riunione"
            ],
            "correct": 0,
            "explanation": "La geometria rende impossibile il montaggio sbagliato."
          }
        ]
      },
      {
        "id": "5-2",
        "name": "Prima e dopo: disegnare la prova",
        "level": "Base",
        "lesson": "Definisci prima metrica, requisito, condizioni, effetto minimo utile e criterio di accettazione. Usa misure appaiate per gli stessi pezzi e gruppi confrontabili per pezzi diversi. Controlla gli effetti collaterali e registra condizioni, dati mancanti e deroghe. Pianifica la verifica a distanza per confermare che l’effetto duri.",
        "example": "Una riduzione media non basta se singoli pezzi restano oltre 9,0 V. Confronta media, dispersione, peggiori valori e proporzione oltre limite.",
        "exercise": "Proponi una prova per una modifica al processo di lubrificazione.",
        "solution": "Confronta procedura attuale e nuova alla stessa temperatura e durata, con strumento verificato e assegnazione bilanciata. Definisci l’effetto minimo e i controlli collaterali.",
        "questions": [
          {
            "question": "Quando fissi il criterio di accettazione?",
            "options": [
              "Dopo aver visto i risultati",
              "Durante la presentazione",
              "Prima della prova"
            ],
            "correct": 2,
            "explanation": "Concordarlo prima riduce il rischio di sceglierlo a posteriori."
          },
          {
            "question": "Cosa avviene se media migliore ma requisito ancora violato?",
            "options": [
              "La prova è sempre superata",
              "Il criterio basato sul requisito non è soddisfatto",
              "Il requisito non serve più"
            ],
            "correct": 1,
            "explanation": "La media e la conformità delle unità rispondono a domande diverse."
          }
        ]
      },
      {
        "id": "5-3",
        "name": "Intervalli, numerosità e DOE",
        "level": "Avanzato",
        "lesson": "Un intervallo di confidenza mostra l’incertezza della stima. Il valore p valuta la compatibilità dei dati con l’ipotesi nulla sotto le ipotesi del test. Per gruppi indipendenti usa Welch quando appropriato. La numerosità dipende da variabilità, precisione o effetto minimo e rischio accettabile. Un disegno degli esperimenti (DOE) fattoriale permette di stimare effetti e interazioni.",
        "example": "Con zero difetti su 30 osservazioni indipendenti, il limite superiore unilaterale al 95% è circa 9,5% (regola del tre: circa 10%). Zero osservati lascia una quota vera incerta.",
        "exercise": "Imposta un DOE con due livelli di temperatura e due quantità di lubrificante.",
        "solution": "Prova tutte e quattro le combinazioni, randomizza l’ordine, prevedi repliche e confronta l’effetto della quantità alle due temperature per valutare l’interazione.",
        "questions": [
          {
            "question": "Zero difetti su 30 dimostra una quota inferiore all’1%?",
            "options": [
              "No",
              "Sì, con certezza",
              "Solo facendo la media"
            ],
            "correct": 0,
            "explanation": "Il campione lascia un limite superiore molto più alto dell’1%."
          },
          {
            "question": "Quando c’è interazione?",
            "options": [
              "Quando i fattori hanno lo stesso nome",
              "Quando una media è positiva",
              "Quando l’effetto di un fattore cambia al variare dell’altro"
            ],
            "correct": 2,
            "explanation": "Un’interazione descrive una risposta congiunta non additiva."
          }
        ]
      }
    ]
  },
  {
    "title": "Stabilizzare e standardizzare",
    "reference": "Parte 6 · pp. 65–71",
    "lessons": [
      {
        "id": "6-1",
        "name": "Stabilità e piano di controllo",
        "level": "Base",
        "lesson": "Un processo stabile mostra un comportamento prevedibile nelle condizioni osservate. Indaga segnali della carta secondo regole definite in anticipo e cerca cambiamenti reali nelle condizioni. Formalizza nel piano di controllo fase, caratteristica, strumento, frequenza, limite, responsabile e azione se fuori limite.",
        "example": "Nel collaudo del caso didattico, il piano prevede cinque relè per lotto a −40 °C dopo 60 min, requisito ≤9,0 V e blocco del lotto se il requisito applicabile non è rispettato.",
        "exercise": "Scrivi una riga di piano di controllo per l’orientamento della piastrina.",
        "solution": "Montaggio · orientamento · dima e riferimento visivo · ogni pezzo · verso corretto · bloccare il pezzo e segnalare al capoturno.",
        "questions": [
          {
            "question": "Un segnale anomalo sulla carta richiede prima di tutto…",
            "options": [
              "Regolare sempre la macchina",
              "Ignorare il segnale",
              "Indagare la causa e le condizioni del processo"
            ],
            "correct": 2,
            "explanation": "La reazione va definita e basata sulle evidenze."
          },
          {
            "question": "Cosa rende operativo un limite?",
            "options": [
              "Un colore più intenso",
              "Un piano di reazione e un responsabile",
              "Un foglio separato senza istruzioni"
            ],
            "correct": 1,
            "explanation": "Chi controlla deve sapere cosa fare al superamento."
          }
        ]
      },
      {
        "id": "6-2",
        "name": "Cp, Cpk e mantenimento del risultato",
        "level": "Avanzato",
        "lesson": "Valuta la capacità su un processo stabile, con misura affidabile e modello adeguato. Cp confronta la larghezza della specifica con 6σ; Cpk considera anche la distanza dal limite più vicino. Con sola specifica superiore usa Cpu = (USL − media)/(3σ). Rivedi istruzioni, formazione e risultati dopo l’adozione della soluzione.",
        "example": "Con LSL 10,0 mm, USL 10,6 mm, media 10,45 mm e σ 0,05 mm: Cp = 2,00, Cpk = 1,00. La dispersione è contenuta, ma la media è più vicina all’USL.",
        "exercise": "Calcola Cpu per USL 9,0 V, media 8,20 V e σ 0,23 V.",
        "solution": "(9,0 − 8,20) ÷ (3 × 0,23) ≈ 1,16. Su pochi pezzi è una stima preliminare e va confermata.",
        "questions": [
          {
            "question": "Cosa suggerisce un Cp molto più alto del Cpk?",
            "options": [
              "Una centratura da verificare",
              "Una taratura perfetta",
              "L’assenza di specifiche"
            ],
            "correct": 0,
            "explanation": "Cpk diminuisce quando la media si avvicina al limite."
          },
          {
            "question": "Quale verifica viene prima della capacità?",
            "options": [
              "Grafico a torta",
              "Costi di presentazione",
              "Stabilità del processo e affidabilità della misura"
            ],
            "correct": 2,
            "explanation": "Gli indici presuppongono dati interpretabili e un processo stabile."
          }
        ]
      }
    ]
  },
  {
    "title": "Scegliere un metodo e scrivere il report",
    "reference": "Parte 7 · pp. 72–82",
    "lessons": [
      {
        "id": "7-1",
        "name": "A3, 8D e CAPA",
        "level": "Base",
        "lesson": "Usa A3 per raccontare in sintesi contesto, situazione, obiettivo, cause, contromisure, verifica e mantenimento. Usa 8D per problemi che richiedono un gruppo, contenimento, analisi di occorrenza e mancata rilevazione, azioni e chiusura formale. La gestione CAPA collega azioni, responsabilità e verifica d’efficacia nel sistema qualità.",
        "example": "Un miglioramento interno può essere documentato con A3. Un reclamo con richiesta formale del cliente si gestisce con il formato concordato, spesso un 8D.",
        "exercise": "Scrivi le sezioni del tuo A3 usando un problema di reparto.",
        "solution": "Compila prima problema misurabile e riferimento; aggiungi poi evidenze, decisioni, responsabili, scadenze e verifica.",
        "questions": [
          {
            "question": "Quale strumento è tipico per un reclamo con rapporto formale?",
            "options": [
              "8D, se previsto dal cliente",
              "Box plot",
              "5S"
            ],
            "correct": 0,
            "explanation": "Il formato dipende dalla richiesta del cliente e dal sistema qualità."
          },
          {
            "question": "Che cosa manca a un’azione senza criterio d’efficacia?",
            "options": [
              "Un titolo più breve",
              "Una seconda copia del documento",
              "Una verifica per decidere se ha funzionato"
            ],
            "correct": 2,
            "explanation": "La chiusura richiede evidenze oltre all’esecuzione."
          }
        ]
      },
      {
        "id": "7-2",
        "name": "Lean, VSM e lavoro standard",
        "level": "Base",
        "lesson": "Lean cerca sprechi e attese nel flusso. Il Value Stream Mapping (VSM) distingue il tempo di attraversamento dal tempo di trasformazione a valore. Il lavoro standard descrive sequenza, parametri, controlli e reazione. Le 5S aiutano a ordinare e mantenere il posto di lavoro. Six Sigma struttura il miglioramento della variabilità anche con DMAIC.",
        "example": "Se il lavoro a valore è 4 minuti su 4.320 minuti di attraversamento, la quota è circa 0,093%. Verifica prima code, scorte e passaggi tra reparti.",
        "exercise": "Riscrivi «serra bene la vite» come istruzione verificabile.",
        "solution": "Indica attrezzo, valore di coppia e tolleranza della specifica, punto di controllo e reazione se non conforme.",
        "questions": [
          {
            "question": "Cosa confronta una mappa VSM?",
            "options": [
              "Solo le medie di laboratorio",
              "Flusso, tempi di lavoro e attese",
              "Solo il costo orario"
            ],
            "correct": 1,
            "explanation": "Serve a capire dove passa il tempo di attraversamento."
          },
          {
            "question": "Un’istruzione efficace specifica…",
            "options": [
              "Passo, parametro, verifica e reazione",
              "Solo il nome dell’operatore",
              "Solo lo storico dei reclami"
            ],
            "correct": 0,
            "explanation": "Una persona deve poter ripetere e verificare il lavoro."
          }
        ]
      },
      {
        "id": "7-3",
        "name": "FMEA e priorità di rischio",
        "level": "Avanzato",
        "lesson": "Per ogni fase individua modo di guasto, effetto, causa e controlli. Valuta gravità, occorrenza e rilevabilità secondo il metodo adottato. L’RPN, se previsto, è G × O × R. Una gravità elevata merita esame anche con un punteggio complessivo più basso. Aggiorna la scheda quando cambi il processo o impari qualcosa dal campo.",
        "example": "Un modo di guasto con G=9, O=2, R=3 ha RPN 54. Un altro può avere RPN 120 e gravità minore. L’ordinamento numerico è solo un elemento della decisione.",
        "exercise": "Compila una riga FMEA per «lubrificante non idoneo a freddo».",
        "solution": "Effetto: tensione di commutazione fuori limite. Controllo: prova a freddo nella qualifica del materiale e piano di controllo in produzione. Rivedi la valutazione dopo evidenze.",
        "questions": [
          {
            "question": "Come tratti un caso di gravità elevata e RPN moderato?",
            "options": [
              "Lo scarti dalla revisione",
              "Aumenti il punteggio senza evidenze",
              "Valuti il rischio anche separatamente"
            ],
            "correct": 2,
            "explanation": "L’RPN non conserva da solo l’informazione sulla gravità."
          },
          {
            "question": "Quando aggiorni la FMEA?",
            "options": [
              "Soltanto quando si cambia il nome del file",
              "Quando il processo o le evidenze cambiano",
              "Mai dopo il collaudo"
            ],
            "correct": 1,
            "explanation": "La valutazione deve riflettere il processo e i controlli attuali."
          }
        ]
      }
    ]
  },
  {
    "title": "Software e comunicazione",
    "reference": "Parte 8 · pp. 83–88",
    "lessons": [
      {
        "id": "8-1",
        "name": "Preparare i dati in Excel, Minitab e Power BI",
        "level": "Base",
        "lesson": "Usa una riga per osservazione e colonne separate per pezzo, data, lotto, macchina, condizione e unità di misura. Conserva i dati grezzi. In Excel usa funzioni come MEDIA e DEV.ST.C e tabelle pivot per stratificare. Minitab aiuta a costruire analisi e carte; Power BI serve a visualizzare indicatori e trend aggiornabili.",
        "example": "Una colonna per «misura» e una per «fase del collaudo» permette di confrontare le quattro fasi. Unità, limiti e campione devono essere espliciti in ogni visualizzazione.",
        "exercise": "Proponi le colonne di un dataset per confrontare due lubrificanti a −40 °C.",
        "solution": "ID pezzo, lotto, lubrificante, temperatura, durata, tensione V, esito rispetto al limite, strumento, data e note.",
        "questions": [
          {
            "question": "Qual è l’unità organizzativa di base del dataset?",
            "options": [
              "Una riga per grafico",
              "Una riga per osservazione",
              "Un foglio per ogni numero"
            ],
            "correct": 1,
            "explanation": "Una struttura regolare consente filtri, controlli e repliche."
          },
          {
            "question": "Perché conservi i dati grezzi?",
            "options": [
              "Per tracciare e ripetere l’analisi",
              "Per eliminare le unità",
              "Per evitare di riportare il campione"
            ],
            "correct": 0,
            "explanation": "La tracciabilità rende verificabile la trasformazione dei dati."
          }
        ]
      },
      {
        "id": "8-2",
        "name": "Presentare risultati e prendere una decisione",
        "level": "Base",
        "lesson": "Organizza la presentazione in problema, impatto, situazione e obiettivo, evidenze sulle cause, prova, risultati e decisione. Usa un messaggio per grafico, unità e denominatore visibili. Distingui risultati osservati, incertezza e verifica ancora da fare. Chiudi con una richiesta concreta, un responsabile e una data.",
        "example": "«Con il nuovo grasso abbiamo osservato 0 sforamenti su 12, contro 6 su 12. Chiedo di approvare una prova estesa su più lotti e il monitoraggio a freddo.»",
        "exercise": "Trasforma «La soluzione funziona» in un titolo basato sui dati e una richiesta.",
        "solution": "Per esempio: «Da 6 a 0 sforamenti su 12 pezzi nella prova controllata». Richiedi la conferma su più lotti e stabilisci chi la conduce.",
        "questions": [
          {
            "question": "Qual è un buon titolo di risultato?",
            "options": [
              "Risultati",
              "Successo definitivo",
              "Da 6 a 0 sforamenti su 12 nella prova"
            ],
            "correct": 2,
            "explanation": "Un titolo con un dato e un denominatore rende il messaggio verificabile."
          },
          {
            "question": "Cosa aggiungi a una richiesta decisionale?",
            "options": [
              "Un secondo logo",
              "Responsabile e scadenza",
              "Un colore diverso"
            ],
            "correct": 1,
            "explanation": "Rende chiari l’impegno richiesto e il prossimo controllo."
          }
        ]
      }
    ]
  },
  {
    "title": "Laboratorio: relè a −40 °C",
    "reference": "Parte 9 · pp. 89–97",
    "lessons": [
      {
        "id": "9-1",
        "name": "Definire e analizzare il caso dei relè",
        "level": "Base",
        "lesson": "In camera climatica, cinque relè sono misurati a +23 °C, a −40 °C dopo 30 e 60 minuti, e dopo il ripristino a +23 °C. Il requisito didattico al freddo è ≤9,0 V. Le misure ripetute sullo stesso pezzo sono collegate. Usa i profili dei singoli pezzi per distinguere fase, reversibilità e sensibilità.",
        "example": "A 60 min i cinque valori sono 8,58; 9,37; 8,36; 9,61; 8,74 V. Due pezzi superano il limite. Le misure complessive oltre limite sono tre, perché il pezzo 4 supera il limite anche a 30 min.",
        "exercise": "Calcola l’aumento a 60 min per i pezzi 2 e 4 (iniziale 6,48 e 6,52 V).",
        "solution": "Pezzo 2: 2,89 V. Pezzo 4: 3,09 V. I risultati guidano la stratificazione per lotto, molla, lubrificazione o condizioni di prova.",
        "questions": [
          {
            "question": "Quanti pezzi superano 9,0 V a 60 min?",
            "options": [
              "3 su 5",
              "3 su 20",
              "2 su 5"
            ],
            "correct": 2,
            "explanation": "A 60 minuti sono oltre limite i pezzi 2 e 4."
          },
          {
            "question": "Perché non sommi le quattro misure come se fossero pezzi distinti?",
            "options": [
              "I volt non si possono ordinare",
              "Ogni relè è misurato più volte",
              "Il limite vale solo a temperatura ambiente"
            ],
            "correct": 1,
            "explanation": "L’unità statistica del conteggio dei pezzi è il relè."
          }
        ]
      },
      {
        "id": "9-2",
        "name": "Dalla prova del lubrificante alla chiusura",
        "level": "Base",
        "lesson": "Confronta 12 pezzi con grasso attuale e 12 con grasso nuovo, assegnati casualmente e provati nelle stesse condizioni. Valuta effetto, conformità e incertezza. Definisci contenimento dei lotti esposti, aggiornamento della qualifica materiali, piano di controllo e verifica su più lotti prima di chiudere.",
        "example": "Medie 8,95 e 8,20 V: sui valori arrotondati la differenza nuovo meno attuale è −0,75 V. Gli sforamenti passano da 6/12 a 0/12. L’indice unilaterale del nuovo gruppo è circa 1,16 sui dati arrotondati, sotto l’obiettivo didattico 1,33.",
        "exercise": "Elenca tre attività mancanti dopo la prova su 24 pezzi.",
        "solution": "Confermare l’effetto su più lotti, verificare la stabilità nel tempo e aggiornare specifica, istruzioni e piano di controllo. Valutare eventuali effetti collaterali.",
        "questions": [
          {
            "question": "La prova di 12 pezzi senza fuori limite basta per chiudere?",
            "options": [
              "No, serve conferma nel tempo e su altri lotti",
              "Sì, ogni volta",
              "Sì, se si fa un A3"
            ],
            "correct": 0,
            "explanation": "La prova è promettente ma non verifica durata e variabilità fra lotti."
          },
          {
            "question": "Quale azione agisce sul sistema di prevenzione?",
            "options": [
              "Sostituire soltanto i due pezzi fuori limite",
              "Ridurre il testo del report",
              "Richiedere la prova a temperatura minima nella qualifica materiali"
            ],
            "correct": 2,
            "explanation": "La qualifica aggiornata riduce il rischio che il problema si ripeta con altri materiali."
          }
        ]
      }
    ]
  }
];

const academyResources = [
  [
    "Liste di controllo",
    [
      [
        "Prima di iniziare",
        "Descrivi problema e requisito. Registra denominatore, periodo e perimetro. Concorda obiettivo e gruppo. Verifica la misura. Valuta il contenimento se il cliente è esposto."
      ],
      [
        "Prima di dichiarare una causa",
        "Cerca un meccanismo plausibile e riscontri ripetibili. Controlla fattori alternativi. Chiedi perché il difetto si genera e come può sfuggire."
      ],
      [
        "Prima di adottare una soluzione",
        "Confronta alternative. Fissa criterio e campione prima della prova. Valuta effetti collaterali, margine rispetto al requisito e incertezza."
      ],
      [
        "Prima di chiudere",
        "Verifica obiettivo, stabilità e durata. Aggiorna istruzioni, piano e analisi di rischio. Assegna formazione, follow-up e lezioni apprese."
      ],
      [
        "Prima di presentare",
        "Indica unità, periodo, numerosità e fonte delle misure. Verifica che il grafico risponda alla domanda e che il titolo riporti il risultato corretto."
      ]
    ]
  ],
  [
    "Modelli da compilare",
    [
      [
        "Report A3",
        "Titolo, data, responsabile → contesto → problema e dati → obiettivo → cause e prove → contromisure → piano, verifica e mantenimento."
      ],
      [
        "Rapporto 8D",
        "D0 preparazione → D1 gruppo → D2 problema → D3 contenimento → D4 cause di occorrenza e mancata rilevazione → D5 azioni scelte → D6 attuazione e prova → D7 prevenzione → D8 chiusura."
      ],
      [
        "Ishikawa e 5 Perché",
        "Scrivi l’effetto. Compila una riga per categoria 6M o per perché con ipotesi, evidenza attesa, verifica, esito e responsabile."
      ],
      [
        "Raccolta dati",
        "Data e ora | turno | lotto | pezzo | operatore | macchina o strumento | condizione | misura e unità | esito | note."
      ],
      [
        "Piano di controllo",
        "Fase | caratteristica | metodo o strumento | frequenza | limite | responsabile | reazione."
      ],
      [
        "Piano di azioni",
        "Azione | tipo | responsabile | scadenza | stato | evidenza di esecuzione | criterio di efficacia | data di verifica."
      ]
    ]
  ],
  [
    "Formulario rapido",
    [
      [
        "Statistica descrittiva",
        "Media = somma ÷ n. Range = massimo − minimo. Deviazione standard campionaria = radice della somma degli scarti quadratici dalla media divisa per n − 1."
      ],
      [
        "Carte X̄–R",
        "Con gruppi della stessa numerosità, limiti delle medie = media delle medie ± A₂ × range medio. Limiti della carta R = D₃ × range medio e D₄ × range medio. Le costanti dipendono da n (appendice F del manuale)."
      ],
      [
        "Capacità",
        "Cp = (USL − LSL) ÷ (6σ). Cpk = il minore tra (USL − μ) ÷ (3σ) e (μ − LSL) ÷ (3σ). Per un solo limite usa Cpu o Cpl."
      ],
      [
        "Welch e zero difetti",
        "Errore standard della differenza fra due medie indipendenti = √(s₁²/n₁ + s₂²/n₂). Con zero difetti, limite superiore esatto al 95% = 1 − 0,05^(1/n), circa 3/n."
      ],
      [
        "Misura, VSM e FMEA",
        "%P/T = 6 × GRR ÷ tolleranza × 100. Quota di tempo a valore = tempo a valore ÷ lead time. RPN, quando previsto = G × O × R."
      ]
    ]
  ],
  [
    "Glossario essenziale",
    [
      [
        "NC · PDCA",
        "Non conformità. Plan, Do, Check, Act: pianifica, esegui, verifica e agisci sulla base del risultato."
      ],
      [
        "USL · LSL · LCS · LCI",
        "Limiti superiore e inferiore di specifica, fissati dal requisito. Limiti superiore e inferiore di controllo, stimati dai dati del processo."
      ],
      [
        "MSA · Gauge R&R",
        "Analisi del sistema di misura. Studio della ripetibilità e della riproducibilità."
      ],
      [
        "DOE · FMEA · CAPA",
        "Disegno degli esperimenti. Analisi dei modi di guasto e dei loro effetti. Azioni correttive e preventive."
      ],
      [
        "Poka-yoke · VSM",
        "Prevenzione fisica dell’errore o rilevazione automatica. Mappa del flusso del valore."
      ]
    ]
  ]
];
