'use strict';
const cases = {
  retail: {name:'Apparel retail',product:'shirts',price:250000,qty:1200,cost:150000,fixed:30000000,elasticity:1.5},
  electronics: {name:'Electronics',product:'headphones',price:500000,qty:650,cost:300000,fixed:40000000,elasticity:2.1},
  hospitality: {name:'Food service',product:'meals',price:50000,qty:2400,cost:30000,fixed:18000000,elasticity:0.8}
};
let base=cases.retail;
function parameters(b){
  return [
    {key:'price', title:'Selling price', value:b.price*1.2, min:b.price*.6, max:b.price*1.6, step:b.price/100,
    info:'The amount a customer pays for one unit. Moving this slider changes both the number of units sold and the amount earned per sale.'},
    {key:'cost', title:'Unit cost', value:b.cost, min:b.price*.2, max:b.price, step:b.price/100,
    info:'The variable cost of selling one additional unit, including materials, packaging and other costs that rise with output.'},
    {key:'fixed', title:'Fixed costs', value:b.fixed, min:0, max:b.fixed*2, step:b.fixed/100,
    info:'Monthly expenses that stay the same as sales change within the model, such as rent and insurance. Higher fixed costs reduce profit without changing the demand curve.'},
    {key:'elasticity', title:'Price elasticity (PED)', value:b.elasticity, min:0.5, max:2.5, step:0.1,
    info:'Price elasticity of demand measures the percentage change in sales for a 1% price change. Move right for a stronger response. With PED of −1.5, a 1% price rise lowers sales by approximately 1.5%.'}
  ];
}
let controls=parameters(base);
const startingShop = () => Object.fromEntries(controls.map(c => [c.key, c.value]));
function forecast(shop, price = shop.price) {
  const demand = base.qty * (price / base.price) ** (-shop.elasticity);
  const revenue = price*demand;
  const profit = (price - shop.cost) * demand - shop.fixed;
  return {demand,revenue,profit,margin:100*profit/revenue,variable:shop.cost*demand,price,cost:shop.cost,fixed:shop.fixed,elasticity:-shop.elasticity};
}
function bestPrice(shop, field) {
  let best = -Infinity, price = shop.price;
  for (let p=controls[0].min; p<=controls[0].max; p+=controls[0].step) {
    const y = forecast(shop,p)[field];
    if(y > best + 0.001) { best=y; price=p; }
  }
  return price;
}
const moneyFmt=new Intl.NumberFormat('en-US',{maximumFractionDigits:0});
const salesFmt=new Intl.NumberFormat('en-US',{maximumFractionDigits:1});
const money = n => moneyFmt.format(Math.abs(n)<.5?0:n).replace('-', '−');
const qty = n => salesFmt.format(n).replace('-', '−');
function takeaway(shop,field) {
  const e = shop.elasticity;
  const {profit}=forecast(shop);
  if(field==='demand'){
    if(e===1) return '<b>Unit elastic demand.</b> A 1% price rise reduces sales by about 1%, leaving revenue unchanged.';
    return '<b>'+(e>1?'Elastic':'Inelastic')+' demand.</b> A 1% price increase reduces quantity demanded by approximately '+qty(e)+'%.';
  }
  if(field==='revenue'){
    if(e===1) return '<b>Constant revenue.</b> Lower volume offsets the higher selling price. Costs still affect profit.';
    return e>1?'<b>Elastic demand.</b> Lowering the price increases revenue because the gain in volume outweighs the price cut.':'<b>Inelastic demand.</b> Revenue rises with price because sales volume falls proportionally less.';
  }
  const optimal=bestPrice(shop,'profit'), max=forecast(shop,optimal).profit;
  if(max<-.5) return '<b>Loss across the price range.</b> A price of '+money(optimal)+' UZS minimises the loss at the current costs.';
  if(Math.abs(max-profit)<.5) return '<b>Maximum operating profit.</b> This price gives the highest profit among the available prices.';
  return '<b>Maximum operating profit.</b> At '+money(optimal)+' UZS per unit, monthly profit would reach '+money(max)+' UZS.';
}
