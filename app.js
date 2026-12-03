const icon=(body)=>`<svg class="tile-icon" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
const icons={
  it:icon('<rect x="7" y="7" width="26" height="20" rx="2"/><path d="M4 32h32l-3-5H7zM11 12h18v10H11z"/>'),
  design:icon('<path d="M6 33V17h8v6h6V11h8V6h7v27zM10 21h2m12-6h2m4-5h2M4 36h32"/>'),
  robo:icon('<rect x="8" y="11" width="24" height="20" rx="5"/><path d="M20 6v5m-6 10v.1m12-.1v.1M15 27h10m-15 9v-5m20 5v-5M4 16h4m24 0h4"/><circle cx="15" cy="21" r="1.5"/><circle cx="25" cy="21" r="1.5"/>'),
  media:icon('<rect x="5" y="8" width="30" height="24" rx="4"/><path d="M17 14v12l10-6zM9 4h22"/>'),
  tech:icon('<rect x="10" y="10" width="20" height="20" rx="2"/><path d="M15 4v6m10-6v6M15 30v6m10-6v6M4 15h6m-6 10h6m20-10h6m-6 10h6"/>'),
  photon:icon('<path d="M20 3v7m0 20v7M3 20h7m20 0h7M8 8l5 5m14 14 5 5M32 8l-5 5m-14 14-5 5"/><circle cx="20" cy="20" r="6"/>'),
  vr:icon('<path d="M5 13a3 3 0 0 1 3-3h24a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3h-7l-5-5-5 5H8a3 3 0 0 1-3-3zM9 16h5m-5 3h4"/><circle cx="14" cy="22" r="3"/><circle cx="26" cy="22" r="3"/>'),
  bio:icon('<path d="M9 32c14 0 10-24 22-24M9 8c14 0 10 24 22 24M11 13h8m-11 7h15m-12 7h9"/><path d="m5 31 4 3 4-3"/>'),
  nano:icon('<path d="m20 5 8 5v9l-8 5-8-5v-9zM8 20l-5 3v7l6 4 6-4v-7l-5-3m16 0 5 3v7l-6 4-6-4v-7l5-3"/>'),
  space:icon('<ellipse cx="20" cy="20" rx="17" ry="7" transform="rotate(-28 20 20)"/><circle cx="20" cy="20" r="8"/><path d="m27 11 3-5M10 29l-3 5"/>'),
  aero:icon('<path d="M20 20 9 10c-4-3-7 2-3 5l10 6-9 7c-4 3 1 7 4 4l9-10 10 8c4 3 7-2 3-5l-11-6 10-8c4-3-1-7-4-4z"/><circle cx="20" cy="20" r="3"/>')
};
const quantums=[
  {name:'АЙТИ',icon:'it'},
  {name:'ПРОМЫШЛЕННЫЙ ДИЗАЙН',icon:'design'},
  {name:'РОБО',icon:'robo'},
  {name:'МЕДИА',icon:'media'},
  {name:'ХАЙТЕК',icon:'tech'},
  {name:'ФОТОНИКА',icon:'photon'},
  {name:'VR',icon:'vr'},
  {name:'БИО',icon:'bio'},
  {name:'НАНО',icon:'nano'},
  {name:'КОСМО',icon:'space'},
  {name:'АЭРО',icon:'aero'}
];
const selected=new Set();
const grid=document.getElementById('quantumGrid');
const selectedCount=document.getElementById('selectedCount');
const toast=document.getElementById('toast');
let toastTimer;
function renderQuantum({name,icon:key}){
  return `<button class="quantum-card" type="button" aria-pressed="false" aria-label="${name}: не выбрано" data-name="${name}">${icons[key]}<span class="tile-name">${name}</span><span class="tile-lamp" aria-hidden="true"></span></button>`;
}
grid.innerHTML=quantums.map(renderQuantum).join('');
grid.addEventListener('click',event=>{
  const button=event.target.closest('.quantum-card');
  if(!button)return;
  const name=button.dataset.name,isSelected=!selected.has(name);
  if(isSelected)selected.add(name);else selected.delete(name);
  button.classList.toggle('selected',isSelected);
  button.setAttribute('aria-pressed',String(isSelected));
  button.setAttribute('aria-label',`${name}: ${isSelected?'выбрано':'не выбрано'}`);
  selectedCount.textContent=String(selected.size).padStart(2,'0');
  toast.textContent=isSelected?`${name} — направление выбрано`:`${name} — направление закрыто`;
  toast.classList.add('show');clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>toast.classList.remove('show'),1900);
});

let rebootTimer=null;
document.getElementById('power').addEventListener('click',()=>{
  if(rebootTimer)return;
  const body=document.body,button=document.getElementById('power');
  const fill=document.getElementById('progressFill'),percent=document.getElementById('loadPercent');
  const loadingText=document.getElementById('loadingText'),systemState=document.getElementById('systemState');
  const startedAt=performance.now(),duration=60000;
  button.disabled=true;body.classList.add('rebooting');
  loadingText.textContent='ПЕРЕЗАГРУЗКА СИСТЕМЫ';systemState.textContent='ВЫПОЛНЯЕТСЯ ПЕРЕЗАПУСК';
  fill.style.width='0%';percent.textContent='0%';
  rebootTimer=setInterval(()=>{
    const progress=Math.min(100,(performance.now()-startedAt)/duration*100);
    fill.style.width=`${progress}%`;percent.textContent=`${Math.floor(progress)}%`;
    if(progress>=100){
      clearInterval(rebootTimer);rebootTimer=null;body.classList.remove('rebooting');
      fill.style.width='100%';percent.textContent='100%';
      loadingText.textContent='СИСТЕМА ГОТОВА К ОТКРЫТИЯМ';systemState.textContent='ГОТОВА К РАБОТЕ';
      button.disabled=false;toast.textContent='Система успешно перезапущена';toast.classList.add('show');
      clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2300);
    }
  },100);
});

function updateClock(){document.getElementById('clock').textContent=new Intl.DateTimeFormat('ru-RU',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Yekaterinburg'}).format(new Date())}
updateClock();setInterval(updateClock,30000);

const virusPointer=document.getElementById('virusPointer');
document.addEventListener('pointermove',event=>{
  if(event.pointerType==='touch')return;
  virusPointer.style.transform=`translate3d(${event.clientX-29}px,${event.clientY-29}px,0)`;
  virusPointer.classList.add('visible');
});
document.addEventListener('pointerout',event=>{if(!event.relatedTarget)virusPointer.classList.remove('visible')});
window.addEventListener('blur',()=>virusPointer.classList.remove('visible'));
