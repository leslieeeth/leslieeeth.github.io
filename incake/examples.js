// These examples are independent of the desktop app. Keep monetary values in minor units.
const state={term:12,period:1,life:1,method:'ddb',paidStep:20,fee:20,step:0};
const assetSchedule=[100000,94444,89198,84242,79562,75142,70967,67025,63301,59784,56463,53326,50364,47566,44923,42427,40070,37844,35742,33756,31881,30110,28437,26857,25365,23956,22725,22725,22725,22725,22725,22725,22725,22725,22725,22723];
const amount=(n,unit=baseCurrency())=>`<span class="number">${money(n)} <small>${unit}</small></span>`;
const stat=(title,n,unit)=>`<div><span class="muted">${title}</span>${amount(n,unit)}</div>`;
const head=(k,title,meta,control='')=>`<div class="between header"><div class="row"><div class="tile">${icon(k)}</div><div><h4>${title}</h4><span class="muted">${meta}</span></div></div>${control}</div>`;
const selector=(label,id,value,options)=>`<select id="${id}" aria-label="${label}">${options.map(([key,name])=>`<option value="${key}" ${key===value?'selected':''}>${name}</option>`).join('')}</select>`;
const slider=(id,label,n,max,step=1)=>`<input class="timeline" id="${id}" aria-label="${label}" type="range" min="${id==='repaid'?0:1}" max="${max}" step="${step}" value="${n}">`;
const position=el=>el.style.setProperty('--fill',((+el.value-el.min)/(el.max-el.min)*100)+'%');
const monthName=n=>tr('第 '+n+' 个月','Month '+n);
function spread(total, periods){
 const cents=Math.round(total/periods);
 return Array.from({length:periods},(_,i)=>i===periods-1?total-cents*(periods-1):cents);
}
function schedule(asset){
 const ddb=tr(assetSchedule,usdBook.depreciation);
 const cost=asset?tr(1800000,usdBook.equipment):tr(144000,usdBook.subscription);
 const panel=$(asset?'#asset':'#prepaid'),pos=asset?'life':'period';
 const title=asset?head('Monitor','Mac Studio',tr('¥18,000 · 使用 3 年','$3,600 · 3 years'),selector(tr('折旧方法','Method'),'method',state.method,[
   ['ddb',tr('双倍余额递减法','Double declining')],['sl',tr('直线法','Straight line')]])):
  head('Repeat2',tr('订阅费','Subscription'),tr('一次支付 ¥1,440','Paid upfront $199.99'),selector(tr('服务期限','Term'),'term',state.term,[3,6,12].map(n=>[n,tr(n+' 个月',n+' months')])));
 panel.innerHTML=title+`<div class="blocks"></div><div class="between dates"><span>${monthName(1)}</span><span></span></div>${slider(pos,tr('月份','Month'),state[pos],asset?36:state.term)}<div class="between output" aria-live="polite"></div>`;
 const input=panel.querySelector('input'),control=panel.querySelector('select');
 function update(){
  const n=asset?36:state.term;
  if(!asset){
   const copy=$('#subscription .story p');
   copy.textContent=tr(copy.dataset.zh,n===12?copy.dataset.en:
    'A $199.99 prepayment covers '+n+' months. Each month reduces the prepaid balance until the full cost has been recognized.');
  }
  const plan=asset?(state.method==='ddb'?ddb:spread(Math.round(cost*.9),36)):spread(cost,n);
  input.max=n;
  const k=state[pos]=Math.min(state[pos],n);input.value=k;
  input.setAttribute('aria-valuetext',monthName(k));position(input);
  const bars=panel.querySelector('.blocks');
  if(bars.children.length!==n){
   bars.innerHTML=plan.map((v,i)=>`<button type="button" tabindex="-1" aria-label="${monthName(i+1)}"><i style="--n:${i}"></i></button>`).join('');
   Array.from(bars.children).forEach((bar,i)=>bar.onclick=()=>{state[pos]=i+1;update()});
  }
  Array.from(bars.children).forEach((bar,i)=>{
   bar.firstChild.style.height=(asset?100*plan[i]/ddb[0]:100)+'%';
   bar.setAttribute('aria-pressed',String(i===k-1));bar.classList.toggle('past',i<k-1);
   bar.title=monthName(i+1)+' · '+money(plan[i]/100)+' '+baseCurrency();
  });
  const sum=plan.slice(0,k).reduce((a,b)=>a+b,0);
  const balance=cost-sum;
  panel.querySelector('.dates span:last-child').textContent=monthName(n);
  panel.querySelector('.output').innerHTML=stat(tr('第 '+k+' 个月'+(asset?'折旧':'费用'),monthName(k)+' '+(asset?'depreciation':'expense')),plan[k-1]/100)+stat(asset?tr('期末账面价值','Carrying amount'):tr('预付余额','Prepaid balance'),balance/100);
 }
 input.oninput=()=>{state[pos]=+input.value;update()};
 control.onchange=()=>{if(asset)state.method=control.value;else state.term=+control.value;update()};
 update();
}
function debt(){
 const panel=$('#debt');
 const advance=tr(5000,usdBook.advance), increment=advance/50;
 panel.innerHTML=head('BookOpen',tr('代垫房费','Hotel bill paid for a friend'),tr('垫付 ¥5,000','Advanced $500'))+`<div class="between moneyRow"><label for="repaid">${tr('已收回','Repaid so far')}</label><strong></strong></div>${slider('repaid',tr('已收回金额','Repayment amount'),state.paidStep*increment,advance,increment)}<div class="between dates"><span>${tr('¥0','$0')}</span><span>${tr('¥5,000','$500')}</span></div><div class="between output" aria-live="polite"></div>`;
 function set(){
  const paid=+$('#repaid').value;
  state.paidStep=paid/increment;
  const remaining=advance-paid;
  position($('#repaid'));
  const desc=$('#receivable .story p');
  const due=remaining?tr('还有 '+remaining.toLocaleString('en-US')+' 元待收。','You’re still owed $'+remaining.toLocaleString('en-US')+'. '):tr('款项已全部收回。','You’ve been repaid in full. ');
  desc.textContent=tr('替朋友垫付 5,000 元房费，'+due+'垫付不算个人消费，朋友还的钱也不算收入。','You paid $500 for a friend’s hotel room. '+due+'Neither the advance nor the repayment counts toward your personal spending or income.');
  panel.querySelector('strong').textContent=inBase(paid);
  panel.querySelector('.output').innerHTML=stat(tr('剩余应收款','Still owed to you'),remaining)+stat(tr('净资产变动','Net worth change'),0);
 }
 $('#repaid').oninput=set;set();
}
function exchange(){
 const panel=$('#exchange');
 panel.innerHTML=head('ArrowRightLeft',tr('港元兑美元','HKD to USD'),'1 USD = 7.80 HKD',
 selector(tr('手续费','Fee'),'fee',state.fee,[[0,tr('无手续费','No fee')],[20,tr('手续费 20 HKD','Fee 20 HKD')],[40,tr('手续费 40 HKD','Fee 40 HKD')]]))+
 `<div class="legs"><div id="sent"></div>${icon('ArrowRight')}${stat(tr('实际到账','Received'),1000,'USD')}</div><div class="between output" aria-live="polite"></div>`;
 function set(){
  state.fee=+$('#fee').value;
  const desc=$('#currency .story p');
  desc.textContent=state.fee?tr(desc.dataset.zh,desc.dataset.en):tr('用 7,800 港元换回 1,000 美元。两条流水对应同一笔换汇，没有手续费，这次换汇的支出就是零。','HK$7,800 becomes US$1,000. With no fee, this exchange adds nothing to your spending.');
  $('#sent').innerHTML=stat(tr('账户扣款','Debited'),7800+state.fee,'HKD');
  panel.querySelector('.output').innerHTML=stat(tr('换汇本金','Principal'),7800,'HKD')+stat(tr('计入支出','Cash expense'),tr(state.fee,Math.round(100*state.fee/7.8)/100),tr('HKD','USD'));
 }
 $('#fee').onchange=set;set();
}
function flow(){
 const k=state.step;
 all('[data-step]').forEach((el,j)=>el.setAttribute('aria-pressed',String(j===k)));
 const steps=[tr('月中补记','Manual entry'),tr('月底核对','Month-end review'),tr('结账后更正','Correction')];
 const records=[
  [tr('工作餐','Team lunch'),tr('手工记录','Manual entry'),tr('餐饮费用','Dining expense'),tr('当日支出','Paid that day')],
  [tr('工作餐','Team lunch'),tr('手工记录','Manual entry'),tr('支付宝账单','Alipay statement'),tr('合并后只计一次','Posted once')],
  [tr('工作餐报销','Reimbursable meal'),tr('餐饮费用','Dining expense'),tr('应收报销款','Reimbursement due'),tr('费用减少','Expense reduction')]
 ];
 const [name,a,b,label]=records[k];
 const details=[
  [[tr('付款账户','Account'),tr('支付宝','Alipay')],[tr('类别','Category'),b]],
  [[a,inBase(128)],[b,inBase(128)]],
  [[a,'− '+inBase(128)],[b,'+ '+inBase(128)]]
 ][k];
 const stamp=[a,tr('同一笔交易','Matched entry'),tr('更正预览','Preview')][k];
 $('#flow').innerHTML=`<div class="enter"><div class="between"><span class="muted">${tr('11 月 12 日','Nov 12')}</span><span class="status">${stamp}</span></div><h3>${name}</h3>
 <div class="entries">${details.map(([l,r])=>`<div class="between"><span>${l}</span><b>${r}</b></div>`).join('')}</div>
 <div class="between total"><span>${label}</span>${amount(128)}</div>
 </div><div class="foot"><button id="stepNext">${k===2?tr('重看示例','Start over'):steps[k+1]} ${icon('ArrowRight')}</button></div>`;
 $('#stepNext').onclick=()=>{state.step=(k+1)%3;flow();$('#stepNext').focus({preventScroll:true})};
}
all('[data-step]').forEach(btn=>btn.onclick=()=>{state.step=+btn.dataset.step;flow()});
function renderExamples(){schedule(false);schedule(true);debt();exchange();flow()}
renderExamples();

