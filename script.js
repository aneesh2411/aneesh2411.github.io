"use strict";
const svgNS="http://www.w3.org/2000/svg";
const waveGroup=document.querySelector(".wave-lines");
for(let row=0;row<39;row++){
  const p=document.createElementNS(svgNS,"path");
  let d="";
  for(let x=0;x<=720;x+=5){
    const envelope=Math.exp(-Math.pow((x-365)/205,2));
    const y=270+(row-19)*5.2+envelope*(Math.sin(x/61+row*.105)*(84+row*.9)+Math.sin(x/117-row*.075)*34);
    d+=(x===0?"M":"L")+x+" "+y.toFixed(2)+" ";
  }
  p.setAttribute("d",d);p.setAttribute("stroke-width",row%5===0?"1.65":"0.95");p.setAttribute("opacity",String(.32+(.55*Math.sin(Math.PI*row/39))));waveGroup.append(p);
}
const waveform=document.querySelector(".waveform");
const cases={
  human:{title:"Human pickup",copy:"A greeting followed by a pause.",icon:"✓",shape:i=>i<26?Math.abs(Math.sin(i*1.7)*Math.sin(i*.21))*60+5:5+3*Math.sin(i)},
  voicemail:{title:"Voicemail greeting",copy:"A longer sustained recorded greeting.",icon:"✓",shape:i=>Math.abs(Math.sin(i*1.3)*Math.sin(i*.115+1))*60+8},
  uncertain:{title:"Uncertain — abstain",copy:"Insufficient evidence for a confident decision.",icon:"?",shape:i=>7+Math.abs(Math.sin(i*.81))*14}
};
const bars=Array.from({length:64},()=>{const bar=document.createElement("span");waveform.append(bar);return bar;});
const setCase=(name)=>{
  const c=cases[name];if(!c)return;
  bars.forEach((b,i)=>{b.style.height=Math.max(3,c.shape(i))+"px";});
  document.querySelector("#decision-label").textContent=c.title;
  document.querySelector("#decision-copy").textContent=c.copy;
  const icon=document.querySelector(".decision-icon");icon.textContent=c.icon;icon.style.color=name==="uncertain"?"#ffcb87":"#74d7ad";
  document.querySelectorAll("[data-case]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.case===name)));
};
document.querySelectorAll("[data-case]").forEach(b=>b.addEventListener("click",()=>setCase(b.dataset.case)));
setCase("human");
const menu=document.querySelector(".menu"),links=document.querySelector(".nav-links");
const closeMenu=()=>{links.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label","Open navigation");};
menu.addEventListener("click",()=>{const open=links.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"Close navigation":"Open navigation");});
links.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu();});
document.querySelector("#year").textContent=new Date().getFullYear();
if("IntersectionObserver" in window&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
  const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target);}}},{threshold:.05});
  document.querySelectorAll(".section-heading,.feature,.job,.about-title,.about-detail,.contact").forEach(e=>{e.classList.add("reveal");observer.observe(e);});
}
