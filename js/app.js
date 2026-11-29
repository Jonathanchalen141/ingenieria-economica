const money = value => new Intl.NumberFormat('es-EC',{style:'currency',currency:'USD'}).format(value);
const number = id => Number(document.getElementById(id).value);
const valid = (...values) => values.every(v => Number.isFinite(v) && v >= 0);
function showResult(id, title, value, detail) {
  document.getElementById(id).innerHTML = `<strong>${title}: ${money(value)}</strong>${detail}`;
}
document.getElementById('simpleCalc').addEventListener('click', () => {
  const c=number('simpleCapital'), rate=number('simpleRate')/100, n=number('simplePeriods');
  if(!valid(c,rate,n)){document.getElementById('simpleResult').textContent='Ingresa valores numéricos iguales o mayores que cero.';return;}
  const interest=c*rate*n, total=c+interest;
  showResult('simpleResult','Interés generado',interest,`Monto acumulado: <b>${money(total)}</b> · Fórmula: I = C × i × n.`);
});
document.getElementById('compoundCalc').addEventListener('click', () => {
  const c=number('compoundCapital'), rate=number('compoundRate')/100, n=number('compoundPeriods');
  if(!valid(c,rate,n)){document.getElementById('compoundResult').textContent='Ingresa valores numéricos iguales o mayores que cero.';return;}
  const future=c*Math.pow(1+rate,n);
  showResult('compoundResult','Valor futuro',future,`Interés acumulado: <b>${money(future-c)}</b> · Fórmula: VF = VP(1 + i)ⁿ.`);
});
document.getElementById('presentCalc').addEventListener('click', () => {
  const f=number('presentFuture'), rate=number('presentRate')/100, n=number('presentPeriods');
  if(!valid(f,rate,n)){document.getElementById('presentResult').textContent='Ingresa valores numéricos iguales o mayores que cero.';return;}
  const present=f/Math.pow(1+rate,n);
  showResult('presentResult','Valor presente',present,`Fórmula: VP = VF / (1 + i)ⁿ.`);
});
document.querySelectorAll('[data-open]').forEach(button=>button.addEventListener('click',()=>{
  const item=window.courseContent[button.dataset.open];
  if(!item)return;
  document.getElementById('detailTitle').textContent=item.title;
  document.getElementById('detailSubtitle').textContent=item.subtitle;
  document.getElementById('detailPanel').innerHTML=item.html;
  document.getElementById('detalle').scrollIntoView({behavior:'smooth'});
}));
const toggle=document.getElementById('menuToggle'), nav=document.getElementById('mainNav');
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}));
