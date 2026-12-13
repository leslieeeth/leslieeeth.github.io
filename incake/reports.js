// A single illustrative month, independent of the editable examples above.
const statements=[
 {
  title:['资产负债表','Balance sheet'],
  rows:[
   ['货币资金','Cash',37660,usdBook.cash],
   ['应收款项','Receivables',5000,usdBook.advance],
   ['预付账款','Prepayments',1320,usdBook.prepaid],
   ['固定资产','Fixed assets',17000,usdBook.carrying],
   ['投资资产','Investments',61800],
   ['资产合计','Total assets',122780,usdBook.assets],
   ['负债合计','Total liabilities',0]
  ],
  result:['期末净资产','Net worth at month-end',122780,usdBook.assets],
 },
 {
  title:['利润表','Income statement'],
  rows:[
   ['工资收入','Salary',12000],
   ['公允价值变动收益','Fair value gains',1800],
   ['居住费用','Housing',-2200],
   ['餐饮费用','Dining',-1400],
   ['交通费用','Transport',-700],
   ['订阅费用','Subscriptions',-120,-usdBook.monthly],
   ['折旧费用','Depreciation',-1000,-usdBook.charge]
  ],
  result:['本月净利润','Net income',8380,usdBook.netIncome],
 },
 {
  title:['现金流量表','Cash flow statement'],
  rows:[
   ['期初现金及现金等价物','Opening cash and equivalents',36400,usdBook.openingCash],
   ['工资到账','Salary received',12000],
   ['居住、餐饮及交通付款','Housing, dining and transport',-4300],
   ['支付全年订阅费','Annual subscription paid',-1440,-usdBook.price],
   ['替朋友垫付房费','Hotel bill paid for a friend',-5000,-usdBook.advance],
   ['现金净增加额','Net change in cash',1260,usdBook.netCash]
  ],
  result:['期末现金及现金等价物','Closing cash and equivalents',37660,usdBook.cash],
 },
 {
  title:['所有者权益变动表','Changes in equity'],
  rows:[
   ['期初所有者权益','Opening equity',114400,usdBook.opening],
   ['本月净利润','Net income',8380,usdBook.netIncome],
   ['其他综合收益','Other comprehensive income',0],
   ['直接计入权益的变动','Direct changes in equity',0],
   ['本月权益变动合计','Total change in equity',8380,usdBook.netIncome]
  ],
  result:['期末所有者权益','Closing equity',122780,usdBook.assets],
 }
];
let chosenStatement=0;
function renderStatements(){
 const deck=$('#reportTabs'), paper=$('#paper');
 deck.setAttribute('aria-label',tr('财务报表','Financial statements'));
 const restore=deck.contains(document.activeElement);
 deck.innerHTML=statements.map((item,n)=>`<button type="button" id="tab${n}" data-report="${n}" aria-controls="paper" aria-pressed="${n===chosenStatement}"><span>${tr(...item.title)}</span>${icon('ArrowRight')}</button>`).join('');
 const item=statements[chosenStatement], result=item.result;
 paper.setAttribute('aria-label',tr(...item.title));
 const row=([cn,en,value,usd=value])=>`<div class="between"><span>${tr(cn,en)}</span><b>${money(tr(value,usd))}</b></div>`;
 paper.innerHTML=`<div class="paperTop between"><span>${tr('2026 年 11 月','November 2026')}</span><span>${baseCurrency()}</span></div>
  <div class="enter">
   <div class="reportRows">${item.rows.map(row).join('')}</div>
   <div class="sum">${row(result)}</div>
  </div>`;
 if(restore)deck.children[chosenStatement].focus({preventScroll:true});
}
$('#reportTabs').onclick=e=>{
 const button=e.target.closest('button');
 if(button && +button.dataset.report!==chosenStatement){chosenStatement=+button.dataset.report;renderStatements()}
};
document.addEventListener('incake-language',renderStatements);
renderStatements();

