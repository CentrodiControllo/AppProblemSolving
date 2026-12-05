// Percorso tratto dal Manuale di Problem Solving industriale, novembre 2026.
const academyModules = [
  {
    "title": "Definire il problema",
    "reference": "Definire il problema",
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
          },
          {
            "question": "Quale frase è una descrizione misurabile del problema?",
            "options": [
              "Il relè è difettoso",
              "Nel collaudo a −40 °C, 2 relè su 5 superano 9,0 V",
              "Il grasso sembra sbagliato"
            ],
            "correct": 1,
            "explanation": "Specifica condizione, frequenza e requisito."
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
          },
          {
            "question": "Che cosa significa la «C» di PDCA (Plan, Do, Check, Act)?",
            "options": [
              "Costruire",
              "Controllare: confrontare il risultato con l'obiettivo",
              "Cambiare subito il processo"
            ],
            "correct": 1,
            "explanation": "Check confronta le misure con il traguardo."
          }
        ]
      }
    ]
  },
  {
    "title": "Dati, campioni e misure",
    "reference": "Dati, campioni e misure",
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
          },
          {
            "question": "Un campione di 5 pezzi: 6,31 – 6,48 – 6,25 – 6,52 – 6,38. Qual è la media?",
            "options": [
              "6,38",
              "6,39",
              "6,40"
            ],
            "correct": 1,
            "explanation": "31,94 diviso 5 fa 6,388."
          }
        ]
      },
      {
        "id": "2-2",
        "name": "Variabilità e affidabilità della misura",
        "level": "Avanzato",
        "lesson": "Controlla la forma della distribuzione prima di usare un modello normale. Distingui variazione del processo da variazione introdotta dallo strumento. In uno studio Gauge R&R, la ripetibilità riguarda repliche nelle stesse condizioni e la riproducibilità riguarda differenze tra operatori o condizioni definite. Valuta anche risoluzione e possibile scostamento rispetto a un riferimento. Criteri usati spesso (AIAG MSA, 4ª ed.): sotto il 10% il sistema di misura è buono; tra 10% e 30% può essere accettato secondo l'uso; sopra il 30% non è adatto. Attenzione: alcuni usano 6 deviazioni standard, altri 5,15. Scrivere sempre quale si usa.",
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
          },
          {
            "question": "In uno studio di misura, la «ripetibilità» è…",
            "options": [
              "la differenza tra operatori diversi",
              "la variazione dello stesso operatore con lo stesso strumento sullo stesso pezzo",
              "la differenza tra due lotti"
            ],
            "correct": 1,
            "explanation": "La ripetibilità tiene fissi operatore, strumento e pezzo."
          }
        ]
      },
      {
        "id": "3-4",
        "name": "Misura per attributi e accordo tra operatori",
        "level": "Avanzato",
        "lesson": "Due operatori giudicano gli stessi pezzi come buoni o scarti, separatamente e con lo stesso criterio. Conta gli esiti uguali. Ripeti in ordine casuale e usa un riferimento per valutare accuratezza e accordo al netto del caso.",
        "example": "Su 20 pezzi, 17 giudizi coincidono. Accordo osservato 85%.",
        "exercise": "Conta le divergenze nella tabella.",
        "solution": "3 divergenze; 17 diviso 20 = 85%.",
        "questions": [
          {
            "question": "Qual è l'accordo osservato?",
            "options": [
              "85%",
              "15%",
              "100%"
            ],
            "correct": 0,
            "explanation": "17/20 = 85%."
          },
          {
            "question": "L'accordo prova che entrambi giudicano bene?",
            "options": [
              "Sì",
              "No, serve un riferimento"
            ],
            "correct": 1,
            "explanation": "Entrambi possono commettere lo stesso errore."
          }
        ],
        "lab": [
          "Accordo al controllo visivo - dati didattici inventati",
          [
            "Pezzo",
            "Operatore A",
            "Operatore B"
          ],
          [
            [
              "1",
              "Buono",
              "Buono"
            ],
            [
              "2",
              "Scarto",
              "Scarto"
            ],
            [
              "3",
              "Buono",
              "Scarto"
            ],
            [
              "4",
              "Buono",
              "Buono"
            ],
            [
              "5",
              "Scarto",
              "Scarto"
            ],
            [
              "6",
              "Buono",
              "Buono"
            ],
            [
              "7",
              "Buono",
              "Buono"
            ],
            [
              "8",
              "Scarto",
              "Buono"
            ],
            [
              "9",
              "Buono",
              "Buono"
            ],
            [
              "10",
              "Buono",
              "Buono"
            ],
            [
              "11",
              "Scarto",
              "Scarto"
            ],
            [
              "12",
              "Buono",
              "Buono"
            ],
            [
              "13",
              "Buono",
              "Buono"
            ],
            [
              "14",
              "Scarto",
              "Scarto"
            ],
            [
              "15",
              "Buono",
              "Buono"
            ],
            [
              "16",
              "Buono",
              "Buono"
            ],
            [
              "17",
              "Scarto",
              "Scarto"
            ],
            [
              "18",
              "Buono",
              "Scarto"
            ],
            [
              "19",
              "Buono",
              "Buono"
            ],
            [
              "20",
              "Buono",
              "Buono"
            ]
          ]
        ]
      }
    ]
  },
  {
    "title": "Scegliere e leggere i grafici",
    "reference": "Scegliere e leggere i grafici",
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
          },
          {
            "question": "Quale grafico serve per vedere quali cause pesano di più?",
            "options": [
              "Pareto",
              "Dispersione",
              "Serie temporale"
            ],
            "correct": 0,
            "explanation": "Il Pareto ordina le categorie per peso."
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
          },
          {
            "question": "Un lotto da 200 pezzi ha 22 difetti (11%). Il limite alto di controllo è circa 9,6%. Che cosa significa?",
            "options": [
              "Il lotto è dentro i limiti",
              "Il lotto è fuori dal limite alto: va cercata una causa speciale",
              "Il limite è sbagliato"
            ],
            "correct": 1,
            "explanation": "11% supera 9,6% e richiede indagine."
          }
        ]
      },
      {
        "id": "3-3",
        "name": "Regole di lettura delle carte di controllo",
        "level": "Avanzato",
        "lesson": "Cerca punti oltre i limiti, sequenze di 7 o 8 punti sullo stesso lato (secondo il set di regole adottato) e 6 punti consecutivi in salita o discesa. Documenta le regole prima di leggere la carta. Un segnale richiede indagine.",
        "example": "Dati didattici inventati: nei primi 9 lotti, 63 pezzi su 1800 danno 3,50%. Con n=200, i limiti a tre sigma sono 0% e 7,40%.",
        "exercise": "Interpreta il decimo lotto.",
        "solution": "22 su 200 = 11%, oltre il limite superiore.",
        "questions": [
          {
            "question": "Il 10º lotto è fuori controllo secondo la carta p?",
            "options": [
              "No, perché il limite alto sale all’11% quando si osserva il decimo lotto.",
              "Sì, perché l’11,0% supera il limite alto del 7,40% stimato sui primi nove lotti.",
              "No, perché il 7,40% è la media del processo e il confronto va fatto solo con la specifica."
            ],
            "correct": 1,
            "explanation": "Per valutare il 10º lotto si usa il limite calcolato sui primi nove. Il suo 11,0% supera il 7,40%."
          },
          {
            "question": "Applicando la regola dei sei punti consecutivi in salita, quale sequenza di percentuali segnala una possibile deriva?",
            "options": [
              "3,0 – 3,2 – 3,4 – 3,3 – 3,6 – 3,8",
              "3,2 – 3,2 – 3,4 – 3,5 – 3,7 – 3,9",
              "3,0 – 3,2 – 3,4 – 3,6 – 3,8 – 4,0"
            ],
            "correct": 2,
            "explanation": "Solo nella terza sequenza tutti e sei i punti crescono consecutivamente, anche se restano sotto il limite alto."
          }
        ],
        "lab": [
          "Saldature, carta p - dati didattici inventati",
          [
            "Lotto",
            "Pezzi",
            "Pezzi non conformi"
          ],
          [
            [
              "1",
              "200",
              "6"
            ],
            [
              "2",
              "200",
              "8"
            ],
            [
              "3",
              "200",
              "5"
            ],
            [
              "4",
              "200",
              "9"
            ],
            [
              "5",
              "200",
              "7"
            ],
            [
              "6",
              "200",
              "4"
            ],
            [
              "7",
              "200",
              "10"
            ],
            [
              "8",
              "200",
              "6"
            ],
            [
              "9",
              "200",
              "8"
            ],
            [
              "10",
              "200",
              "22"
            ]
          ]
        ]
      }
    ]
  },
  {
    "title": "Verificare le cause radice",
    "reference": "Verificare le cause radice",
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
          },
          {
            "question": "Quando si ferma il «5 Perché»?",
            "options": [
              "Dopo esattamente 5 domande",
              "Quando si arriva a una causa che si può controllare e verificare",
              "Quando qualcuno è d'accordo"
            ],
            "correct": 1,
            "explanation": "La causa deve essere verificabile e utile per intervenire."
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
          },
          {
            "question": "Due dati vanno insieme (correlazione). Significa che uno causa l'altro?",
            "options": [
              "Sì, sempre",
              "No: serve una verifica (prova o meccanismo)",
              "Solo se il grafico è bello"
            ],
            "correct": 1,
            "explanation": "La correlazione suggerisce un'ipotesi da verificare."
          }
        ]
      }
    ]
  },
  {
    "title": "Progettare e provare le contromisure",
    "reference": "Progettare e provare le contromisure",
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
          },
          {
            "question": "Differenza tra contenimento e correzione.",
            "options": [
              "Il contenimento protegge il cliente subito; la correzione sistema il pezzo o il processo",
              "Sono la stessa cosa",
              "La correzione viene prima del controllo"
            ],
            "correct": 0,
            "explanation": "Prima si protegge il cliente, poi si corregge la non conformità."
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
          },
          {
            "question": "Perché si fa una prova «prima e dopo» con lo stesso metodo di misura?",
            "options": [
              "Per risparmiare tempo",
              "Per essere certi che la differenza non dipenda da come si misura",
              "Perché lo chiede il cliente"
            ],
            "correct": 1,
            "explanation": "Si confrontano risultati ottenuti con lo stesso metodo."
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
          },
          {
            "question": "Più pezzi si provano, l'intervallo di confidenza (la fascia dove cade probabilmente il valore vero)…",
            "options": [
              "si allarga",
              "resta uguale",
              "si restringe"
            ],
            "correct": 2,
            "explanation": "A parità di variabilità e confidenza, un campione più grande riduce l'incertezza."
          }
        ]
      },
      {
        "id": "5-4",
        "name": "Confronto tra due gruppi: intervallo e test di Welch",
        "level": "Avanzato",
        "lesson": "Welch confronta le medie di due gruppi indipendenti senza imporre varianze uguali. Valuta insieme significatività statistica, ampiezza della differenza e impatto pratico.",
        "example": "Con 12 pezzi per gruppo, medie 8,95 e 8,20 V e s 0,47 e 0,23 V, SE=0,151, t=4,97, gdl circa 16. Differenza 0,75 V e IC 95% da 0,43 a 1,07 V.",
        "exercise": "Interpreta l'intervallo rispetto a zero e rispetto a un vantaggio minimo di 0,50 V.",
        "solution": "L'intervallo esclude zero, ma comprende valori minori di 0,50 V. Il vantaggio minimo non è dimostrato.",
        "questions": [
          {
            "question": "Con medie di 8,95 V e 8,20 V e un errore standard di 0,151 V, qual è la statistica t di Welch?",
            "options": [
              "4,97",
              "0,75",
              "5,69"
            ],
            "correct": 0,
            "explanation": "La differenza è 0,75 V. Dividendo per l’errore standard di 0,151 V si ottiene circa 4,97. Il valore 5,69 si ottiene usando solo la deviazione del primo gruppo."
          },
          {
            "question": "Con un intervallo al 95% da 0,43 a 1,07 V, puoi concludere che il vantaggio è almeno 0,50 V?",
            "options": [
              "Sì, perché la differenza stimata è 0,75 V.",
              "Sì, perché l’intervallo al 95% esclude lo zero.",
              "No, perché l’intervallo contiene anche vantaggi inferiori a 0,50 V."
            ],
            "correct": 2,
            "explanation": "Escludere zero indica una differenza positiva. Per sostenere il vantaggio minimo, anche l’estremo inferiore dovrebbe raggiungere 0,50 V."
          }
        ]
      }
    ]
  },
  {
    "title": "Stabilizzare e standardizzare",
    "reference": "Stabilizzare e standardizzare",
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
          },
          {
            "question": "Un piano di controllo serve a…",
            "options": [
              "Mantenere il risultato: cosa si controlla, come, quanto spesso, chi",
              "Cercare la causa",
              "Scrivere il report"
            ],
            "correct": 0,
            "explanation": "Il piano rende ripetibile il controllo nel tempo."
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
          },
          {
            "question": "Un processo ha Cp = 2,00 e Cpk = 1,00. Che cosa indica?",
            "options": [
              "È centrato e ottimo",
              "La media è decentrata. il lato più vicino ha Cpk = 1,00.",
              "È instabile"
            ],
            "correct": 1,
            "explanation": "Cpk inferiore a Cp segnala decentramento. L'adeguatezza va confrontata con il requisito."
          }
        ]
      },
      {
        "id": "6-3",
        "name": "Cp/Cpk e Pp/Ppk: quale usare",
        "level": "Avanzato",
        "lesson": "Cp e Cpk usano la variabilità entro sottogruppi su un processo stabile. Pp e Ppk descrivono la prestazione usando la variabilità totale del periodo. Cpk e Ppk considerano anche il centraggio.",
        "example": "Limiti XRF 2,0 e 4,0. Media 3,10 e deviazione campionaria totale 0,183. Sulle dieci misure si ottengono Pp=1,83 e Ppk=1,64. Per chiamarli Cp e Cpk serve una stima separata entro sottogruppi.",
        "exercise": "Spiega perché Ppk è minore di Pp.",
        "solution": "La media 3,10 è più vicina al limite superiore 4,0.",
        "questions": [
          {
            "question": "Quali indici usano la variabilità totale?",
            "options": [
              "Cp/Cpk",
              "Pp/Ppk"
            ],
            "correct": 1,
            "explanation": "Pp e Ppk descrivono la prestazione osservata."
          },
          {
            "question": "Quale indice risente del decentramento?",
            "options": [
              "Ppk",
              "Pp"
            ],
            "correct": 0,
            "explanation": "Ppk usa la distanza dal limite più vicino."
          }
        ],
        "lab": [
          "Spessore XRF - dati didattici inventati",
          [
            "Pezzo",
            "Spessore (µm)"
          ],
          [
            [
              "1",
              "2,8"
            ],
            [
              "2",
              "3,1"
            ],
            [
              "3",
              "3,0"
            ],
            [
              "4",
              "2,9"
            ],
            [
              "5",
              "3,2"
            ],
            [
              "6",
              "3,4"
            ],
            [
              "7",
              "3,3"
            ],
            [
              "8",
              "3,1"
            ],
            [
              "9",
              "3,0"
            ],
            [
              "10",
              "3,2"
            ]
          ]
        ]
      }
    ]
  },
  {
    "title": "Scegliere un metodo e scrivere il report",
    "reference": "Scegliere un metodo e scrivere il report",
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
          },
          {
            "question": "Nell'8D, la fase D3 è…",
            "options": [
              "l'azione di contenimento provvisoria",
              "la chiusura del caso",
              "la scelta del team"
            ],
            "correct": 0,
            "explanation": "D1 forma il team, D2 descrive e D3 contiene."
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
          },
          {
            "question": "Nella mappa del flusso (VSM), un tempo di attesa tra due fasi è…",
            "options": [
              "valore aggiunto",
              "spreco da ridurre",
              "da non misurare"
            ],
            "correct": 1,
            "explanation": "L'attesa allunga il tempo di attraversamento."
          }
        ]
      },
      {
        "id": "7-3",
        "name": "FMEA e priorità di rischio",
        "level": "Avanzato",
        "lesson": "Per ogni fase individua modo di guasto, effetto, causa e controlli. Valuta gravità, occorrenza e rilevabilità secondo il metodo adottato. L’RPN, se previsto, è G × O × R. Una gravità elevata merita esame anche con un punteggio complessivo più basso. Aggiorna la scheda quando cambi il processo o impari qualcosa dal campo. Dal 2019 il manuale AIAG-VDA usa la Priorità di azione (Alta, Media, Bassa) al posto del solo RPN. L'RPN resta utile per imparare, ma può dare lo stesso numero a casi molto diversi.",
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
          },
          {
            "question": "FMEA: gravità 7, occorrenza 4, rilevabilità 5. Quanto fa l'RPN?",
            "options": [
              "16",
              "140",
              "35"
            ],
            "correct": 1,
            "explanation": "7 per 4 per 5 fa 140."
          }
        ]
      },
      {
        "id": "7-4",
        "name": "Report NC e CAPA",
        "level": "Base",
        "lesson": "Documenta problema misurabile, contenimento, causa radice verificata, azione correttiva, prevenzione delle ricorrenze, verifica con data e chiusura. Riferimento: ISO 9001:2015, punto 10.2.",
        "example": "Caso didattico: 8 pezzi graffiati su 100. Isola il lotto, verifica il contatto in imballaggio, aggiungi separatori e controlla i lotti successivi.",
        "exercise": "Scrivi un criterio verificabile per chiudere.",
        "solution": "Esempio: massimo 2 graffi su 100 in tre lotti consecutivi, con data e risultati registrati.",
        "questions": [
          {
            "question": "Cosa tutela subito il cliente?",
            "options": [
              "Contenimento",
              "Chiusura"
            ],
            "correct": 0,
            "explanation": "Il contenimento riduce il rischio immediato."
          },
          {
            "question": "Cosa giustifica la chiusura?",
            "options": [
              "Una promessa",
              "Evidenze misurate di efficacia"
            ],
            "correct": 1,
            "explanation": "Documenta risultati e criterio."
          }
        ]
      },
      {
        "id": "7-5",
        "name": "Rapporto 8D, fase per fase",
        "level": "Avanzato",
        "lesson": "D1 costituisci il team; D2 descrivi il problema; D3 contieni; D4 verifica le cause; D5 scegli e verifica le azioni permanenti; D6 applicale e validale; D7 previeni ricorrenze; D8 chiudi e riconosci il contributo del team.",
        "example": "Per graffi da imballaggio, D3 isola il lotto, D4 verifica il punto di contatto, D6 valida la modifica su lotti reali.",
        "exercise": "Indica una misura D7 per il caso.",
        "solution": "Aggiorna istruzione e piano di controllo, forma gli operatori e verifica l'applicazione.",
        "questions": [
          {
            "question": "In quale fase si verifica la causa?",
            "options": [
              "D3",
              "D4"
            ],
            "correct": 1,
            "explanation": "D4 riguarda le cause."
          },
          {
            "question": "Quale fase previene la ricorrenza?",
            "options": [
              "D7",
              "D2"
            ],
            "correct": 0,
            "explanation": "D7 estende il controllo al sistema."
          }
        ]
      }
    ]
  },
  {
    "title": "Software e comunicazione",
    "reference": "Software e comunicazione",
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
          },
          {
            "question": "Prima di caricare i dati in un programma, che cosa conviene fare?",
            "options": [
              "una colonna per variabile, una riga per misura, nessuna cella unita",
              "unire le celle per l'ordine",
              "scrivere unità e testo nelle celle dei numeri"
            ],
            "correct": 0,
            "explanation": "Una tabella rettangolare consente calcoli e filtri."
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
          },
          {
            "question": "Presentando un risultato, che cosa non deve mancare?",
            "options": [
              "Solo il grafico",
              "Cosa si è misurato, quanti pezzi, il risultato e la decisione proposta",
              "Solo la media"
            ],
            "correct": 1,
            "explanation": "Servono contesto, dimensione del campione, esito e decisione."
          }
        ]
      }
    ]
  },
  {
    "title": "Laboratorio: relè a −40 °C",
    "reference": "Laboratorio: relè a −40 °C",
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
          },
          {
            "question": "Nella tabella dei 5 relè (laboratorio), qual è il valore massimo a −40 °C dopo 60 min?",
            "options": [
              "9,37 V",
              "9,61 V",
              "9,05 V"
            ],
            "correct": 1,
            "explanation": "Il massimo della colonna a 60 minuti è 9,61 V."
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
          },
          {
            "question": "Con 12 pezzi: sopra 9,0 V erano 6 su 12 con il vecchio grasso e 0 su 12 con il nuovo. Che cosa si può dire?",
            "options": [
              "Il nuovo è migliore, ma con 12 pezzi serve cautela: la «regola del tre» dice che con 0 difetti su 12 il rischio vero può arrivare fino al 25%",
              "Il nuovo è perfetto",
              "Non si può dire nulla"
            ],
            "correct": 0,
            "explanation": "3 diviso 12 fa 25% come stima approssimata. Il limite superiore binomiale esatto al 95% è circa 22,1%."
          }
        ]
      },
      {
        "id": "9-3",
        "name": "Laboratorio XRF",
        "level": "Avanzato",
        "lesson": "Dati didattici inventati. Calcola media, deviazione campionaria e prestazione totale usando limiti 2,0 e 4,0.",
        "example": "Usa la deviazione totale delle dieci misure.",
        "exercise": "Calcola Pp e Ppk e indica il limite più vicino.",
        "solution": "Media 3,10; s=0,183; Pp=1,83; Ppk=1,64. Il limite superiore è il più vicino.",
        "questions": [
          {
            "question": "Dalle dieci misure nella tabella, quanto vale la media dello spessore?",
            "options": [
              "3,09 µm",
              "3,10 µm",
              "3,11 µm"
            ],
            "correct": 1,
            "explanation": "La somma delle dieci misure è 31,0 µm. Dividendo per 10 si ottiene 3,10 µm."
          },
          {
            "question": "Con media 3,10 µm, deviazione standard 0,183 µm e limiti 2,0 e 4,0 µm, quanto vale Ppk?",
            "options": [
              "2,00",
              "1,83",
              "1,64"
            ],
            "correct": 2,
            "explanation": "Si usa la distanza dal limite più vicino, 4,0 − 3,10 = 0,90 µm. Ppk vale 0,90 ÷ (3 × 0,183), circa 1,64. Il valore 2,00 deriva dal limite più lontano e 1,83 è Pp."
          }
        ],
        "lab": [
          "Spessore XRF - dati didattici inventati",
          [
            "Pezzo",
            "Spessore (µm)"
          ],
          [
            [
              "1",
              "2,8"
            ],
            [
              "2",
              "3,1"
            ],
            [
              "3",
              "3,0"
            ],
            [
              "4",
              "2,9"
            ],
            [
              "5",
              "3,2"
            ],
            [
              "6",
              "3,4"
            ],
            [
              "7",
              "3,3"
            ],
            [
              "8",
              "3,1"
            ],
            [
              "9",
              "3,0"
            ],
            [
              "10",
              "3,2"
            ]
          ]
        ]
      },
      {
        "id": "9-4",
        "name": "Laboratorio saldatura: carta p",
        "level": "Avanzato",
        "lesson": "Dati didattici inventati. Traccia la frazione di pezzi non conformi per lotto. Stima i limiti dai primi nove lotti, poi confronta il decimo.",
        "example": "Usa la frazione totale 63/1800 e n=200 per lotto.",
        "exercise": "Calcola il limite alto e interpreta il decimo lotto.",
        "solution": "Limite 7,40%; decimo lotto 11%. Indaga cosa è cambiato.",
        "questions": [
          {
            "question": "Qual è la frazione del decimo lotto?",
            "options": [
              "7,40%",
              "11%"
            ],
            "correct": 1,
            "explanation": "22/200 = 11%."
          },
          {
            "question": "Quale base usi per confrontare il decimo?",
            "options": [
              "I primi nove lotti",
              "Solo il decimo"
            ],
            "correct": 0,
            "explanation": "I primi nove sono la base di confronto dell'esercizio."
          }
        ],
        "lab": [
          "Saldature, carta p - dati didattici inventati",
          [
            "Lotto",
            "Pezzi",
            "Pezzi non conformi"
          ],
          [
            [
              "1",
              "200",
              "6"
            ],
            [
              "2",
              "200",
              "8"
            ],
            [
              "3",
              "200",
              "5"
            ],
            [
              "4",
              "200",
              "9"
            ],
            [
              "5",
              "200",
              "7"
            ],
            [
              "6",
              "200",
              "4"
            ],
            [
              "7",
              "200",
              "10"
            ],
            [
              "8",
              "200",
              "6"
            ],
            [
              "9",
              "200",
              "8"
            ],
            [
              "10",
              "200",
              "22"
            ]
          ]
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
  ],
  [
    "Fonti e approfondimenti",
    [
      [
        "Carte di controllo",
        "AIAG, Statistical Process Control, 2ª ed.; ISO 7870-2; Western Electric, Statistical Quality Control Handbook (1956)."
      ],
      [
        "Misura",
        "AIAG, Measurement Systems Analysis, 4ª ed."
      ],
      [
        "FMEA",
        "AIAG & VDA, FMEA Handbook (2019)."
      ],
      [
        "NC e CAPA",
        "ISO 9001:2015, punto 10.2."
      ],
      [
        "Capacità",
        "ISO 22514; NIST/SEMATECH Engineering Statistics Handbook."
      ],
      [
        "Statistica",
        "D. Montgomery, Introduction to Statistical Quality Control; D. Wheeler, Understanding Variation; B. L. Welch (1947), The Generalization of Student's Problem when Several Different Population Variances are Involved."
      ]
    ]
  ]
];
