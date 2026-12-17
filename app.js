const $=id=>document.getElementById(id);
const read=(k)=>{try{return JSON.parse(localStorage.getItem(k)||"[]")}catch{return []}};
const write=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
$("today").textContent=new Date().toLocaleDateString(undefined,{weekday:"long",year:"numeric",month:"long",day:"numeric"});
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>{
 document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===b));
 document.querySelectorAll(".panel").forEach(p=>p.classList.toggle("hidden",p.id!==b.dataset.tab));
}));
function renderDiary(){ $("diaryList").innerHTML=read("shamora_diary").slice().reverse().map(x=>`<div class="entry"><b>${esc(x.title||"Untitled")}</b><div>${esc(x.body)}</div><small>${esc(x.date)}</small></div>`).join("");}
$("saveDiary").onclick=()=>{const body=$("diaryText").value.trim();if(!body)return alert("Write something first.");const a=read("shamora_diary");a.push({title:$("diaryTitle").value,body,date:new Date().toLocaleString()});write("shamora_diary",a);$("diaryTitle").value="";$("diaryText").value="";renderDiary();};
function renderExpenses(){const a=read("shamora_expenses");$("expenseList").innerHTML=a.slice().reverse().map(x=>`<div class="entry">${esc(x.name)} — ${esc(x.currency)} ${Number(x.amount).toFixed(2)}<small>${esc(x.date)}</small></div>`).join("");const sums={AED:0,INR:0};a.forEach(x=>sums[x.currency]=(sums[x.currency]||0)+Number(x.amount));$("expenseTotal").textContent=`Total: AED ${sums.AED.toFixed(2)} · INR ${sums.INR.toFixed(2)}`;}
$("saveExpense").onclick=()=>{const name=$("expenseName").value.trim(),amount=Number($("expenseAmount").value),currency=$("currency").value;if(!name||!(amount>0))return alert("Enter a description and a positive amount.");const a=read("shamora_expenses");a.push({name,amount,currency,date:new Date().toLocaleString()});write("shamora_expenses",a);$("expenseName").value="";$("expenseAmount").value="";renderExpenses();};
function renderMemories(){$("memoryList").innerHTML=read("shamora_memories").slice().reverse().map(x=>`<div class="entry">${esc(x.body)}<small>${esc(x.date)}</small></div>`).join("");}
$("saveMemory").onclick=()=>{const body=$("memoryText").value.trim();if(!body)return alert("Write a memory first.");const a=read("shamora_memories");a.push({body,date:new Date().toLocaleString()});write("shamora_memories",a);$("memoryText").value="";renderMemories();};
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
$("exportData").onclick=()=>{const data={diary:read("shamora_diary"),expenses:read("shamora_expenses"),memories:read("shamora_memories")};const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="shamora-backup.json";a.click();URL.revokeObjectURL(a.href);};
$("importData").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const d=JSON.parse(await f.text());write("shamora_diary",Array.isArray(d.diary)?d.diary:[]);write("shamora_expenses",Array.isArray(d.expenses)?d.expenses:[]);write("shamora_memories",Array.isArray(d.memories)?d.memories:[]);renderDiary();renderExpenses();renderMemories();alert("Backup restored.");}catch{alert("That backup file could not be read.");}e.target.value="";};
renderDiary();renderExpenses();renderMemories();
if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
