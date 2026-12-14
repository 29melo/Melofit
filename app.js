const PLAN = [
 {day:"Monday",short:"MON",title:"Upper body strength",type:"STRENGTH",items:[["Incline push-ups","3 × 8–12"],["Standard push-ups","3 × 2–3"],["Pike push-ups","2 × 4–6"],["Prone Y raises","2 × 10–12"],["Reverse snow angels","2 × 10–12"],["Self-resisted rows","2 × 10 each arm"]]},
 {day:"Tuesday",short:"TUE",title:"Lower body strength",type:"STRENGTH",items:[["Bodyweight squats","3 × 10–15"],["Reverse lunges","2 × 8 each leg"],["Glute bridges","3 × 12–15"],["Single-leg calf raises","2 × 10–12 each leg"],["Wall sit","2 × 20–30 sec"]]},
 {day:"Wednesday",short:"WED",title:"Active recovery",type:"RECOVERY",items:[["Easy walk","10–20 minutes"],["Gentle mobility","5–10 minutes"]]},
 {day:"Thursday",short:"THU",title:"Upper body + core",type:"STRENGTH",items:[["Incline push-ups","3 × 8–12"],["Close-grip incline push-ups","2 × 6–10"],["Self-resisted rows","3 × 10 each arm"],["Prone W raises","2 × 10–12"],["Plank","2 × 15–30 sec"],["Dead bug","2 × 8 each side"]]},
 {day:"Friday",short:"FRI",title:"Lower body + light conditioning",type:"CONDITIONING",items:[["Split squats","2 × 8 each leg"],["Bodyweight squats","2 × 12"],["Glute bridges","2 × 15"],["Mountain climbers","2 × 15–20 total"],["High knees / brisk march","2 × 20 sec"]]},
 {day:"Saturday",short:"SAT",title:"Full-body athletic practice",type:"ATHLETIC",items:[["Incline push-ups","2 × 8–10"],["Bodyweight squats","2 × 12"],["Reverse lunges","2 × 6 each leg"],["Bear crawls","2 × 10–15 sec"],["Plank","2 × 20 sec"]]},
 {day:"Sunday",short:"SUN",title:"Rest day",type:"RECOVERY",items:[["Rest and recover","No workout required"],["Optional gentle walk","Only if you feel like it"]]}
];
const KEY="melofit-data-v1";
let data=load();
let selectedDay=new Date().getDay()===0?6:new Date().getDay()-1;
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{sessions:{},weights:[]}}catch(e){return {sessions:{},weights:[]}}}
function save(){localStorage.setItem(KEY,JSON.stringify(data));renderAll()}
function dateKey(d=new Date()){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function dayKey(i){let d=new Date();let monday=(d.getDay()+6)%7;d.setDate(d.getDate()-monday+i);return dateKey(d)}
function session(i,key=dayKey(i)){let s=data.sessions[key+"_"+i];if(!s){s={checks:{},reps:{},notes:"",finished:false};data.sessions[key+"_"+i]=s}return s}
function completed(i,key=dayKey(i)){let s=data.sessions[key+"_"+i];return s?PLAN[i].items.filter((_,j)=>s.checks[j]).length:0}
function weekSessions(){return PLAN.filter((_,i)=>completed(i)>0).length}
function renderTabs(){document.getElementById("dayTabs").innerHTML=PLAN.map((p,i)=>`<button class="daytab ${i===selectedDay?"active":""}" data-day="${i}"><strong>${p.short}</strong>${completed(i)>0?"✓":"·"}</button>`).join("");document.querySelectorAll("[data-day]").forEach(b=>b.onclick=()=>{selectedDay=+b.dataset.day;renderWorkout()})}
function renderWorkout(){
 const p=PLAN[selectedDay],key=dayKey(selectedDay),s=session(selectedDay,key),count=p.items.filter((_,j)=>s.checks[j]).length,pct=Math.round(count/p.items.length*100);
 document.getElementById("todayLabel").textContent=key===dateKey()?"TODAY'S PLAN":"WEEK PLAN · "+new Date(key+"T12:00:00").toLocaleDateString(undefined,{month:"short",day:"numeric"});
 document.getElementById("dayTitle").textContent=p.day;document.getElementById("daySubtitle").textContent=p.title;document.getElementById("doneCount").textContent=count+"/"+p.items.length;document.getElementById("percent").textContent=pct+"%";document.getElementById("weekCount").textContent=weekSessions();document.getElementById("progressBar").style.width=pct+"%";document.getElementById("sessionHeading").textContent=p.day+" exercises";document.getElementById("dayType").textContent=p.type;document.getElementById("sessionNotes").value=s.notes||"";
 document.getElementById("exerciseList").innerHTML=p.items.map(([name,sets],j)=>`<div class="exercise"><input type="checkbox" data-check="${j}" ${s.checks[j]?"checked":""} aria-label="Mark ${name} complete"><div><div class="exname">${name}</div><div class="sets">${sets}</div><div class="repbox"><label for="rep-${j}">Completed reps / time</label><input id="rep-${j}" type="text" data-rep="${j}" value="${escapeHtml(s.reps[j]||"")}" placeholder="e.g. 10, 8, 7"></div></div></div>`).join("");
 document.querySelectorAll("[data-check]").forEach(el=>el.onchange=()=>{s.checks[el.dataset.check]=el.checked;save()});
 document.querySelectorAll("[data-rep]").forEach(el=>el.onchange=()=>{s.reps[el.dataset.rep]=el.value;save()});
 renderTabs();
}
function escapeHtml(x){return String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function renderProgress(){
 const entries=Object.entries(data.sessions).filter(([k,s])=>s.finished||Object.values(s.checks||{}).some(Boolean)).sort((a,b)=>b[0].localeCompare(a[0]));
 document.getElementById("totalSessions").textContent=entries.length;document.getElementById("totalExercises").textContent=Object.values(data.sessions).reduce((n,s)=>n+Object.values(s.checks||{}).filter(Boolean).length,0);
 let streak=0,d=new Date();for(let i=0;i<365;i++){let k=dateKey(d);let found=Object.entries(data.sessions).some(([key,s])=>key.startsWith(k+"_")&&(s.finished||Object.values(s.checks||{}).some(Boolean)));if(found){streak++;d.setDate(d.getDate()-1)}else if(i===0){d.setDate(d.getDate()-1)}else break}
 document.getElementById("currentStreak").textContent=streak;
 document.getElementById("historyList").innerHTML=entries.length?entries.slice(0,20).map(([k,s])=>{let [date,i]=k.split("_"),p=PLAN[+i];return `<div class="historyrow"><div><b>${p?p.day:"Workout"}</b><div class="notice">${date} · ${p?p.title:""}</div></div><span class="pill">${p?p.items.filter((_,j)=>s.checks[j]).length:0}/${p?p.items.length:0} done</span></div>`}).join(""):"No sessions logged yet.";
 document.getElementById("weightHistory").innerHTML=data.weights.slice(-6).reverse().map(w=>`${w.date}: <b>${w.kg} kg</b>`).join("<br>")||"No check-ins yet.";
}
function renderAll(){renderWorkout();renderProgress()}
document.getElementById("sessionNotes").onchange=e=>{session(selectedDay).notes=e.target.value;localStorage.setItem(KEY,JSON.stringify(data))};
document.getElementById("finishBtn").onclick=()=>{let s=session(selectedDay);s.finished=true;save();alert("Session saved. Good work.");};
document.getElementById("clearDayBtn").onclick=()=>{if(confirm("Clear this day's ticks, reps and notes?")){delete data.sessions[dayKey(selectedDay)+"_"+selectedDay];save()}};
document.getElementById("saveWeight").onclick=()=>{let v=Number(document.getElementById("weightInput").value);if(!v||v<1){alert("Enter a valid weight in kg.");return}data.weights.push({date:dateKey(),kg:v});document.getElementById("weightInput").value="";save()};
document.querySelectorAll(".nav button").forEach(b=>b.onclick=()=>{document.querySelectorAll(".nav button").forEach(x=>x.classList.toggle("active",x===b));document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id===b.dataset.view));renderAll()});
document.getElementById("exportBtn").onclick=()=>{let blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="melofit-backup-"+dateKey()+".json";a.click();URL.revokeObjectURL(a.href)};
document.getElementById("importBtn").onclick=()=>{let f=document.getElementById("importFile").files[0];if(!f){alert("Choose a backup file first.");return}let r=new FileReader();r.onload=()=>{try{let x=JSON.parse(r.result);if(!x.sessions||!Array.isArray(x.weights))throw Error();if(confirm("Replace the workout data on this phone with this backup?")){data=x;save();alert("Backup restored.")}}catch(e){alert("That file doesn't look like a MeloFit backup.")}};r.readAsText(f)};
function updateConnection(){document.getElementById("connection").textContent=navigator.onLine?"● READY":"● OFFLINE";document.getElementById("connection").style.color=navigator.onLine?"var(--accent)":"#ffd27a"}
window.addEventListener("online",updateConnection);window.addEventListener("offline",updateConnection);
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
updateConnection();renderAll();
