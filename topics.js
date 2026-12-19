'use strict';
// Each unit links the catalogue, lesson pages and practice sets.
const units = [
  ['markets','Economics','Markets and choice','scale','choice demand equilibrium externalities'],
  ['marketing','Business','Marketing','target','research segments mix4 cycle'],
  ['macro','Economics','Macroeconomics','growth','gdp inflation unemployment policy'],
  ['management','Business','Enterprise and people','office','ownership stakeholders motivation recruitment'],
  ['trade','Economics','International trade','compare','advantage balance currency protection'],
  ['operations','Business','Operations and funding','truck','productivity capacity cash funding'],
  ['elastic','Economics','Elasticity','chart','ped yed xed pes'],
  ['finance','Business','Business finance','calc','revenue profit break margin']
].map(([id,subject,name,symbol,topics])=>({id,subject,name,symbol,topics:topics.split(' ')}));
const additions=[];
function lesson(id,name,lead,concept,principle,example,steps,meaning,questions,short=name){
  const unit=units.find(g=>g.topics.includes(id));
  const formula=principle.includes(' = ')?principle:null;
  additions.push({id,name,short,lead,concept,principle,formula,example,steps,meaning,questions,symbol:unit.symbol,color:'teal'});
}
// The first option is the key. Options are shuffled before each attempt.
function mc(prompt,choices,why,hint){
  const options=choices.split('|');
  return {prompt,answer:options[0],options,steps:[why],hint,unit:''};
}
function num(prompt,answer,unit,work,why,hint){
  return {prompt,answer,unit,steps:[work,why],hint};
}
lesson('choice','Scarcity and opportunity cost','Identify what a decision costs in terms of the next best option.',
'Scarcity means that resources are limited relative to what people want. A choice has an opportunity cost even when no money changes hands.',
'Opportunity cost is the value of the best alternative you give up.',
'A printing team has one free afternoon. A school magazine would earn 600,000 UZS, a poster order 450,000 UZS and a flyer order 300,000 UZS after costs. Only one job fits.',
['Rank the three orders by their net returns.','Choose the magazine. The poster order is the best remaining use of the time.','The opportunity cost is 450,000 UZS. The magazine earns 150,000 UZS more than the next best order.'],
'Only one other job was possible. Adding the poster and flyer returns would overstate what the team sacrificed.',[
  mc('A student attends a free business workshop instead of taking a paid shift. What is the clearest opportunity cost?','The wages forgone|The workshop fee|The student’s savings|The trainer’s salary','The shift was the next best use of that time. A zero fee still leaves a cost in forgone wages.'),
  num('A factory chooses one contract. Its two alternatives would earn 8 million and 5 million UZS in net returns. What is the opportunity cost in millions of UZS?',8,'million UZS','The higher of 8 and 5 is 8.','Only the best forgone contract counts.'),
  mc('What makes scarcity a problem even in a wealthy economy?','Wants exceed available resources|All goods are free|Every market has excess demand|All wages are low','Scarcity concerns limited resources relative to wants. It applies at different income levels.'),
  num('Using all its resources, a workshop can make 80 chairs or 20 desks. The trade-off is constant. How many chairs does one desk cost?',4,'chairs','80 ÷ 20 = 4 chairs per desk.','One more desk uses resources that could have made four chairs.'),
  mc('Which change could shift an economy’s production possibility frontier outwards?','Better production technology|Moving along the frontier|A rise in one product’s price alone|More idle machines','Better technology can raise the maximum output possible with existing resources.')
],'Opportunity cost');
lesson('demand','Demand and supply','Distinguish movements along a curve from shifts of the curve.',
'Demand describes the quantities buyers are willing and able to purchase at different prices. Supply describes the quantities sellers are willing and able to offer. Hold other influences constant when drawing either curve.',
'An own-price change causes movement along a curve. A change in another determinant can shift the entire curve.',
'A Namangan clothing producer buys cheaper fabric. The retail price of shirts has not yet changed.',
['Cheaper fabric reduces the cost of making each shirt.','At the same selling price, more shirts are profitable to produce. Supply shifts right.','With demand unchanged, the market price tends to fall and the quantity traded rises.'],
'Customers buy more as the price falls. That response is a movement along the existing demand curve.',[
  mc('A phone’s own price falls. Other factors stay constant. What happens on its demand diagram?','Movement down the demand curve|Demand shifts right|Supply shifts right|Demand shifts left','A lower price increases quantity demanded along the same curve.'),
  mc('The price of coffee rises. Tea and coffee are substitutes. What happens to demand for tea?','It shifts right|It shifts left|It stays fixed by definition|It becomes horizontal','Some customers switch to tea at each tea price.'),
  mc('A rise in electricity costs makes aluminium production more expensive. What shifts first?','Supply shifts left|Supply shifts right|Demand shifts left|Demand shifts right','At a given selling price, less output is profitable to supply.'),
  mc('Household income rises. Demand for an inferior good will typically do what?','Shift left|Shift right|Move down its existing curve|Stay unchanged','Customers buy less of an inferior good at the same price when their income rises.'),
  mc('A fall in printer prices leads to higher printer sales. What happens to demand for compatible ink?','Demand shifts right|Demand shifts left|Ink supply shifts left|Only quantity supplied changes','Printers and ink are complements. More printers in use increase demand for cartridges.')
]);
lesson('equilibrium','Market equilibrium','Find the market price and measure shortages or surpluses.',
'At equilibrium, the quantity buyers want equals the quantity sellers offer. A shortage creates upward pressure on price. A surplus creates downward pressure when prices can adjust.',
'At equilibrium, quantity demanded equals quantity supplied.',
'Suppose monthly demand is 100 − 2P and supply is 10 + P. Price P is measured in thousands of UZS.',
['Set the two quantities equal. 100 − 2P = 10 + P.','Collect terms. 90 = 3P, so P = 30, or 30,000 UZS.','Substitute 30 into either equation. Both give 40 units.'],
'At 20,000 UZS, buyers want 60 units and sellers offer 30. A shortage of 30 units puts upward pressure on price.',[
  num('Buyers want 750 units while firms offer 580. How large is the shortage?',170,'units','750 − 580 = 170 units.','Demand exceeds supply at this price.'),
  num('Demand is 90 − P and supply is 30 + 2P. Find the equilibrium price P.',20,'UZS','90 − P = 30 + 2P, so 60 = 3P. P = 20.','Both quantities equal 70 at that price.'),
  mc('A binding maximum price is set below equilibrium. What is the likely outcome?','A shortage|A surplus|A higher legal price|A supply shift to the right','At the lower legal price buyers want more than sellers offer.'),
  num('Supply is 120 units and demand is 95 at the current price. Calculate the surplus.',25,'units','120 − 95 = 25.','These are the units offered beyond what buyers want at this price.'),
  mc('Demand rises with unchanged upward-sloping supply. How does equilibrium change?','Price and quantity both rise|Price falls and quantity rises|Price rises and quantity falls|Both fall','A rightward demand shift moves the equilibrium up the supply curve.')
],'Equilibrium');
lesson('externalities','Externalities and market failure','Account for costs and benefits that affect third parties.',
'An externality is a cost or benefit of a transaction borne by someone outside it. When prices ignore these effects, the market may produce more or less than the socially efficient quantity.',
'Marginal social cost = marginal private cost + marginal external cost',
'A factory spends 40,000 UZS on one extra unit of output. Noise from that unit imposes an estimated 6,000 UZS of harm on neighbours.',
['Identify the direct cost to the factory, 40,000 UZS.','Add the cost borne by neighbours, 6,000 UZS.','The marginal social cost is 46,000 UZS.'],
'If the extra unit creates a total benefit of 43,000 UZS, its social cost exceeds that benefit by 3,000 UZS. A charge tied to the external cost can change the producer’s decision.',[
  mc('Which is a negative production externality?','Smoke affecting nearby residents|Wages paid to staff|A firm’s rent|A customer’s purchase price','Residents bear harm outside the transaction. The other items are direct payments.'),
  num('The private cost of an extra delivery is 15,000 UZS. Congestion adds 2,500 UZS of external cost. Find marginal social cost.',17500,'UZS','15,000 + 2,500 = 17,500 UZS.','Both the delivery cost and the delay to other travellers count.'),
  mc('Which example creates a positive externality?','A beekeeper’s bees pollinate nearby crops|A firm pays a supplier|A shop receives rent|A driver pays for fuel','Nearby growers benefit without paying for the pollination.'),
  mc('A market ignores pollution costs. All else equal, how does output compare with the socially efficient level?','It is too high|It is too low|It is always zero|It is exactly efficient','Firms face a lower cost than society bears, so extra units can be privately attractive despite their social cost.'),
  num('An extra unit has a social cost of 75 UZS and a private cost of 60 UZS. Find the external cost.',15,'UZS','75 − 60 = 15 UZS.','This is the unpriced cost borne by others.')
],'Externalities');
lesson('gdp','GDP and economic growth','Separate growth in output from rising prices.',
'Gross domestic product (GDP) measures the value of final goods and services produced within an economy in a period. Real GDP removes the effect of price changes. Real GDP per person also accounts for population.',
'Real GDP growth = (new real GDP − old real GDP) ÷ old real GDP × 100',
'Real GDP rises from 800 billion to 840 billion UZS. Population grows by 2%.',
['Real output rises by 840 − 800 = 40 billion UZS.','The growth rate is 40 ÷ 800 × 100 = 5%.','Real output per person rises by (1.05 ÷ 1.02 − 1) × 100, about 2.94%.'],
'Higher average output can support higher living standards. GDP per person alone says little about income distribution or environmental quality.',[
  num('Real GDP rises from 400 billion to 428 billion UZS. Find the growth rate.',7,'%','(428 − 400) ÷ 400 × 100 = 7%.','Use the original real GDP as the base.'),
  mc('The same goods are produced as last year but prices double. Which measure stays constant?','Real GDP|Nominal GDP|The price level|The value at current prices','Real GDP values output at comparable prices, so unchanged output leaves it constant.'),
  mc('Which transaction directly contributes to current domestic production?','A locally made new bicycle|A private resale of a used bicycle|A cash gift|Buying existing shares','A newly made bicycle adds current output. A transfer or resale by itself adds no new production.'),
  num('Real GDP is 600 billion UZS and the population is 3 million. Find real GDP per person in UZS.',200000,'UZS','600,000,000,000 ÷ 3,000,000 = 200,000.','Divide total real output by population.'),
  mc('Real GDP grows by 2% and population by 4%. What happens to real GDP per person?','It falls|It doubles|It rises|It stays constant','Output is divided among a population growing faster than total output.')
],'GDP growth');
lesson('inflation','Inflation and purchasing power','Calculate inflation from a price index and interpret real income.',
'Inflation is a sustained rise in the general price level. A consumer price index (CPI) tracks the cost of a representative basket over time. A single item can rise in price while the overall index falls.',
'Inflation rate = (new CPI − old CPI) ÷ old CPI × 100',
'The CPI increases from 120 to 126 over a year. A worker’s pay rises by 3%.',
['The index increases by 6 points.','6 ÷ 120 × 100 = 5% inflation.','Real pay changes by (1.03 ÷ 1.05 − 1) × 100, approximately −1.9%.'],
'The worker earns more money but can afford less of the same basket. Pay needs to keep pace with prices to preserve purchasing power.',[
  num('The CPI rises from 150 to 162. Calculate inflation.',8,'%','12 ÷ 150 × 100 = 8%.','The 12-point increase is measured against an index of 150.'),
  mc('Inflation falls from 9% to 4%. What is happening to the general price level?','It rises more slowly|It falls by 5%|It stays constant|It doubles','Positive inflation still means rising prices. Slowing inflation is called disinflation.'),
  num('A basket costs 200,000 UZS. Its price rises by 6%. How much does it cost now?',212000,'UZS','200,000 × 1.06 = 212,000 UZS.','The new total includes the original cost plus 6%.'),
  mc('A salary rises by 4% while consumer prices rise by 7%. What happens to real pay?','It falls|It rises by 4%|It stays constant|It rises by 7%','The same basket becomes more expensive faster than the salary rises.'),
  num('CPI falls from 125 to 120. Find the signed inflation rate.',-4,'%','(120 − 125) ÷ 125 × 100 = −4%.','Negative inflation indicates a fall in the price level.')
],'Inflation');
lesson('unemployment','Unemployment','Calculate the unemployment rate and distinguish its causes.',
'The labour force includes employed people and people without work who are available and actively seeking it. Causes of unemployment include time spent changing jobs, a mismatch of skills and weak demand across the economy.',
'Unemployment rate = unemployed people ÷ labour force × 100',
'A town has 18,000 employed residents, 2,000 people looking for work who can start, and 5,000 people outside the labour force.',
['Add those employed and unemployed. The labour force is 20,000.','Divide 2,000 by 20,000 to get 0.1.','Multiply by 100 for an unemployment rate of 10%.'],
'Using all residents as the denominator would understate the unemployment rate. Changes in who looks for work can affect the rate even if employment stays fixed.',[
  num('There are 9,500 employed workers and 500 unemployed workers. Find the unemployment rate.',5,'%','500 ÷ (9,500 + 500) × 100 = 5%.','The denominator includes both groups.'),
  mc('An employee leaves a job and spends three weeks looking for a better one. Which type fits best?','Frictional|Structural|Cyclical|Seasonal','Frictional unemployment occurs during a search between jobs.'),
  mc('A factory automates production. Displaced staff lack the skills needed for new vacancies. Which type is this?','Structural|Frictional|Seasonal|Cyclical','A lasting mismatch between worker skills and job requirements is structural.'),
  mc('A recession causes widespread layoffs because firms receive fewer orders. What type is this?','Cyclical|Structural|Frictional|Seasonal','The cause is a downturn in aggregate demand across the economy.'),
  num('A labour force of 40,000 has an unemployment rate of 6%. How many people are unemployed?',2400,'people','40,000 × 0.06 = 2,400.','Six in every hundred labour force participants are unemployed.')
]);
lesson('policy','Fiscal and monetary policy','Trace the effect of taxes, public spending and interest rates.',
'Fiscal policy uses government spending and taxation. Monetary policy uses tools such as central bank interest rates. Both can affect total spending, known as aggregate demand.',
'Expansionary policy aims to raise aggregate demand. Contractionary policy aims to reduce it.',
'Orders are falling and factories have spare capacity. The government commissions new rail infrastructure.',
['Government spending directly raises demand for construction services.','Contractors may hire workers and buy materials. Workers may spend part of their additional income.','With spare capacity, output may increase. Saving and spending on imports limit the domestic effect.'],
'This is expansionary fiscal policy. If firms were already operating at full capacity, the same spending might create more inflation and less extra output.',[
  mc('Which measure is expansionary fiscal policy?','An increase in government purchases|A rise in income tax|A central bank rate increase|A cut in public investment','Higher public purchases directly add to aggregate demand.'),
  mc('A central bank raises its policy rate. What is the most likely first effect if banks pass it on?','New borrowing costs rise|Income tax rises|Government spending rises automatically|Imports become illegal','Higher lending rates make new loans more expensive and can reduce spending.'),
  mc('Which measure is monetary policy?','The central bank cuts interest rates|The government cuts income tax|A ministry builds schools|A firm lowers prices','Central banks can influence borrowing and saving through interest rates.'),
  mc('Why might expansionary policy mainly raise prices near full capacity?','Firms have little room to expand output|Consumers stop spending|All inputs become free|Productivity automatically doubles','When output cannot rise much, extra demand puts more pressure on prices.'),
  num('Government spending is 95 billion UZS and tax receipts are 82 billion. With no other budget items, find the size of the deficit in billions.',13,'billion UZS','95 − 82 = 13 billion UZS.','Spending exceeds revenue by that amount.')
],'Economic policy');
lesson('advantage','Comparative advantage','Use opportunity costs to see why two economies can gain from trade.',
'An economy has an absolute advantage if it can produce more with the same resources. Comparative advantage belongs to the producer with the lower opportunity cost, even if another producer is more productive in both goods.',
'Opportunity cost per unit of X = units of Y forgone ÷ extra units of X',
'With the same resources, region A can produce 12 tonnes of wheat or 6 tonnes of cotton. Region B can produce 8 tonnes of wheat or 2 tonnes of cotton. Assume constant trade-offs.',
['A gives up 12 ÷ 6 = 2 tonnes of wheat for one tonne of cotton.','B gives up 8 ÷ 2 = 4 tonnes of wheat for one tonne of cotton.','A has comparative advantage in cotton. B has comparative advantage in wheat.'],
'At three tonnes of wheat per tonne of cotton, A receives more wheat than its domestic trade-off. B pays less wheat than it would sacrifice producing cotton itself.',[
  num('Using the same resources a country can make 60 bicycles or 15 scooters. With constant trade-offs, how many bicycles does one scooter cost?',4,'bicycles','60 ÷ 15 = 4.','Measure the forgone bicycles per scooter.'),
  mc('A gives up 3 units of rice per shirt. B gives up 5. Which region has comparative advantage in shirts?','A|B|Both equally|Neither region','A sacrifices fewer units of rice for each shirt.'),
  mc('A firm makes more units per hour using identical resources. What does this fact alone establish?','Absolute advantage|Comparative advantage in every good|A trade surplus|A lower opportunity cost','Comparative advantage requires information about the alternative output forgone.'),
  mc('One tonne of cotton costs A 2 tonnes of wheat and B 4. Which trade price gives both a strict gain?','3 tonnes of wheat|1 tonne of wheat|2 tonnes of wheat|5 tonnes of wheat','A gains above 2 and B gains below 4. Three lies strictly between both costs.'),
  num('One unit of X costs 5 units of Y. With a constant trade-off, how many units of X does one unit of Y cost?',0.2,'units','1 ÷ 5 = 0.2.','Reverse the ratio when reversing the goods.')
],'Comparative advantage');
lesson('balance','Exports, imports and trade balance','Interpret a trade deficit and a trade surplus.',
'Exports are goods and services sold abroad. Imports are goods and services bought from abroad. Here the balance covers both goods and services over the same period.',
'Trade balance = value of exports − value of imports',
'An economy exports 72 billion UZS in goods and 18 billion in services. It imports 95 billion in goods and services combined.',
['Total exports are 72 + 18 = 90 billion UZS.','The trade balance is 90 − 95 = −5 billion UZS.','A negative balance means a trade deficit of 5 billion UZS.'],
'A deficit can reflect strong demand for imported equipment as well as weak exports. The figures alone cannot establish whether living standards are improving.',[
  num('Exports are 85 billion UZS and imports are 92 billion UZS. Find the signed trade balance in billions.',-7,'billion UZS','85 − 92 = −7 billion UZS.','Imports exceed exports, so the sign is negative.'),
  mc('An overseas visitor pays for a hotel stay in Namangan. How is this recorded by the domestic economy?','A service export|A goods import|A goods export|A service import','A domestic business sells accommodation to a non-resident.'),
  num('Exports rise by 9 billion UZS and imports rise by 4 billion. What is the change in trade balance in billions?',5,'billion UZS','9 − 4 = 5 billion UZS.','The balance improves by 5 billion, regardless of where it started.'),
  mc('Which event directly increases imports?','A local factory buys a machine abroad|A local farm sells fruit abroad|A shop buys local bread|A foreign visitor pays a local guide','A machine supplied by a foreign producer is an imported good.'),
  num('Total exports are 110 billion UZS and the trade surplus is 15 billion. Find imports in billions.',95,'billion UZS','110 − 15 = 95 billion UZS.','Rearrange the trade balance formula to find imports.')
],'Trade balance');
lesson('currency','Exchange rates','Convert currencies and analyse the impact on importers and exporters.',
'An exchange rate is the price of one currency in another. If more so‘m are needed to buy one US dollar, the so‘m has depreciated against the dollar. The rates here are hypothetical.',
'Cost in UZS = price in USD × UZS per USD',
'An importer pays 100 USD for a component. The exchange rate moves from 12,000 to 12,600 UZS per USD.',
['The initial cost is 100 × 12,000 = 1,200,000 UZS.','The new cost is 100 × 12,600 = 1,260,000 UZS.','The cost rises by 60,000 UZS, or 5%.'],
'If the importer keeps its selling price unchanged, the higher cost reduces profit per unit. Exporters receiving dollars may earn more so‘m per sale.',[
  num('At 12,500 UZS per USD, how many UZS does an 80 USD order cost?',1000000,'UZS','80 × 12,500 = 1,000,000 UZS.','Multiply by the number of so‘m per dollar.'),
  mc('The rate moves from 12,000 to 13,000 UZS per USD. What happened to the so‘m?','It depreciated against the dollar|It appreciated against the dollar|It stayed fixed|It gained purchasing power in dollars','It takes more so‘m to buy one dollar.'),
  num('A buyer has 600,000 UZS at 12,000 UZS per USD. How many dollars can they buy, ignoring fees?',50,'USD','600,000 ÷ 12,000 = 50 USD.','Divide when converting back to dollars.'),
  mc('An exporter receives a fixed amount in dollars. What happens to the so‘m value if the so‘m depreciates?','It rises|It falls|It stays unchanged|It becomes zero','Each dollar now converts to more so‘m.'),
  num('A machine costs 200 USD. The rate rises from 12,000 to 12,500 UZS per USD. Calculate the increase in UZS cost.',100000,'UZS','200 × (12,500 − 12,000) = 100,000 UZS.','Use the change in exchange rate for a fixed dollar price.')
]);
lesson('protection','Tariffs and quotas','Evaluate trade barriers from the perspectives of buyers, firms and government.',
'A tariff is a tax on imports. A quota limits the quantity imported. Both can reduce competition for domestic producers and raise prices for domestic buyers.',
'Tariff revenue = tariff per unit × quantity imported after the tariff',
'A government adds a 10,000 UZS tariff to an imported product costing 100,000 UZS. Imports fall from 1,000 units to 700.',
['With full pass-through, buyers pay 110,000 UZS per unit.','Only 700 units are imported and taxed.','The government collects 700 × 10,000 = 7 million UZS.'],
'Domestic competitors may gain sales. Buyers face a higher price, and firms using the import as an input may see costs rise.',[
  mc('Which policy directly caps the number of units imported?','An import quota|A tariff|A production subsidy|A cut in income tax','A quota sets a limit on quantity.'),
  num('A tariff of 3,000 UZS applies to 400 imported units. Calculate tariff revenue.',1200000,'UZS','3,000 × 400 = 1,200,000 UZS.','Multiply by units actually imported.'),
  num('The import price is 80,000 UZS and the tariff is 15% of that price. Find the tax per unit.',12000,'UZS','80,000 × 0.15 = 12,000 UZS.','The tax is the addition to the pre-tariff price.'),
  mc('Who is most likely to benefit from a tariff on competing imported shoes?','Domestic shoe producers|Buyers of those imports|Foreign shoe exporters|Retailers specialising only in imported shoes','Domestic shoes become relatively more competitive when imported shoes rise in price.'),
  mc('What is a possible cost of long-term protection for domestic industry?','Weaker incentives to improve efficiency|Guaranteed lower prices|Unlimited access to imports|An automatic rise in productivity','Less competitive pressure can reduce the reward for cutting costs and improving quality.')
]);
lesson('research','Market research','Choose evidence for a decision and spot bias in a sample.',
'Primary research collects new information for a specific purpose. Secondary research uses existing sources. Quantitative evidence measures how much or how many. Qualitative evidence explores why people make a choice.',
'Match the sample to the target market and the research method to the decision.',
'A Namangan retailer wants to know why students visit its website but leave without buying. Its sales report records 400 visits and 20 orders.',
['Use the existing report to measure conversion. 20 ÷ 400 × 100 = 5%.','Ask a sample of visitors who left without ordering what stopped them. Include visitors on different days and devices.','Use their answers to choose a change, then compare conversion with and without that change.'],
'A report identifies the size of the problem. Interviews can suggest causes, while a controlled comparison helps test whether a proposed solution works.',[
  mc('A firm interviews potential customers about a new app. What type of research is this?','Primary research|Secondary research|Desk research only|A published market report','The firm collects new information for its own question.'),
  mc('Which is secondary research for a new clothing business?','Using published industry statistics|Running a focus group|Observing visitors in its store|Sending out a new questionnaire','The statistics were collected previously and are being reused.'),
  mc('Which question is most likely to produce qualitative data?','Why did you choose this brand?|How many units did you buy?|What was the total price?|How many shops did you visit?','An open explanation reveals motives that a numerical count cannot capture.'),
  mc('A retailer surveys only loyalty-card holders to understand why people never buy. What is the main weakness?','The sample excludes many non-buyers|The survey is necessarily too long|The data must be secondary|Every answer will be numerical','Existing customers are unlikely to represent people who never purchase.'),
  num('A site receives 600 visits and 36 orders. Calculate orders as a percentage of visits.',6,'%','36 ÷ 600 × 100 = 6%.','Use all visits as the denominator.','Divide the number of orders by visits, then multiply by 100.')
]);
lesson('segments','Segmentation and targeting','Select customers with shared needs and measure market share.',
'Segmentation divides a market into groups based on characteristics such as age, location, lifestyle or buying behaviour. Targeting is the decision to serve one or more of those groups. Positioning shapes how customers see the offer relative to competitors.',
'Market share by volume = firm’s units sold ÷ total market units sold × 100',
'A headphones business identifies students who commute daily. It sells 800 pairs in a local market of 5,000 pairs over the same period.',
['Daily travel is a behavioural characteristic. A student budget also affects what buyers can pay.','The firm could target commuters with long battery life, compact cases and a mid-range price.','Its share of the local market is 800 ÷ 5,000 × 100 = 16%.'],
'The 16% figure describes the whole local market. To calculate share among student commuters, both sales figures would need to cover that group alone.',[
  mc('A brand creates separate offers for urban and rural areas. What is the main segmentation basis?','Geographic|Demographic|Behavioural|Psychographic','The groups are defined by location.'),
  mc('A streaming service groups customers by frequency of use. Which basis does it use?','Behavioural|Geographic|Age|Household size','Frequency describes what customers do.'),
  num('A firm sells 450 units in a market of 3,000 units. Find its market share by volume.',15,'%','450 ÷ 3,000 × 100 = 15%.','Use the same market and period for both figures.'),
  mc('Which action is targeting?','Choosing to serve university students|Listing all possible customer groups|Calculating total industry revenue|Recording a sale','Targeting means selecting a segment to serve.'),
  mc('A firm wants buyers to see its brand as a durable alternative to low-cost imports. Which decision is this?','Positioning|Inventory control|Recruitment|Primary research','Positioning concerns the place a product occupies in customers’ minds relative to rivals.')
],'Segmentation');
lesson('mix4','The marketing mix','Connect product, price, place and promotion to a target market.',
'Product covers features, design and service. Price covers how much customers pay. Place covers distribution and availability. Promotion covers how a business communicates the offer.',
'The four Ps are product, price, place and promotion. Each decision should support the same target customer.',
'A student team plans to sell a school magazine to fund a charity project.',
['Product and price. Choose useful revision pages and puzzles, then test a price students can afford.','Place. Offer copies at the school entrance and take pre-orders through class groups.','Promotion. Share a sample puzzle and explain how the proceeds will be used.'],
'The decisions interact. A glossy cover may make the magazine easier to promote but could raise the price above the target audience’s budget.',[
  mc('A laptop maker adds a longer warranty. Which P changes most directly?','Product|Price|Place|Promotion','A warranty is part of the service attached to the product.'),
  mc('A retailer opens collection points near universities. Which P is this?','Place|Product|Price|Promotion','Collection points change where and how customers receive the product.'),
  mc('A company buys advertising space in a magazine. Which P is involved?','Promotion|Place|Price|Product','Advertising communicates the offer to potential customers.'),
  mc('A new subscription service sets a low introductory price to build market share quickly. Which strategy does this illustrate?','Penetration pricing|Price skimming|Cost-plus pricing by definition|Premium pricing','Penetration pricing aims to attract customers quickly with a low initial price.'),
  mc('A new device launches at a high price for early adopters, then becomes cheaper. Which strategy is this?','Price skimming|Penetration pricing|A distribution change|Mass marketing','Skimming starts high to reach customers willing to pay more before targeting price-sensitive buyers.')
],'Marketing mix');
lesson('cycle','Product life cycle','Use changes in sales and competition to choose a product strategy.',
'The product life cycle describes a common pattern in sales over time. Introduction is followed by growth, maturity and sometimes decline. Real products can skip stages or return to growth.',
'Use the trend in sales over several periods alongside evidence about competitors and customers.',
'A phone accessory sells 200, 850, 1,700, 1,750 and 1,720 units in successive quarters. Several competitors now sell similar products.',
['The first three quarters show rapid growth.','The final two quarters show a plateau near 1,700 units. Competition has increased.','Maturity is plausible. Test an extension strategy such as a version compatible with a new device.'],
'A small drop in one quarter is weak evidence of long-term decline. Compare seasonal demand and market trends before withdrawing the product.',[
  mc('Sales are low as awareness builds and launch costs are high. Which stage fits best?','Introduction|Growth|Maturity|Decline','A new product often requires substantial promotion before it reaches enough customers to cover costs.'),
  mc('Sales climb rapidly as new customers adopt the product and rivals enter. Which stage fits?','Growth|Introduction|Maturity|Decline','Rapid adoption and entry by competitors often signal growth.'),
  mc('High sales have levelled off for several years in a saturated market. Which stage fits?','Maturity|Introduction|Growth|Development','Mature products often face slow growth and strong competition for existing customers.'),
  mc('Which action could extend the life of a mature product?','Adapt it for a new customer segment|Stop all distribution|Withdraw the product immediately|Refuse to update obsolete features','Adapting the offer can create a new source of demand.'),
  mc('A format loses users for several years as buyers switch to a replacement technology. What is the likely stage?','Decline|Development|Introduction|Growth','Sustained substitution away from the format points to declining demand.')
],'Product life cycle');
lesson('ownership','Entrepreneurship and ownership','Compare control, risk and finance across business structures.',
'Entrepreneurs organise resources and accept risk to create value. A sole trader owns a business individually. Partners share ownership. In a limited company, ownership is divided into shares and shareholders generally have limited liability.',
'Compare the founders’ need for control, the capital required and how much personal risk they can bear.',
'Two designers need expensive machinery. An investor offers funds in return for 25% of a new company. The founders would own the rest equally.',
['The investor receives 25%, leaving 75% for the two founders.','Each founder holds 75% ÷ 2 = 37.5%.','The company gains capital without scheduled loan repayments. The founders share ownership and future returns.'],
'A structure that attracts equity can make expansion possible. The founders should consider voting rights and how they will settle disagreements. This example assumes equal votes per share.',[
  mc('Who typically owns a sole-trader business?','One individual|A group of shareholders|The government by definition|Its customers collectively','A sole trader has one owner, although the business may employ staff.'),
  mc('What does limited liability generally mean for a shareholder?','Loss is normally limited to the amount invested or owed on shares|The business cannot fail|All shareholders receive fixed interest|The firm never pays debts','The company has separate obligations. Limited liability does not prevent shareholders losing their investment.'),
  num('An investor buys 30% of a company. Two founders split the remaining shares equally. What percentage does each founder own?',35,'%','(100 − 30) ÷ 2 = 35%.','The founders split the remaining 70%.'),
  mc('Which is a potential benefit of a partnership over working alone?','Combining different skills and capital|Removing all business risk|Guaranteeing equal sales|Eliminating disagreements','Partners may contribute complementary resources and expertise.'),
  mc('An entrepreneur tests a small batch before opening a second factory. What is the main benefit?','Learning about demand before committing more capital|Removing all competition|Guaranteeing future cash flow|Avoiding every fixed cost','Testing limits the initial commitment and can reveal errors in demand forecasts.')
],'Ownership');
lesson('stakeholders','Stakeholders and objectives','Evaluate a decision from several groups’ perspectives.',
'Stakeholders are people or groups that influence or are affected by a business. Employees, owners, customers, suppliers and local residents may prioritise different outcomes. A measurable objective gives a deadline and a target.',
'Identify the group, explain how the decision affects it and weigh any conflict with other objectives.',
'A delivery company wants to cut average delivery time from 48 hours to 36 hours within six months by expanding night shifts.',
['Customers may value quicker delivery. Employees may face difficult hours and residents may experience more noise.','The reduction is 12 ÷ 48 × 100 = 25%.','Compare a trial with extra shift pay and quieter routes against the cost of a full rollout.'],
'Measure delivery time alongside staff turnover, complaints and operating cost. A faster service can still be an expensive failure if other outcomes worsen.',[
  mc('Which group is an internal stakeholder?','Employees|Local residents|Independent suppliers|External customers','Employees work within the organisation.'),
  mc('Which objective gives both a measurable target and a deadline?','Cut defects to 2% within six months|Improve quality|Grow as soon as possible|Become more popular','A numerical target and a time period make progress easier to assess.'),
  mc('A retailer delays paying its suppliers. Which conflict is most direct?','Retailer cash flow versus supplier cash flow|Staff holidays versus customer loyalty|Brand design versus packaging size|Market share versus market growth','Keeping cash longer helps the retailer in the short term while suppliers wait for payment.'),
  num('Delivery time falls from 40 to 30 hours. What is the percentage reduction, expressed as a positive number?',25,'%','(40 − 30) ÷ 40 × 100 = 25%.','The reduction is one quarter of the original time.'),
  mc('What is the most direct way to assess a decision’s impact on local residents?','Track local complaints and survey residents|Count shares issued|Measure the price of unrelated imports|Read only the profit figure','Residents can report changes such as noise or congestion that financial data may miss.')
],'Stakeholders');
lesson('motivation','Employee motivation','Compare financial incentives with job design and recognition.',
'Motivation influences how much effort employees choose to put into work. Pay, bonuses and commission are financial incentives. Recognition, responsibility and opportunities to develop skills can also motivate.',
'Match the incentive to the behaviour you want and check for unintended consequences.',
'A sales team earns a commission for every contract. New contracts rise, but cancellations also increase.',
['The current incentive rewards the number of contracts signed.','It may encourage staff to sell unsuitable plans to customers who later cancel.','Compare a bonus based partly on retained customers with training and recognition for strong service.'],
'The best incentive depends on the job. A quality measure helps prevent short-term sales from hiding a decline in customer satisfaction.',[
  mc('A salesperson receives 4% of the value of sales. What is this payment?','Commission|Job rotation|A fixed salary|Job enrichment','Commission varies with the value or volume of sales.'),
  num('An employee earns 3% commission on sales of 8,000,000 UZS. Calculate the commission.',240000,'UZS','8,000,000 × 0.03 = 240,000 UZS.','Multiply sales by the commission rate.'),
  mc('A technician gains authority to plan repairs and approve the finished work. Which method is this?','Job enrichment|Piece-rate pay|Commission|Job rotation','Job enrichment adds responsibility and greater control over work.'),
  mc('Workers move between packing, inspection and dispatch each week. Which method is this?','Job rotation|Performance bonus|Commission|Profit sharing','Rotation moves staff among different tasks.'),
  mc('Which measure should accompany a piece-rate system to identify rushed work?','Defect rate|Number of job applications|Total advertising reach|Office rent','Paying per unit can encourage speed at the expense of quality. Defects reveal that trade-off.')
],'Motivation');
lesson('recruitment','Recruitment and training','Choose between internal hiring, external hiring and staff development.',
'Recruitment attracts candidates. Selection assesses who best fits a role. Internal recruitment draws on existing staff, while external recruitment reaches new applicants. Training builds the skills needed to perform the job.',
'Start with the duties in the job description and the skills in the person specification.',
'A retailer needs a branch manager. Two supervisors know the store well, but neither has managed a budget.',
['Decide whether budgeting is needed immediately or can be learned with support.','Compare an internal promotion plus training with the cost and time of an external search.','Give shortlisted candidates the same short budgeting task and score it against clear criteria.'],
'An internal appointment may support motivation and reduce induction time. An external hire could bring experience that the business currently lacks.',[
  mc('What belongs in a job description?','The duties of the role|The applicant’s private interests|The firm’s total market value|Last month’s exchange rate','The job description states what the employee will do.'),
  mc('Which document lists the qualifications and experience a candidate needs?','Person specification|Sales forecast|Cash flow statement|Purchase order','The person specification sets out the requirements for the person doing the job.'),
  mc('Which is a possible advantage of external recruitment?','A wider pool of candidates|Guaranteed lower cost|No need for selection|No induction time','An external search can reach people with experience beyond the existing workforce.'),
  mc('A new employee learns by shadowing an experienced colleague during a shift. What training method is this?','On-the-job training|Off-the-job training|External recruitment|An aptitude test','The employee learns while observing real work in the workplace.'),
  mc('Which method best tests the spreadsheet skills of shortlisted candidates?','The same realistic spreadsheet task for everyone|An unstructured conversation about hobbies|Selecting the first applicant|An unrelated personality quiz','A standardised task measures skills directly and makes comparisons more consistent.')
],'Recruitment');
lesson('productivity','Labour productivity','Measure output per worker or per hour and compare production methods.',
'Productivity measures output relative to inputs. A firm can produce more simply by using more hours. Productivity improves when output rises faster than the input used.',
'Output per labour hour = total output ÷ total labour hours',
'A workshop produces 600 bags with 10 workers each working 6 hours. After training, the same team makes 720 bags in the same time.',
['Total labour input is 10 × 6 = 60 hours.','Initial productivity is 600 ÷ 60 = 10 bags per hour. New productivity is 720 ÷ 60 = 12.','Productivity improves by (12 − 10) ÷ 10 × 100 = 20%.'],
'Check quality as well as volume. If more items fail inspection, output per hour can rise without increasing saleable output.',[
  num('A team produces 900 items in 75 labour hours. Calculate output per labour hour.',12,'items/hour','900 ÷ 75 = 12.','Use total labour hours as the input.'),
  num('Eight workers each work five hours and produce 640 units. Find output per labour hour.',16,'units/hour','640 ÷ (8 × 5) = 16.','The team contributes 40 labour hours.'),
  num('Output per worker rises from 40 to 50 units. Calculate the percentage increase.',25,'%','(50 − 40) ÷ 40 × 100 = 25%.','Measure the increase against the original productivity level.'),
  mc('Output and total labour hours both double. What happens to output per hour?','It stays constant|It doubles|It halves|It triples','Doubling both parts of the ratio leaves it unchanged.'),
  mc('Which measure checks whether a faster production line sacrifices quality?','Percentage of output rejected|Total labour hours alone|Market exchange rate|Staff headcount alone','Rejections identify unusable output that a simple unit count may include.')
],'Productivity');
lesson('capacity','Capacity utilisation','Compare actual output with the maximum possible in a period.',
'Capacity means the maximum sustainable output with available resources over a period. Spare capacity can accommodate new orders. Very high utilisation may leave little time for maintenance.',
'Capacity utilisation = actual output ÷ maximum output × 100',
'A manufacturer can produce 8,000 items per month and currently makes 6,000. A buyer asks for an extra 1,200 items per month.',
['Current utilisation is 6,000 ÷ 8,000 × 100 = 75%.','Spare capacity is 8,000 − 6,000 = 2,000 items.','With the new order, utilisation would be 7,200 ÷ 8,000 × 100 = 90%.'],
'The order fits within stated capacity, leaving room for 800 more items. The firm still needs materials, labour and enough time for maintenance.',[
  num('A plant produces 3,600 units out of a monthly capacity of 4,500. Find capacity utilisation.',80,'%','3,600 ÷ 4,500 × 100 = 80%.','One fifth of the capacity is unused.'),
  num('A factory can make 2,500 units and currently produces 2,100. Find spare capacity in units.',400,'units','2,500 − 2,100 = 400.','Subtract actual output from maximum output.'),
  num('A firm makes 720 units at 90% utilisation. What is its maximum output?',800,'units','720 ÷ 0.9 = 800.','Divide actual output by the utilisation rate as a decimal.'),
  mc('Which risk is associated with working at full capacity for long periods?','Little time for maintenance|Guaranteed low demand|Unlimited spare machinery|A zero fixed cost per unit','There may be little flexibility to stop machines for service or unexpected repairs.'),
  mc('Production stays unchanged while installed capacity increases. What happens to utilisation?','It falls|It rises|It stays constant|It always becomes zero','The denominator rises while output stays the same.')
],'Capacity');
lesson('cash','Cash flow forecasting','Track cash receipts, payments and closing balances.',
'Cash flow follows when money enters or leaves a business. A credit sale can increase profit before the customer pays. A loan brings in cash without creating sales revenue.',
'Closing cash balance = opening balance + inflows − outflows',
'A retailer begins with 4 million UZS. It receives 9 million from customers and pays 11 million to suppliers and staff. Another 3 million of credit sales will be collected next month.',
['This month’s net cash flow is 9 − 11 = −2 million UZS.','The closing cash balance is 4 − 2 = 2 million UZS.','The outstanding 3 million enters next month’s forecast when customers are expected to pay.'],
'A positive closing balance can coexist with negative net cash flow. The opening balance matters when deciding if the business can pay its bills.',[
  num('Opening cash is 5 million UZS, receipts are 12 million and payments are 14 million. Find closing cash in millions.',3,'million UZS','5 + 12 − 14 = 3 million UZS.','Use the opening balance once.'),
  num('Cash receipts total 8 million UZS and payments total 11 million. Find net cash flow in millions.',-3,'million UZS','8 − 11 = −3 million UZS.','Net cash flow is the change in cash during the period.'),
  mc('A customer buys in March and pays in April. In which month should the receipt appear in a cash flow forecast?','April|March|Both months|Neither month','Record the receipt when cash is expected to arrive.'),
  mc('Which transaction increases cash without increasing sales revenue?','Receiving a bank loan|Making a cash sale|Paying a supplier|Paying staff wages','Borrowing raises cash and liabilities. It is not a sale.'),
  num('Opening cash is 2 million UZS and payments are 9 million. What minimum inflow in millions avoids a negative closing balance?',7,'million UZS','9 − 2 = 7 million UZS.','An inflow of 7 leaves a closing balance of zero.')
],'Cash flow');
lesson('funding','Sources of finance','Match funding to the size, timing and purpose of a business need.',
'Internal finance includes retained earnings and sales of surplus assets. External finance includes debt, new share capital and supplier credit. Compare timing, repayment risk and the effect on ownership.',
'Short-term funding can cover a temporary cash gap. A long-lived investment usually needs a longer funding period.',
'A manufacturer needs machinery for five years. A customer is also two weeks late paying an invoice.',
['Separate the long-term equipment investment from the short-term cash shortage.','Compare a term loan or lease for the machinery against its expected cash receipts.','A short-term overdraft may cover the late payment, subject to its cost and availability.'],
'Using short-term borrowing for a five-year project risks losing funding before the machinery has generated enough cash. Equity avoids scheduled loan payments but can dilute control.',[
  mc('Which is a source of internal finance?','Retained earnings|A bank loan|A share issue to new investors|Supplier credit','Retained earnings are profits kept within the business.'),
  mc('A supplier allows a firm to pay 30 days after delivery. What is this called?','Trade credit|Share capital|Retained earnings|Leasing','The supplier allows the buyer to use the goods before paying.'),
  mc('Which source can dilute the voting power of existing owners?','Issuing voting shares to new investors|An overdraft|Retained earnings|A bank loan','New shares can reduce the percentage of votes held by existing owners.'),
  mc('A firm needs funds for a two-week gap before customers pay. Which option most closely matches the period?','An arranged overdraft|A ten-year loan|Selling the main factory|A permanent share issue','A short-term facility can be drawn and repaid when the receipts arrive.'),
  num('A firm borrows 20 million UZS at 10% simple annual interest for one year. Find the interest in millions of UZS.',2,'million UZS','20 × 0.10 = 2 million UZS.','The question asks for interest only, excluding the principal.','Multiply the principal by the annual rate as a decimal.')
],'Business funding');
