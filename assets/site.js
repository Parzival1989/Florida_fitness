"use strict";
document.documentElement.classList.add("js");
const nav=document.querySelector("#nav"), menu=document.querySelector(".menu");
function closeMenu(){nav?.classList.remove("open");menu?.setAttribute("aria-expanded","false");}
menu?.addEventListener("click",()=>{const active=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(active));});
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&menu?.getAttribute("aria-expanded")==="true"){closeMenu();menu.focus();}});
const data=document.querySelector("#goal-data"),buttons=[...document.querySelectorAll("[data-goal]")],panel=document.querySelector(".lab-panel");
if(data&&panel){const goals=JSON.parse(data.textContent);buttons.forEach(button=>button.addEventListener("click",()=>{const n=Number(button.dataset.goal),g=goals[n];if(!g)return;buttons.forEach(b=>b.setAttribute("aria-pressed",String(b===button)));panel.dataset.state=String(n);document.querySelector("#goal-title").textContent=g[1];document.querySelector("#goal-tags").textContent=g[2];document.querySelector("#goal-description").textContent=g[3];document.querySelector("#lab-index").textContent=String(n+1).padStart(2,"0")+" / 04";}));}
const badge=document.querySelector("#schedule");
function regularHours(){if(!badge)return;try{const parts=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Toronto",weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).map(p=>[p.type,p.value]));const weekend=["Sat","Sun"].includes(parts.weekday),minutes=Number(parts.hour)*60+Number(parts.minute),open=minutes>=(weekend?540:360)&&minutes<(weekend?1020:1320);badge.dataset.status=open?"open":"closed";badge.querySelector("span").textContent=document.body.dataset[open?"open":"closed"];}catch{}}
regularHours();if(badge)setInterval(regularHours,60000);
