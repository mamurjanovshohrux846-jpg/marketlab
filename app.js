'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const icons={
  office:'<path d="M3 21h18M5 21V4l9-2v19m0-13h5v13M9 7h1m-1 4h1m-1 4h1"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
  store:'<path d="M4 11v9a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-9M3 9l2-6h14l2 6M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M9 9l1-6m5 6-1-6M9 21v-6h6v6"/>',
  book:'<path d="M12 5Q7 2 2 4v15q5-2 10 1 5-3 10-1V4q-5-2-10 1v15"/>',
  target:'<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="5.25"/><circle cx="12" cy="12" r="1.45" fill="currentColor" stroke="none"/>',
  function:'<path d="M14 4q-.8-1-2.2-1c-2.1 0-2.9 1.4-3.3 4L6.6 17Q6 22 2 20m2.5-10H12m1 2 7.5 8m.5-8-8.5 8"/>',
  pin:'<path d="M20 10c0 5-6.5 11-8 12-1.5-1-8-7-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
  sliders:'<path d="M3 6h4m4 0h10M3 12h10m4 0h4M3 18h3m4 0h11"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="8" cy="18" r="2"/>',
  reset:'<path d="M3 4v6h6M3.6 9a9 9 0 1 1 .3 7"/>',
  bag:'<path d="M5.2 7h13.6l1.6 12a2 2 0 0 1-2 2.1H5.6a2 2 0 0 1-2-2.1L5.2 7Z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>',
  wallet:'<path d="M20 8H5a2.5 2.5 0 0 1-.5-5H18v5M2.5 5.5V19a2 2 0 0 0 2 2H20V8m0 4h-4a2.5 2.5 0 0 0 0 5h4z"/>',
  growth:'<path d="m2.5 17.5 6.8-7 4.1 4.1L22 6M15 6h7v7"/>',
  bulb:'<path d="M9 17c0-4-4-4.5-4-9a7 7 0 1 1 14 0c0 4.5-4 5-4 9zM9.5 20h5m-4 2h3"/>',
  info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 11v5m0-9v.4"/>',
  cross:'<path d="m6 6 12 12M18 6 6 18"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  chart:'<path d="M3 3v18h18M6 6q3 9 14 10"/>',
  compare:'<path d="M3 6h18m-4-4 4 4-4 4M21 18H3m4 4-4-4 4-4"/>',
  truck:'<path d="M3 17H1V5h13v12H8m6-9h4l4 5v4h-1m-5 0h-2"/><circle cx="5.5" cy="17" r="2.5"/><circle cx="18.5" cy="17" r="2.5"/>',
  calc:'<rect x="4" y="2" width="16" height="20" rx="3"/><path d="M8 7h8m0 5v5m-8-5h.3m3.4 0h.3m-4 5h.3m3.4 0h.3"/>',
  scale:'<path d="M5 21h14M12 3v18M3 6h18M6 6l-4 9q4 4 8 0L6 6Zm12 0-4 9q4 4 8 0l-4-9Z"/>',
  percent:'<path d="M4 20 20 4"/><circle cx="6" cy="6" r="3"/><circle cx="18" cy="18" r="3"/>',
  coin:'<circle cx="12" cy="12" r="9.5"/><path d="M15.2 8.4c-1-2-6.1-2-6.1 1 0 3.6 6.2 1.7 6.2 5.2 0 2.8-5.1 3.1-6.6 1M12 5v14"/>'
};
const icon=name=>'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">'+icons[name]+'</svg>';
$$('[data-icon]').forEach(n=>n.outerHTML=icon(n.dataset.icon));
const modal=$('#modal');
function openDialog(title,body){
  $('.dialog-content').innerHTML='<div class="head"><h2 id="dialog-title">'+title+'</h2><button aria-label="Close" class="close" data-action="close">'+icon('cross')+'</button></div>'+body;
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;
  $('.close').focus({preventScroll:true});
}
modal.addEventListener('click',event=>{if(event.target===modal)modal.close()});
function showModel(){
  openDialog('Model assumptions',`
    <p>These scenarios use illustrative data. The base case for ${base.name.toLowerCase()} assumes monthly sales of ${money(base.qty)} ${base.product} at ${money(base.price)} UZS each.</p>
    <h3>Demand</h3>
    <div class="equation">Units sold = ${money(base.qty)} × (price ÷ ${money(base.price)})<sup>PED</sup></div>
    <p>The model assumes a constant negative price elasticity of demand (PED), unchanged incomes and competitor prices, and enough capacity to meet demand.</p>
    <p>The 1% rule approximates small price changes. For larger changes, the curve can give different results from dividing percentage changes based on the original values.</p>
    <h3>Financial measures</h3>
    <p>Revenue equals price multiplied by sales volume. Operating profit subtracts variable costs and monthly fixed costs from revenue. Divide operating profit by revenue to calculate the operating margin.</p>
    <p>Calculations use unrounded estimates. Changes in the margin are expressed in percentage points (pp). Currency values are in Uzbek so‘m.</p>
    <button class="primary" data-action="close">Close</button>`);
}
let shop=startingShop(),series='demand',hoverPrice=null,scale=null;
const fields=[
  ['price','Selling price','UZS'],['cost','Unit cost','UZS'],['fixed','Fixed costs','UZS'],['elasticity','Price elasticity',''],
  ['demand','Units sold','units'],['revenue','Revenue','UZS'],['variable','Variable costs','UZS'],['profit','Operating profit','UZS'],['margin','Operating margin','%']
];
const topMetrics=['demand','revenue','profit','margin'];
const fmt=(k,v)=>k==='margin'?v.toFixed(1).replace('-','−')+'%':k==='elasticity'?v.toFixed(1).replace('-','−'):k==='demand'?qty(v):money(v);
function renderInputs(){
  $('#sliders').innerHTML=controls.map(c=>`
    <div class="control">
      <div class="label">
        <div class="name"><label for="input-${c.key}">${c.title}</label>
          <button class="info" data-help="${c.key}" aria-label="About ${c.title.toLowerCase()}">${icon('info')}</button>
        </div>
        <output for="input-${c.key}" id="value-${c.key}"></output>
      </div>
      <input type="range" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.value}" id="input-${c.key}" data-control="${c.key}">
      <div class="ends">${c.key==='elasticity'?'<span>−0.5</span><span>−2.5</span>':'<span>'+money(c.min)+'</span><span>'+money(c.max)+'</span>'}</div>
    </div>`).join('');
  reset();
}
function syncControl(c) {
  const value=shop[c.key], input=$('#input-'+c.key), isPED=c.key==='elasticity';
  input.value=value;
  input.style.setProperty('--pct',((value-c.min)/(c.max-c.min)*100)+'%');
  input.setAttribute('aria-valuetext',isPED?'PED minus '+value:money(value)+' UZS');
  $('#value-'+c.key).innerHTML=isPED?'−'+value.toFixed(1):money(value)+' <small>UZS</small>';
}
function compare(k,a,b){
  const points=k==='margin';
  const change=points ? b-a : (b-a)/Math.abs(a)*100;
  const rounded=Math.round(Math.abs(change)*10)/10;
  return {value:(rounded===0?'':change<0?'−':'+')+rounded.toFixed(1)+(points?' pp':'%'),dir:!rounded?'same':change>0?'positive':'negative'};
}
function update(){
  const values=forecast(shop),initial=forecast(base);
  const rows=fields.map(([key,name,unit])=>({key,name,unit,baseValue:initial[key],value:values[key],...{diff:compare(key,initial[key],values[key])}}));
  $('#metrics').innerHTML=rows.filter(r=>topMetrics.includes(r.key)).map(r=>`
    <div class="metric">
      <span class="metric-name">${r.name}</span>
      <div class="figure"><strong>${fmt(r.key,r.value)}</strong>${r.unit==='UZS'?'<span>UZS</span>':''}</div>
      <div class="variance"><span class="${r.diff.dir}">${r.diff.value}</span> vs base case</div>
    </div>`).join('');
  $('#comparison').innerHTML=rows.map(r=>`
    <tr><th scope="row">${r.name}${r.unit==='UZS'?' <small>UZS</small>':''}</th>
    <td>${fmt(r.key,r.baseValue)}</td><td>${fmt(r.key,r.value)}</td><td class="${topMetrics.includes(r.key)?r.diff.dir:''}">${r.diff.value}</td></tr>`).join('');
  $('#insight').innerHTML=takeaway(shop,series);
  drawChart();
}
function reset(){
  shop=startingShop();
  hoverPrice=null;
  controls.forEach(syncControl);update();
}
$('#industry').onchange=e=>{
  base=cases[e.target.value];controls=parameters(base);renderInputs();
};
$('#export').onclick=()=>{
  const init=forecast(base),values=forecast(shop);
  const data=[['Industry','Period','Metric','Unit','Base case','Scenario','Change','Change unit']];
  for(const [key,name,unit] of fields){
    const format=v=>key==='margin'||key==='demand'||key==='elasticity'?v.toFixed(2):Math.round(v);
    const delta=key==='margin'?values[key]-init[key]:(values[key]-init[key])/Math.abs(init[key])*100;
    data.push([base.name,'Month',name,unit,format(init[key]),format(values[key]),delta.toFixed(2),key==='margin'?'pp':'%']);
  }
  const blob=new Blob([data.map(row=>row.join(',')).join('\r\n')],{type:'text/csv;charset=utf-8;'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);a.download='MarketLab-'+$('#industry').value+'.csv';a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
};
$('#reset').onclick=reset;
$('#sliders').oninput=e=>{
  const key=e.target.dataset.control;
  shop[key]=+e.target.value;
  hoverPrice=null;
  syncControl(controls.find(c=>c.key===key));
  update();
};
$('#chart-tabs').onclick=e=>{
  const btn=e.target.closest('button');
  if(!btn)return;
  series=btn.dataset.series;
  hoverPrice=null;
  $$('#chart-tabs button').forEach(b=>b.setAttribute('aria-pressed',b===btn));
  $('#chart-title').textContent={demand:'Demand curve',revenue:'Revenue curve',profit:'Operating profit'}[series];
  update();
};

const graph=$('#chart'),svg=$('#plot'),tag=$('.tag');
const clamp=(n,a,b)=>Math.min(Math.max(n,a),b);
function stepSize(delta){
  const power=10**Math.floor(Math.log10(delta || 1));
  return power*([1,1.5,2,2.5,3,4,5,6,8,10].find(k=>k*power>=delta)||10);
}
function shortMoney(num){
  if(Math.abs(num)<.5)return '0';
  return Math.abs(num)>=1000000?Number((num/1000000).toFixed(3)).toString().replace('-','−')+'M':money(num/1000)+'k';
}
function drawChart(){
  const w=graph.clientWidth,h=graph.clientHeight;
  if(!w||!h)return;
  const narrow=w<440, isDemand=series==='demand';
  const left=narrow?47:68,right=w-(narrow?17:24),top=narrow?55:30,bottom=h-47;
  const minP=controls[0].min,maxP=controls[0].max;
  const dp=maxP-minP;
  const points=Array.from({length:181},(_,i)=>{
    const price=minP+dp*i/180, val=forecast(shop,price);
    return isDemand?[val.demand,price]:[price,val[series]];
  });
  let minX=0,maxX,minY,maxY,xStep,yStep;
  if(isDemand){
    xStep=stepSize((points[0][0]*1.035)/(narrow?4:6));
    maxX=Math.ceil(points[0][0]*1.035/xStep)*xStep;
    minY=minP-dp/5;maxY=maxP;yStep=dp/5;
  }else{
    minX=minP;maxX=maxP;xStep=dp/5;
    const vs=[...points.map(p=>p[1]),forecast(base)[series]],low=Math.min(...vs),high=Math.max(...vs);
    const extra=Math.max((high-low)*.1,Math.abs(high)*.09,1);
    yStep=stepSize((high-low+2*extra)/6);
    minY=Math.floor((low-extra)/yStep)*yStep;
    maxY=Math.ceil((high+extra)/yStep)*yStep;
  }
  const x=v=>left+(v-minX)*(right-left)/(maxX-minX);
  const y=v=>bottom-(v-minY)*(bottom-top)/(maxY-minY);
  scale={left,right,top,bottom,minX,maxX,minY,maxY,isDemand};
  const line=(a,b,c,d,stroke,dash='')=>`<path d="M${a},${b} L${c},${d}" stroke="${stroke}" ${dash?'stroke-dasharray="'+dash+'"':''} />`;
  const txt=(a,b,label,align,cls='')=>`<text x="${a}" y="${b}" text-anchor="${align}" class="${cls}">${label}</text>`;
  let body='<defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0c998b" stop-opacity=".18"/><stop offset="1" stop-color="#0c998b" stop-opacity=".012"/></linearGradient></defs>';
  body+=txt(0,narrow?39:12,isDemand?'Price (UZS)':(series==='profit'?'Profit':'Revenue')+' (UZS)','start','axis');
  body+=txt((left+right)/2,h-2,isDemand?'Monthly demand (units)':'Selling price (UZS)','middle','axis');
  for(let v=minY;v<=maxY+.01;v+=yStep){
    body+=line(left,y(v),right,y(v),v===0?'#a1acb8':'#e2e8ec',v===0?'':'4 4');
    body+=txt(left-11,y(v)+4,isDemand&&!narrow?money(v):shortMoney(v),'end');
  }
  for(let v=minX;v<=maxX+.01;v+=xStep){
    body+=txt(x(v),bottom+21,isDemand?money(v):shortMoney(v),'middle');
  }
  body+=line(left,top,left,bottom,'#d2dbe1')+line(left,bottom,right,bottom,'#d2dbe1');
  const curve=points.map(([a,b],i)=>(i?'L':'M')+x(a).toFixed(2)+','+y(b).toFixed(2)).join(' ');
  const fillPath=curve+' L'+x(points.at(-1)[0])+','+bottom+' L'+x(points[0][0])+','+bottom+' Z';
  body+='<path d="'+fillPath+'" fill="url(#area)"/><path d="'+curve+'" stroke="#008578" stroke-width="2.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  const p=hoverPrice??shop.price, out=forecast(shop,p), current=forecast(shop);
  const point=(pr,v)=>isDemand?[x(v.demand),y(pr)]:[x(pr),y(v[series])];
  const [px,py]=point(p,out), [cx,cy]=point(shop.price,current);
  body+=line(left,py,px,py,'#4eafa4','5 4')+line(px,py,px,bottom,'#4eafa4','5 4');
  const [bx,by]=point(base.price,forecast(base));
  body+=`<circle cx="${bx}" cy="${by}" r="5.25" fill="#677587" stroke="white" stroke-width="2"/>`;
  if(p!==shop.price)body+=`<circle cx="${cx}" cy="${cy}" r="5" fill="#078478" stroke="white" stroke-width="2"/>`;
  body+=`<circle cx="${px}" cy="${py}" r="13" fill="#15988b" opacity=".15"/><circle cx="${px}" cy="${py}" r="7.5" fill="#008578" stroke="white" stroke-width="3"/><rect class="hover-zone" x="${left-4}" y="${top-7}" width="${right-left+8}" height="${bottom-top+14}" fill="transparent"/>`;
  svg.innerHTML=body;
  tag.innerHTML=isDemand?'<b>'+qty(out.demand)+' units</b> at '+money(p)+' UZS':'<b>'+money(out[series])+' UZS</b> at '+money(p);
  if(p!==shop.price&&!narrow)tag.innerHTML+='<small> Select to set price</small>';
  const th=tag.offsetHeight,tw=tag.offsetWidth;
  tag.style.left=Math.round(narrow?(w-tw)/2:clamp(px+14+tw<=w?px+14:px-14-tw,left+2,w-tw))+'px';
  tag.style.top=Math.round(narrow?0:py-th-10>1?py-th-10:py+14)+'px';
  const desc=isDemand?'Demand falls as price rises. Expected sales at your price are '+qty(current.demand)+' units.':series+' at your price is '+money(current[series])+' UZS.';
  graph.setAttribute('aria-label',desc+' Price is '+money(shop.price)+' UZS. Use the price slider to change it.');
}
function priceFromEvent(evt){
  const rect=graph.getBoundingClientRect(), a=evt.clientX-rect.left,b=evt.clientY-rect.top;
  const {left,right,top,bottom,minX,maxX,isDemand}=scale;
  if(a<left-6||b<top-9||a>right+6||b>bottom+9)return null;
  const xVal=minX+(a-left)/(right-left)*(maxX-minX);
  const raw=isDemand?base.price*(Math.max(.1,xVal)/base.qty)**(-1/shop.elasticity):xVal;
  return clamp(Math.round(raw/controls[0].step)*controls[0].step,controls[0].min,controls[0].max);
}
graph.addEventListener('pointermove',evt=>{
  if(evt.pointerType!=='mouse'||!scale)return;
  const newP=priceFromEvent(evt);
  if(hoverPrice!==newP){hoverPrice=newP;drawChart()}
});
graph.addEventListener('pointerleave',()=>{if(hoverPrice!==null){hoverPrice=null;drawChart()}});
graph.onclick=evt=>{
  if(!scale)return;
  const price=priceFromEvent(evt);
  if(price===null)return;
  shop.price=price;hoverPrice=null;
  syncControl(controls[0]);update();
};
new ResizeObserver(drawChart).observe(graph);
document.fonts.ready.then(drawChart);
document.addEventListener('click',event=>{
  const el=event.target.closest('button');
  if(!el)return;
  if(el.dataset.help){
    const c=controls.find(c=>c.key===el.dataset.help);
    openDialog(c.title,'<p>'+c.info+'</p><button class="primary" data-action="close">Close</button>');
    return;
  }
  switch(el.dataset.action){
    case 'close':modal.close();break;
    case 'model':showModel();break;
    case 'formulas':showFormulas();break;
    case 'profile':showProgress();break;
    default: if(el.dataset.action) handleStudyAction(el);
  }
});
function navigate(){
  if(modal.open)modal.close();
  const path=location.hash.substring(1).split('/');
  const page=['lessons','practice'].includes(path[0])?path[0]:'simulator';
  $$('.page').forEach(sec=>sec.hidden=sec.id!==page);
  $$('nav a').forEach(a=>{
    if(a.dataset.page===page)a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  document.title={lessons:'Lessons',practice:'Practice',simulator:'Pricing analysis'}[page]+' · MarketLab';
  if(page==='lessons')renderLessons(path[1]);
  if(page==='practice')renderPractice();
  if(page==='simulator'){hoverPrice=null;drawChart()}
  window.scrollTo(0,0);
}
window.onhashchange=navigate;
document.querySelectorAll('.top a').forEach(a=>a.addEventListener('click',e=>{
  if(a.hash===location.hash){e.preventDefault();window.scrollTo(0,0)}
}));
renderInputs();
navigate();
