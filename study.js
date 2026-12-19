'use strict';
const original=[
  {id:'ped',name:'Price elasticity of demand',short:'PED',color:'purple',symbol:'chart',
   lead:'Measure how sales volume responds to a price change.',
   formula:'PED = % change in quantity demanded ÷ % change in price',
   concept:'PED tells you how strongly customers react to a change in your own price. Keep the minus sign in the calculation. Use the size of the number, ignoring its sign, to classify the response.',
   example:'A stationery retailer raises the price of a notebook from 20,000 to 22,000 UZS. Daily sales fall from 100 units to 85.',
   steps:['Price rises by (22,000 − 20,000) ÷ 20,000 × 100 = 10%.','Quantity demanded changes by (85 − 100) ÷ 100 × 100 = −15%.','PED = −15 ÷ 10 = −1.5.'],
   meaning:'Demand is elastic because 1.5 is above 1. Here, revenue falls from 2,000,000 to 1,870,000 UZS. Below 1 in absolute value, demand is inelastic. Exactly 1 means unit elastic demand.'},
  {id:'yed',name:'Income elasticity of demand',short:'YED',color:'green',symbol:'wallet',
   lead:'Classify goods using changes in household income and purchases.',
   formula:'YED = % change in quantity demanded ÷ % change in income',
   concept:'Start with what customers buy, then divide by the change in what they earn. Keep the price fixed. If incomes rise and people buy less of a product, its YED is negative.',
   example:'A family’s monthly income rises from 5 million to 6 million UZS. They now take 12 taxi rides a month instead of 8.',
   steps:['Income rises by (6 − 5) ÷ 5 × 100 = 20%.','Quantity demanded rises by (12 − 8) ÷ 8 × 100 = 50%.','YED = 50 ÷ 20 = +2.5.'],
   meaning:'For this family, taxi rides fall into the luxury category in this income range. YED above 1 means demand rises proportionally more than income. Between 0 and 1 indicates a necessity. A negative YED indicates an inferior good.'},
  {id:'xed',name:'Cross elasticity of demand',short:'XED',color:'blue',symbol:'compare',
   lead:'Identify substitutes and complements from price and sales data.',
   formula:'XED = % change in demand for A ÷ % change in price of B',
   concept:'Look at two different products. Put the quantity response of your product on top, and the price change of the other product underneath.',
   example:'A competing mobile provider raises its subscription price by 20%. Demand for your plan rises from 100 to 110 subscriptions per day.',
   steps:['The competitor’s price changes by +20%.','Demand for your plan changes by (110 − 100) ÷ 100 × 100 = 10%.','XED = 10 ÷ 20 = +0.5.'],
   meaning:'The positive sign suggests the two plans are substitutes. A negative XED suggests complements, such as printers and ink cartridges. Zero means no measured response.'},
  {id:'pes',name:'Price elasticity of supply',short:'PES',color:'orange',symbol:'truck',
   lead:'Assess how capacity affects a firm’s response to higher prices.',
   formula:'PES = % change in quantity supplied ÷ % change in price',
   concept:'PES measures how strongly producers respond to a change in selling price over a given period. A factory running at full capacity may be unable to increase output in the short run.',
   example:'The market price rises by 10%. A factory can now supply 126 units per day, up from 120.',
   steps:['Price changes by +10%.','Quantity supplied changes by (126 − 120) ÷ 120 × 100 = 5%.','PES = 5 ÷ 10 = 0.5.'],
   meaning:'Supply is inelastic because 0.5 is below 1. With time to install more machinery, supply might become more elastic. A PES above 1 is elastic and 1 is unit elastic.'},
  {id:'revenue',name:'Sales revenue',short:'Revenue',color:'blue',symbol:'bag',
   lead:'Compare the effect of new prices and sales volumes on revenue.',
   formula:'Revenue = price per unit × quantity sold',
   concept:'Revenue is the money earned from sales before any costs are deducted. A higher selling price can bring in less revenue if it drives too many customers away.',
   example:'A retailer sells 120 units in one day at 25,000 UZS each. The next day it sells 95 at 30,000 UZS each.',
   steps:['First day revenue = 25,000 × 120 = 3,000,000 UZS.','Second day revenue = 30,000 × 95 = 2,850,000 UZS.','Change in revenue = 2,850,000 − 3,000,000 = −150,000 UZS.'],
   meaning:'Revenue fell by 150,000 UZS. The retailer also sold 25 fewer units. If the savings on variable costs exceed 150,000 UZS, profit rises.'},
  {id:'profit',name:'Costs and profit',short:'Profit',color:'green',symbol:'growth',
   lead:'Separate variable costs from fixed costs and calculate profit.',
   formula:'Profit = (price − variable cost per unit) × units sold − fixed costs',
   concept:'Materials and packaging are variable costs. The more units you sell, the more you pay for them. Fixed costs such as rent stay the same within the period and output range you are studying.',
   example:'You sell 120 units for 25,000 UZS each. Each costs 15,000 UZS to make. Daily fixed costs are 300,000 UZS.',
   steps:['Each sale contributes 25,000 − 15,000 = 10,000 UZS towards fixed costs and profit.','Total contribution = 10,000 × 120 = 1,200,000 UZS.','Profit = 1,200,000 − 300,000 = 900,000 UZS.'],
   meaning:'The business earns 900,000 UZS profit that day. A negative number means a loss. If you sell fewer units, the rent still needs to be paid.'},
  {id:'break',name:'Break-even output',short:'Break-even',color:'orange',symbol:'scale',
   lead:'Calculate the sales volume needed to cover total costs.',
   formula:'Break-even units = fixed costs ÷ (price − variable cost per unit)',
   concept:'At break-even, revenue exactly covers all costs. Each sale helps pay the fixed costs as long as the selling price is higher than the variable cost per unit.',
   example:'You sell each unit for 25,000 UZS. It costs 15,000 UZS to make. You have 300,000 UZS in daily fixed costs.',
   steps:['Contribution per unit = 25,000 − 15,000 = 10,000 UZS.','Break-even output = 300,000 ÷ 10,000 = 30 units.','At 30 units, revenue and total costs both equal 750,000 UZS.'],
   meaning:'The 31st unit brings the first 10,000 UZS of profit. If you get a fractional break-even quantity, round up to find the smallest whole number of units needed to avoid a loss.'},
  {id:'margin',name:'Profit margin',short:'Margin',color:'purple',symbol:'percent',
   lead:'Measure how much of every so‘m in sales remains as profit.',
   formula:'Profit margin = profit ÷ revenue × 100',
   concept:'A margin expresses profit as a percentage of revenue. It helps compare two firms with different levels of sales. Use revenue as the denominator. Dividing by costs would calculate a markup.',
   example:'A business earns 3,000,000 UZS in revenue and pays 2,100,000 UZS in total costs.',
   steps:['Profit = 3,000,000 − 2,100,000 = 900,000 UZS.','Profit as a fraction of revenue = 900,000 ÷ 3,000,000 = 0.30.','Profit margin = 0.30 × 100 = 30%.'],
   meaning:'For every 100 UZS of revenue, 30 UZS remains as profit. A firm with a higher margin can still earn less total profit if its sales are much smaller.'}
];
const allLessons=[...original,...additions];
const byUnit=u=>u.topics.map(id=>allLessons.find(l=>l.id===id));
const lessons=units.flatMap(byUnit);
const groupOf=l=>units.find(g=>g.topics.includes(l.id));
const subjectLessons=subject=>lessons.filter(l=>groupOf(l).subject===subject);
const economics=subjectLessons('Economics'),business=subjectLessons('Business');
const findLesson=id=>lessons.find(l=>l.id===id);
const percentFormula='% change = (new value − original value) ÷ original value × 100';
let progress={done:[],correct:0,total:0},stored=true;
try{
  const saved=JSON.parse(localStorage.getItem('marketlab-progress-v1'));
  if(saved && Array.isArray(saved.done) && Number.isInteger(saved.total) && Number.isInteger(saved.correct)) progress=saved;
}catch{stored=false}
function save(){
  try{localStorage.setItem('marketlab-progress-v1',JSON.stringify(progress))}
  catch{stored=false}
}
function showFormulas(){
  const list=items=>items.filter(l=>l.formula).map(l=>'<div class="formula-row"><strong>'+l.formula.split(' = ')[0]+'</strong><span>'+l.formula.split(' = ')[1]+'</span></div>').join('');
  openDialog('Formula sheet',`
    <div class="equation">${percentFormula}</div>
    <p>Keep decreases negative. In an elasticity calculation the percentage signs cancel out.</p>
    <h3>Economics</h3>${list(economics)}
    <h3>Business</h3>${list(business)}
    <p>For break-even, each unit must make a positive contribution towards fixed costs.</p>`);
}
function showProgress(){
  const next=lessons.find(l=>!progress.done.includes(l.id));
  openDialog('My study progress',`
    <h3>${progress.done.length} of ${lessons.length} lessons completed</h3>
    <progress value="${progress.done.length}" max="${lessons.length}"></progress>
    <h3>Practice accuracy</h3>
    <p>${progress.total?progress.correct+' correct out of '+progress.total+' attempts ('+Math.round(100*progress.correct/progress.total)+'%).':'Complete a practice question to see your score here.'}</p>
    <p>${stored?'Your progress is saved in this browser.':'Progress is available for this visit only.'}</p>
    <button class="primary" data-action="continue" data-path="${next?'lessons/'+next.id:'practice'}">${next?'Study '+next.short:'Go to practice'}</button>`);
}
function renderLessons(id){
  const course=findLesson(id),root=$('#lessons');
  if(course){
    const done=progress.done.includes(course.id);
    root.innerHTML=`<div class="study-width">
      <div class="head study-head"><a class="plain" href="#lessons">${icon('book')} All lessons</a>
      <span class="subtle">${progress.done.length} of ${lessons.length} completed</span></div>
      <article class="panel lesson-body ${course.color}">
        <div class="lesson-lead"><span class="tile">${icon(course.symbol)}</span>${groupOf(course).subject} · ${groupOf(course).name}</div>
        <h1>${course.name}</h1>
        <p>${course.concept}</p><div class="equation">${course.principle||course.formula}</div>
        <h2>Worked example</h2><p>${course.example}</p>
        <ol>${course.steps.map(s=>'<li>'+s+'</li>').join('')}</ol>
        ${course.id==='equilibrium'?marketDiagram():''}<div class="takeaway"><h3>What it means</h3><p>${course.meaning}</p></div>
        <div class="actions">
          <button data-action="done" data-id="${course.id}" class="outline" aria-pressed="${done}">${icon('check')} ${done?'Completed':'Mark complete'}</button>
          <button data-action="start" class="primary" data-id="${course.id}">Practise this topic</button>
        </div>
      </article></div>`;
    if(course.id==='equilibrium')bindDiagram();
    return;
  }
  root.innerHTML=`<div class="section-title head lesson-intro"><div><h1>Lessons</h1><p>Explore ${lessons.length} topics with worked examples and practice questions.</p></div>
    <div class="completion"><span>${progress.done.length} of ${lessons.length} completed</span><progress aria-label="Lessons completed" value="${progress.done.length}" max="${lessons.length}"></progress></div>
    </div>`;
  catalogue(root,false);
}
function shuffle(arr){
  const copy=[...arr];
  for(let i=copy.length-1;i>0;i--){
    const k=Math.floor(Math.random()*(i+1));
    [copy[i],copy[k]]=[copy[k],copy[i]];
  }
  return copy;
}
const pick=arr=>arr[Math.floor(Math.random()*arr.length)];
const signed=v=>(v>0?'+':'')+String(v).replace('-','−');
function elasticityQuestion(l,variant){
  const key=l.id,denom={ped:'Price',yed:'Income',xed:'Price of B',pes:'Price'}[key];
  const factor={ped:'The selling price per unit',yed:'A family’s monthly income',xed:'The price of product B',pes:'The market price per unit'}[key];
  const response=key==='pes'?'The quantity the producer can supply each day':key==='yed'?'The number of taxi rides they take each month':key==='xed'?'Daily demand for product A':'Daily quantity demanded';
  const rate={ped:[-1.5,-.5,-2,-1,-.8],xed:[.5,-1.5,2,-.5,0],yed:[2.5,-.5,.5,-1.2,1.5],pes:[.5,1.5,2,1,.8]}[key][variant];
  const base=key==='yed'?5000000:pick([20000,25000,30000]);
  const before=key==='yed'?(variant===3?pick([25,50]):pick([20,40])):pick([100,200,300]);
  const pct=pick([10,20,-10,-20]),qPct=Math.round(rate*pct*100)/100;
  const now=Math.round(base*(1+pct/100)),after=before*(1+qPct/100);
  const type=key==='yed'?rate<0?'an inferior good':rate>1?'a luxury good':'a normal necessity':key==='xed'?rate<0?'complements':rate>0?'substitutes':'unrelated in this example':(Math.abs(rate)>1?'elastic':Math.abs(rate)<1?'inelastic':'unit elastic')+(key==='ped'?' demand':' supply');
  const meaning=key==='xed'?'Products A and B are '+type+'.':key==='yed'?'For this family, taxi travel is '+type+'.':'This indicates '+type+'.';
  return {id:key,prompt:factor+' changes from '+money(base)+' to '+money(now)+' UZS. '+response+' changes from '+qty(before)+' to '+qty(after)+'. Calculate '+l.short+'.',answer:rate,unit:'',hint:'Use the original values as your bases. Divide the percentage change in quantity by the percentage change in '+denom.toLowerCase()+'. Include the sign.',
    steps:[denom+' changes by ('+money(now)+' − '+money(base)+') ÷ '+money(base)+' × 100 = '+signed(pct)+'%.',
      'Quantity changes by ('+qty(after)+' − '+qty(before)+') ÷ '+qty(before)+' × 100 = '+signed(qPct)+'%.',
      l.short+' = '+signed(qPct)+' ÷ ('+signed(pct)+') = '+signed(rate)+'. '+meaning]};
}
function businessQuestion(l,variant){
  const id=l.id, price=[20000,25000,18000,30000,24000][variant],amount=pick([60,80,100,120,150]);
  const unitCost=price-pick([5000,8000,10000]), contribution=price-unitCost;
  const breakeven=pick([25,30,40,50,70]),fixed=breakeven*contribution;
  const revenue=price*amount,profit=amount*contribution-fixed;
  const stem='Each unit sells for '+money(price)+' UZS and costs '+money(unitCost)+' UZS to make. Daily fixed costs are '+money(fixed)+' UZS. ';
  if(id==='revenue')return {id,prompt:'You sell '+amount+' units at '+money(price)+' UZS each today. Each costs '+money(unitCost)+' UZS to make. What is today’s revenue?',answer:revenue,unit:'UZS',hint:'Revenue is the money from sales before deducting any costs.',steps:['Multiply the selling price by the number sold.',money(price)+' × '+amount+' = '+money(revenue)+' UZS. The production cost matters for profit.']};
  if(id==='profit')return {id,prompt:stem+'You sell '+amount+' units today. Calculate your daily profit.',answer:profit,unit:'UZS',hint:'Find the contribution from one unit, multiply by the number sold and deduct fixed costs once.',steps:['Contribution per unit = '+money(price)+' − '+money(unitCost)+' = '+money(contribution)+' UZS.','Total contribution = '+money(contribution)+' × '+amount+' = '+money(contribution*amount)+' UZS.','Profit = '+money(amount*contribution)+' − '+money(fixed)+' = '+money(profit)+' UZS.'+(profit<0?' This is a loss.':'')]};
  if(id==='break')return {id,prompt:stem+'How many units must you sell to break even?',answer:breakeven,unit:'units',hint:'Work out how much each unit contributes towards fixed costs.',steps:['Contribution per unit = '+money(price)+' − '+money(unitCost)+' = '+money(contribution)+' UZS.','Break-even output = '+money(fixed)+' ÷ '+money(contribution)+' = '+breakeven+' units.']};
  const margin=[5,10,15,20,25][variant], earnings=Math.round(revenue*margin/100);
  return {id,prompt:'Today the firm has revenue of '+money(revenue)+' UZS and total costs of '+money(revenue-earnings)+' UZS. What is the profit margin as a percentage?',answer:margin,unit:'%',hint:'Start by finding profit. Use revenue as the denominator.',steps:['Profit = '+money(revenue)+' − '+money(revenue-earnings)+' = '+money(earnings)+' UZS.','Profit margin = '+money(earnings)+' ÷ '+money(revenue)+' × 100 = '+margin+'%.']};
}
const filters={lessons:{subject:'All topics',query:''},practice:{subject:'All topics',query:''}};
function catalogue(root,practice){
  const state=filters[root.id];
  const block=document.createElement('div');
  block.innerHTML=`<div class="catalogue-controls">
    <div class="tabs" role="group" aria-label="Subject">${['All topics','Economics','Business'].map(s=>`<button data-subject="${s}" aria-pressed="${state.subject===s}">${s}</button>`).join('')}</div>
    <div class="searchbar"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg>
      <input type="search" aria-label="Search topics" placeholder="Search topics" autocomplete="off"></div></div>
    <div class="matches" role="status"></div><div class="catalogue"></div>`;
  root.append(block);
  const input=block.querySelector('input'),list=block.querySelector('.catalogue'),matches=block.querySelector('.matches');
  input.value=state.query;
  function render(){
    let count=0;
    const words=state.query.trim().toLowerCase().split(/\s+/);
    const groups=units.map(u=>{
      if(state.subject!=='All topics'&&state.subject!==u.subject)return '';
      const visible=byUnit(u).filter(l=>{
        const key=[u.subject,u.name,l.name,l.short,l.lead,l.concept,l.principle,l.formula,l.example,l.meaning].join(' ').toLowerCase();
        const terms=key.split(/[^a-z0-9]+/);
        return words.every(word=>['ped','yed','xed','pes','gdp','cpi'].includes(word)?terms.includes(word):key.includes(word));
      });
      if(!visible.length)return '';
      count+=visible.length;
      return `<section class="panel unit">
        <div class="head unit-head">
          <div class="unit-title"><span class="unit-icon">${icon(u.symbol)}</span>
            <div><div class="subject">${u.subject}</div><h2>${u.name}</h2></div></div>
          <button class="outline" data-action="start" data-id="${u.id}" aria-label="Practise ${u.name}">Practice set</button>
        </div>
        ${visible.map(l=>{
          const heading=u.id==='elastic'?l.short+' · '+l.name:l.name;
          const done=progress.done.includes(l.id);
          const inner=`<span class="lesson-name"><b>${heading}</b>
            ${!practice?'<span>'+l.lead+'</span>':''}</span>
            ${practice?'<span class="quick">Start quiz</span>':done?'<span class="done" aria-label="Completed">'+icon('check')+'<span>Completed</span></span>':'<span class="row-book">'+icon('book')+'</span>'}`;
          return practice?`<button class="lesson-row" data-action="start" data-id="${l.id}">${inner}</button>`:`<a class="lesson-row" href="#lessons/${l.id}">${inner}</a>`;
        }).join('')}
      </section>`;
    }).join('');
    list.innerHTML=groups||'<div class="panel empty"><h2>No matching topics</h2><p>Try a different search or select all topics.</p><button class="outline" data-clear>Clear filters</button></div>';
    matches.textContent=state.query.trim()||state.subject!=='All topics'?count+' topic'+(count===1?'':'s'):'';
  }
  input.oninput=()=>{state.query=input.value;render()};
  block.onclick=e=>{
    const btn=e.target.closest('[data-subject],[data-clear]');
    if(!btn)return;
    if(btn.hasAttribute('data-clear')){state.query=input.value='';input.focus()}
    state.subject=btn.dataset.subject||'All topics';
    block.querySelectorAll('[data-subject]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.subject===state.subject));
    render();
  };
  render();
}
function marketDiagram(){
  return `<section class="market-figure" aria-label="Market equilibrium diagram">
    <h3>Test a different market price</h3>
    <div class="chart-key"><span>Demand</span><span>Supply</span></div>
    <svg viewBox="0 0 450 250" role="img" aria-label="Demand falls and supply rises. They cross at 40 units and 30 thousand UZS." xmlns="http://www.w3.org/2000/svg">
      <text x="4" y="15">Price (thousand UZS)</text>
      ${[0,10,20,30,40,50].map(v=>`<path d="M40 ${210-3.6*v}H420" stroke="#dbe5eb" stroke-dasharray="3 3"/><text x="31" y="${215-3.6*v}" text-anchor="end">${v}</text>`).join('')}
      ${[0,20,40,60,80,100].map(v=>`<text x="${40+3.8*v}" y="229" text-anchor="middle">${v}</text>`).join('')}
      <text x="230" y="247" text-anchor="middle">Quantity (units)</text>
      <path d="M40 30V210H420" stroke="#8597a3" fill="none"/>
      <path d="M40 30 420 210" stroke="#067b70" stroke-width="3"/>
      <path d="M78 210 268 30" stroke="#3459ac" stroke-width="3"/>
      <path d="M192 102V210" stroke="#526170" stroke-dasharray="4 4"/>
      <circle cx="192" cy="102" r="5" fill="#142338"/>
      <text x="207" y="101">Equilibrium</text>
      <g id="price-line"><path d="M40 0H420" stroke="#637286" stroke-dasharray="6 4"/>
        <circle id="qd" cy="0" r="6" fill="#067b70" stroke="white" stroke-width="1.5"/>
        <circle id="qs" cy="0" r="5" fill="#3459ac" stroke="white" stroke-width="1.5"/></g>
    </svg>
    <div class="head"><label for="market-price">Market price</label><output id="p-level" for="market-price"></output></div>
    <input id="market-price" type="range" min="10" max="45" step="1" value="20">
    <div id="gap" aria-live="polite"></div></section>`;
}
function bindDiagram(){
  const input=$('#market-price');
  input.oninput=()=>{
    const p=+input.value,d=100-2*p,s=10+p;
    input.style.setProperty('--pct',(p-10)/35*100+'%');
    input.setAttribute('aria-valuetext',money(p*1000)+' UZS');
    $('#p-level').textContent=money(p*1000)+' UZS';
    $('#price-line').setAttribute('transform','translate(0 '+(210-3.6*p)+')');
    $('#qd').setAttribute('cx',40+3.8*d);$('#qs').setAttribute('cx',40+3.8*s);
    $('#gap').innerHTML='Buyers demand '+d+' units. Sellers offer '+s+'. <b>'+(s===d?'The market is in equilibrium.':'There is a '+Math.abs(s-d)+'-unit '+(d>s?'shortage.':'surplus.'))+'</b>';
  };
  input.oninput();
}
let quiz=null;
const sets=[
  {id:'mix',name:'Mixed practice',lead:'Test your understanding across both subjects.',symbol:'target'},
  {id:'econ',name:'Economics',lead:'Markets, macroeconomics, international trade and elasticity.',symbol:'chart'},
  {id:'biz',name:'Business',lead:'Marketing, people, operations and finance.',symbol:'office'}
];
function makeQuestions(id){
  const single=findLesson(id),unit=units.find(g=>g.id===id);
  let pool;
  if(single)pool=[single];
  else if(unit)pool=shuffle(byUnit(unit));
  else if(id==='mix')pool=shuffle([...shuffle(economics).slice(0,3),...shuffle(business).slice(0,2)]);
  else {
    const groups=units.filter(g=>g.subject===(id==='econ'?'Economics':'Business'));
    const chosen=groups.map(g=>pick(byUnit(g)));
    pool=shuffle([...chosen,pick(groups.flatMap(byUnit).filter(l=>!chosen.includes(l)))]);
  }
  return shuffle([0,1,2,3,4]).map((variant,i)=>{
    const l=pool[i%pool.length];
    if(!l.questions)return economics.includes(l)?elasticityQuestion(l,variant):businessQuestion(l,variant);
    const q=l.questions[variant];
    return {...q,id:l.id,options:q.options?shuffle(q.options):null};
  });
}
function startQuiz(id,retry=null){
  const entry=findLesson(id)||[...units,...sets].find(g=>g.id===id);
  const questions=retry||makeQuestions(id);
  quiz={id,title:entry.short||entry.name,questions,pos:0,answered:[],hint:false,draft:''};
  if(location.hash!=='#practice')location.hash='practice';
  else {renderPractice();window.scrollTo(0,0)}
}
function readAnswer(val){
  let v=val.trim().replace(/−/g,'-').replace(/[\s\u00a0]/g,'').replace(/%$/,'');
  if(/^[+-]?\d{1,3}(,\d{3})+(\.\d+)?$/.test(v))v=v.replaceAll(',','');
  else v=v.replace(',','.');
  return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(v)&&Number.isFinite(Number(v))?Number(v):null;
}
function checkAnswer(e){
  e.preventDefault();
  if(!quiz||quiz.answered.length>quiz.pos)return;
  const q=quiz.questions[quiz.pos];
  let val;
  if(q.options){
    const item=$('input[name=choice]:checked');
    if(!item){$('#invalid').textContent='Choose an option first.';return}
    val=q.options[+item.value];
  }else{
    val=readAnswer($('#answer').value);
    if(val===null||($('#answer').value.includes('%')&&q.unit!=='%')){
      $('#invalid').textContent='Enter a number'+(q.unit==='%'?'':' without a percent sign')+'.';
      $('#answer').focus();return;
    }
  }
  const correct=q.options?val===q.answer:Math.abs(q.answer-val)<1e-7;
  quiz.answered.push({correct,val});progress.total++;
  if(correct)progress.correct++;
  save();renderPractice();
  $('[data-action="next"]').focus({preventScroll:true});
  $('.feedback').scrollIntoView({block:'nearest'});
}
const answerText=(q,v)=>q.options?v:qty(v)+(q.unit==='%'?'%':' '+q.unit);
function answerField(q,result){
  if(q.options){
    const chosen=result?result.val:quiz.draft;
    return `<fieldset class="options" aria-label="Answer options">${q.options.map((v,i)=>{
      const mark=result?(v===q.answer?'right':v===chosen?'wrong':''):'';
      return `<label class="choice ${mark}"><input type="radio" name="choice" value="${i}" ${v===chosen?'checked':''} ${result?'disabled':''}><span>${v}</span>${mark?icon(mark==='right'?'check':'cross'):''}</label>`;
    }).join('')}</fieldset>${result?'':'<button class="primary">Check answer</button>'}`;
  }
  return `<div class="answer-row">
      <div class="answer-wrap"><input type="text" placeholder="Your answer" autocomplete="off" id="answer" aria-label="Your answer" ${result?'readonly':''}>
      ${q.unit?'<span>'+q.unit+'</span>':''}</div>
      ${result?'':'<button class="primary">Check answer</button>'}
    </div>`;
}
function renderPractice(){
  const root=$('#practice');
  if(!quiz){
    root.innerHTML=`<div class="section-title"><h1>Practice</h1><p>Answer five questions, check the explanations and retry any you missed.</p></div>
      <div class="set-grid">${sets.map(s=>`<article class="panel lesson-card"><span class="tile">${icon(s.symbol)}</span><h2>${s.name}</h2><p>${s.lead}</p>
        <button class="primary" data-action="start" data-id="${s.id}" aria-label="Start ${s.name}">Start practice</button></article>`).join('')}</div>
      <h2 class="pick-topic">Practise by topic</h2>`;
    catalogue(root,true);return;
  }
  const {pos,questions,answered,title}=quiz,n=questions.length,score=answered.filter(r=>r.correct).length;
  if(pos===n){
    const wrong=questions.filter((q,i)=>!answered[i].correct);
    root.innerHTML=`<div class="study-width"><article class="panel result">
      <span class="tile">${icon('target')}</span><h1>${score} out of ${n} correct</h1><p>${score===n?'You answered every question correctly.':'Review the explanations below or retry the questions you missed.'}</p>
      ${questions.map((q,i)=>`<details><summary><span class="${answered[i].correct?'done':'miss'}">${icon(answered[i].correct?'check':'cross')} ${findLesson(q.id).short}</span> Your answer was ${answerText(q,answered[i].val)}</summary><p>${q.prompt}</p><strong>Correct answer · ${answerText(q,q.answer)}</strong><ol>${q.steps.map(s=>'<li>'+s+'</li>').join('')}</ol></details>`).join('')}
      <div class="actions"><button class="outline" data-action="sets">All topics</button>
      ${wrong.length?'<button class="primary" data-action="retry">Retry missed questions</button>':'<button class="primary" data-action="start" data-id="'+quiz.id+'">Another set</button>'}</div>
      </article></div>`;return;
  }
  const q=questions[pos],l=findLesson(q.id),result=answered[pos];
  const hint=q.hint||l.concept;
  root.innerHTML=`<div class="study-width">
    <div class="head study-head"><button class="plain" data-action="sets">${icon('target')} All topics</button><span class="subtle">${score} correct</span></div>
    <article class="panel question">
      <div class="head"><h2>${title}</h2><span class="subtle">Question ${pos+1} of ${n}</span></div>
      <progress value="${answered.length}" max="${n}" aria-label="Questions answered"></progress>
      <h1>${q.prompt}</h1>
      <p>${q.options?'Choose one answer.':q.unit?'Enter your answer in '+(q.unit==='%'?'percent':q.unit)+'.':'Use the original value for each percentage change. Include the sign in your answer.'}</p>
      <form id="check" novalidate>${answerField(q,result)}<div id="invalid" role="alert"></div></form>
      ${result?`<div class="feedback ${result.correct?'yes':'no'}" role="status">
        <h3>${result.correct?'Correct':'Correct answer · '+answerText(q,q.answer)}</h3>
        ${!result.correct&&!q.options&&result.val===-q.answer&&!q.unit?'<p>Check the signs. Opposite directions give a negative elasticity. The same direction gives a positive one.</p>':''}
        ${q.options?'<p>'+q.steps[0]+'</p>':'<ol>'+q.steps.map(s=>'<li>'+s+'</li>').join('')+'</ol>'}</div>
        <div class="actions"><a href="#lessons/${q.id}" class="plain">Review lesson</a>
          <button class="primary" data-action="next">${pos+1===n?'See results':'Next question'}</button></div>`:
       `<button type="button" class="plain hint" aria-expanded="${quiz.hint}" data-action="hint">${icon('bulb')} ${quiz.hint?'Hide hint':'Show hint'}</button>
        <div class="equation" id="hint" ${quiz.hint?'':'hidden'}>${q.options||!l.formula?'':l.formula}<p>${hint}</p></div>`}
    </article></div>`;
  $('#check').onsubmit=checkAnswer;
  if(!q.options)$('#answer').value=result?String(result.val):quiz.draft;
  $('#check').oninput=e=>{quiz.draft=q.options?q.options[+e.target.value]:e.target.value;$('#invalid').textContent=''};
}
function handleStudyAction(el){
  const a=el.dataset.action,id=el.dataset.id;
  switch(a){
    case 'continue':
      modal.close(); if(location.hash==='#'+el.dataset.path)navigate(); else location.hash=el.dataset.path;break;
    case 'done':
      if(progress.done.includes(id))progress.done=progress.done.filter(i=>i!==id);
      else progress.done.push(id);
      save();renderLessons(id);$('[data-action="done"]').focus({preventScroll:true});break;
    case 'start': startQuiz(id);break;
    case 'sets': quiz=null;renderPractice();window.scrollTo(0,0);break;
    case 'hint':
      quiz.hint=!quiz.hint;el.setAttribute('aria-expanded',quiz.hint);
      el.innerHTML=icon('bulb')+(quiz.hint?'Hide hint':'Show hint');$('#hint').hidden=!quiz.hint;break;
    case 'next':
      quiz.pos++;quiz.hint=false;quiz.draft='';renderPractice();window.scrollTo(0,0);break;
    case 'retry':
      startQuiz(quiz.id,quiz.questions.filter((q,i)=>!quiz.answered[i].correct));break;
  }
}
