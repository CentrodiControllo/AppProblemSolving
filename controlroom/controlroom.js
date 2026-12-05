
const $ = id => document.getElementById(id);
const statusNames = {todo:"Da fare", doing:"In corso", test:"In test", done:"Fatto"};
const sourceNames = {todo:"ToDoApp", cases:"ProblemSolvingApp", links:"azioni collegate"};
const statuses = ["doing","test","todo"];
function isoDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value+"T12:00:00Z");
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0,10) === value;
}
const array = value => Array.isArray(value) ? value.filter(item => item && typeof item === "object") : [];
const text = value => typeof value === "string" ? value : "";
const todoKind = "ps_corrective_action_v1";
const allowedUser = "GnC0aNRUGIMyZDkoQ9lQtW0nQPh1";
const firebaseConfig = {
  apiKey: "AIzaSyBmhkKww3N-F4btREviYOcM2Z9mRuHLlcg",
  authDomain: "centrodicontrollo-388ee.firebaseapp.com",
  projectId: "centrodicontrollo-388ee",
  storageBucket: "centrodicontrollo-388ee.firebasestorage.app",
  messagingSenderId: "341704822886",
  appId: "1:341704822886:web:c99034aa0e6918517edda7"
};
const sources = {todo:"loading",cases:"loading",links:"loading"};
const data = {todo:null,cases:[],links:new Map()};
let unsubscribe = [];
let loginGeneration = 0;

function todayRome(now = new Date()) {
  const values = new Intl.DateTimeFormat("it-IT",{
    timeZone:"Europe/Rome",year:"numeric",month:"2-digit",day:"2-digit"
  }).formatToParts(now);
  return ["year","month","day"].map(type => values.find(part=>part.type===type).value).join("-");
}

function checkCases(value) {
  if (!value) return [];
  if (typeof value.payload !== "string") throw Error("Archivio non leggibile");
  const parsed = JSON.parse(value.payload);
  if (!Array.isArray(parsed?.cases)) throw Error("Archivio non leggibile");
  return array(parsed.cases);
}

function overview(todo, cases, links) {
  const projects = new Map(array(todo?.projects).map(project => [project.id,text(project.name)]));
  const tasks = array(todo?.tasks)
    .filter(task => statuses.includes(task.status) && text(task.title).trim())
    .sort((a,b) => statuses.indexOf(a.status)-statuses.indexOf(b.status))
    .map(task => ({
      title:task.title,
      details:[projects.get(task.projectId),statusNames[task.status]].filter(Boolean).join(" · ")
    }));
  const items = cases.filter(item => item.status !== "Chiuso")
    .sort((a,b) => (b.priority === "Alta")-(a.priority === "Alta") || text(b.date).localeCompare(text(a.date)))
    .map(item => ({title:text(item.title)||"Fascicolo senza titolo",
      details:[text(item.status)||"Aperto",text(item.code)].filter(Boolean).join(" · ")}));

  const due = new Map();
  for (const alarm of array(todo?.alerts)) {
    if (isoDate(alarm.nextDate) && text(alarm.title).trim()) {
      due.set("reminder:"+alarm.id,{title:alarm.title,date:alarm.nextDate,
        details:["Promemoria ToDoApp",text(alarm.time)].filter(Boolean).join(" · ")});
    }
  }
  for (const item of cases) {
    if (item.status === "Chiuso") continue;
    for (const action of array(item.actions)) {
      if (!action.done && isoDate(action.date) && text(action.title).trim()) {
        due.set("ps_action_"+item.id+"_"+action.id,{title:action.title,date:action.date,
          details:["ProblemSolvingApp",text(item.title)].filter(Boolean).join(" · ")});
      }
    }
  }
  // Azioni collegate: lo stato e la scadenza del documento dedicato hanno precedenza.
  for (const [id,action] of links) {
    if (action.archived) continue;
    due.delete(id);
    if (action.status !== "done" && isoDate(action.date) && text(action.title).trim()) {
      due.set(id,{title:action.title,date:action.date,
        details:[text(action.caseTitle),statusNames[action.status]||"Da fare","Collegata a entrambe le app"].filter(Boolean).join(" · ")});
    }
  }
  return {tasks,cases:items,due:[...due.values()].sort((a,b) => a.date.localeCompare(b.date)||a.title.localeCompare(b.title,"it"))};
}

function visibleDate(value) {
  return new Intl.DateTimeFormat("it-IT",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"})
    .format(new Date(value+"T12:00:00Z"));
}

function renderPanel(key, rows, dependencies, emptyText) {
  const list = $(key+"-list");
  list.replaceChildren();
  const waiting = dependencies.some(name => sources[name] === "loading");
  const missing = dependencies.filter(name => sources[name] === "error");
  const limited = rows.slice(0,8);
  $(key+"-count").textContent = dependencies.some(name=>sources[name]==="ready") ? String(rows.length) : "";
  $(key+"-message").textContent = [
    waiting ? "Caricamento in corso…" : "",
    missing.length ? "Dati non disponibili: "+missing.map(name=>sourceNames[name]).join(", ")+"." : "",
    !waiting && !missing.length && !rows.length ? emptyText : "",
    rows.length>limited.length ? "Prime "+limited.length+" di "+rows.length+" voci." : ""
  ].filter(Boolean).join(" ");
  const today = todayRome();
  for (const entry of limited) {
    const row = document.createElement("li");
    const title = document.createElement("strong");
    title.textContent = entry.title;
    row.append(title);
    if (entry.date) {
      const date = document.createElement("time");
      date.className = "date"+(entry.date<today?" overdue":"");
      date.dateTime = entry.date;
      date.textContent = entry.date<today ? "Scaduta · "+visibleDate(entry.date)
        : entry.date===today ? "Oggi" : visibleDate(entry.date);
      row.append(date);
    }
    const meta = document.createElement("div");
    meta.className = "meta";
    meta.textContent = entry.details;
    row.append(meta);
    list.append(row);
  }
}

function renderDashboard() {
  const result = overview(data.todo,data.cases,data.links);
  renderPanel("tasks",result.tasks,["todo"],"Nessuna attività ToDo aperta.");
  renderPanel("cases",result.cases,["cases"],"Nessun fascicolo aperto.");
  renderPanel("due",result.due,["links","cases","todo"],"Nessuna azione o promemoria con scadenza.");
}

function stopReading() {
  for (const stop of unsubscribe) stop();
  unsubscribe = [];
  data.todo = null;
  data.cases = [];
  data.links = new Map();
  for (const name of Object.keys(sources)) sources[name] = "loading";
}

async function startControlRoom() {
  $("today-label").textContent = new Intl.DateTimeFormat("it-IT",{
    timeZone:"Europe/Rome",weekday:"long",day:"numeric",month:"long"
  }).format(new Date());

  const [appSdk,authSdk,dbSdk] = await Promise.all([
    import("https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js"),
    import("https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js"),
    import("https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js")
  ]);
  const app = appSdk.initializeApp(firebaseConfig);
  const auth = authSdk.getAuth(app);
  const db = dbSdk.getFirestore(app);
  const login = $("login");
  login.hidden = false;
  $("account-status").textContent = "Verifica dell’accesso Firebase…";

  authSdk.onAuthStateChanged(auth, user => {
    window.dispatchEvent(new Event("controlroom-ready"));
    const generation = ++loginGeneration;
    stopReading();
    const allowed = user?.uid === allowedUser;
    $("dashboard").hidden = !allowed;
    $("logout").hidden = !user;
    login.hidden = Boolean(user);
    $("account-status").textContent = allowed ? "Accesso effettuato · "+(user.email || "Account Firebase")
      : user ? "Questo account non è autorizzato a leggere il cruscotto."
      : "Accedi con lo stesso account Firebase delle due app.";
    renderDashboard();
    if (!allowed) return;
    const watch = (name,ref,convert) => {
      const fail = () => {
        if (generation !== loginGeneration) return;
        sources[name] = "error";
        renderDashboard();
      };
      unsubscribe.push(dbSdk.onSnapshot(ref,{includeMetadataChanges:true}, snapshot => {
        if (generation !== loginGeneration || snapshot.metadata.fromCache) return;
        try {
          data[name] = convert(snapshot);
          sources[name] = "ready";
          renderDashboard();
        } catch { fail(); }
      },fail));
    };
    watch("todo",dbSdk.doc(db,"control_room","main_data"),s => s.exists()?s.data():null);
    watch("cases",dbSdk.doc(db,"problem_solving",allowedUser),s => checkCases(s.exists()?s.data():null));
    const links = dbSdk.query(dbSdk.collection(db,"control_room"),dbSdk.where("kind","==",todoKind));
    watch("links",links,s => new Map(s.docs.map(doc => [doc.id,doc.data()])));
  }, () => {
    stopReading();
    $("dashboard").hidden = true;
    renderDashboard();
    $("retry-connection").hidden = false;
    $("account-status").textContent = "Sessione Firebase non disponibile. Premi Riprova.";
    window.dispatchEvent(new Event("controlroom-unavailable"));
  });

  login.addEventListener("submit",async event => {
    event.preventDefault();
    const {email,password} = login.elements;
    const button = login.querySelector("button");
    button.disabled = true;
    try {
      await authSdk.signInWithEmailAndPassword(auth,email.value.trim(),password.value);
    } catch {
      $("account-status").textContent = "Accesso non riuscito. Controlla email, password e connessione.";
    } finally {
      password.value = "";
      button.disabled = false;
    }
  });
  $("logout").addEventListener("click", async () => {
    try { await authSdk.signOut(auth); }
    catch { $("account-status").textContent = "Uscita non riuscita. Riprova."; }
  });
}

startControlRoom().catch(() => {
  window.dispatchEvent(new Event("controlroom-unavailable"));
});
