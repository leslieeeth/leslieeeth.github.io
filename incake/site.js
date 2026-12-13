const $ = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const icon = name => `<i class="ico" aria-hidden="true">${artwork[name]}</i>`;
all('[data-icon]').forEach(el=>el.innerHTML=artwork[el.dataset.icon]);
const money = n => n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}).replace('-','−');
const tr = (zh,en) => document.documentElement.lang==='en'?en:zh;
const baseCurrency = () => tr('CNY',usdBook.currency);
const inBase = n => tr('¥','$')+money(n);
const film=$('#film');
const home=$('#home');
const cinema=$('#cinema');
// Public destinations only. Replace the GitHub home page when the repository is ready.
const publicLinks={github:'https://github.com/',blog:'https://leslieeeth.github.io/'};
all('[data-link]').forEach(link=>{
 const url=publicLinks[link.dataset.link];
 if(!url)return;
 link.href=url;
 link.removeAttribute('aria-disabled');
});
const about=$('#about');
$('#openAbout').onclick=()=>about.showModal();
about.addEventListener('click',event=>{
 if(event.target!==about)return;
 const bounds=about.getBoundingClientRect();
 if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)about.close();
});
function accountData(){
 const unit=baseCurrency();
 return [
 ['Landmark',['银行账户','Banks'],tr('CNY · HKD · USD','USD · EUR · HKD'),tr(24000,usdBook.bank),tr([
  ['人民币账户','','11,799.00 CNY'],
  ['港元账户','','7,800.00 HKD'],
  ['美元账户','','700.00 USD'],
  ['示例汇率','','1 HKD = 0.91 CNY · 1 USD = 7.29 CNY']],[
  ['','USD account','21,300.00 USD'],
  ['','EUR account','7,000.00 EUR'],
  ['','HKD account','7,800.00 HKD'],
  ['','Sample rates','1 EUR = 1.10 USD · 1 USD = 7.80 HKD']])],
 ['Wallet',['支付平台','Wallets'],unit,tr(13660,usdBook.wallets),[
  ['支付宝','Alipay',money(tr(9860,9600.01))+' '+unit],['微信支付','WeChat Pay','3,800.00 '+unit]]],
 ['TrendingUp',['证券账户','Brokerage'],['股票 · 基金','Stocks · Funds'],58800,[
  ['宽基指数基金','Broad market index fund','36,000.00 '+unit],['债券基金','Bond fund','14,400.00 '+unit],['海外股票基金','International equity fund','8,400.00 '+unit]]],
 ['CircleDollarSign',['加密资产','Crypto'],'BTC · ETH',3000,[
  ['BTC 折算市值','BTC market value','2,000.00 '+unit],['ETH 折算市值','ETH market value','1,000.00 '+unit]]]
 ];
}
const faq=[
 ['月结后能导出什么？','What can I export after closing?',
 '四张财务报表和附注都可导出为 Excel。报表中的金额可以追溯到对应的账簿和凭证。',
 'Export all four statements and their notes to Excel. Trace amounts back to their ledger entries and vouchers.'],
 ['第一次建账，需要补齐过去的账单吗？','Do I need my entire transaction history?',
 '从选定的月份开始，填写银行和钱包的期初余额即可。已有持仓和固定资产可以另行登记。',
 'Choose a starting month and enter opening balances for bank accounts and wallets. You can record existing investments and fixed assets separately.'],
 ['能导入哪些账单？','Which statements can I import?',
 '支持支付宝 CSV、微信支付 Excel、中国银行、汇丰香港及 N26 的 PDF 月结单。Wise 可导入期间结单，盈透证券和 Kraken 可连接同步。',
 'Import Alipay CSV files, WeChat Pay spreadsheets and supported PDF statements from Bank of China, HSBC Hong Kong and N26. You can also import Wise statements or connect Interactive Brokers and Kraken.'],
 ['用绑定的银行卡付款，会记两次吗？','Will a card payment through a wallet be counted twice?',
 '用人民币银行卡通过支付平台消费时，incake 会匹配两边的记录，匹配成功后只计一次。信息不足时会请你核对。',
 'incake matches a wallet purchase with the corresponding card charge. Transactions with incomplete details stay open for review.'],
 ['分类错了，能只改这一笔吗？','Can I correct a category without changing future transactions?',
 '可以。若希望下次沿用相同分类，再保存商户关键词规则。',
 'Edit just that transaction, or save a merchant keyword rule to apply the category to future purchases.'],
 ['个人和家庭的账能分开吗？','Can I keep household and personal finances separate?',
 '可以建立独立账本，分别管理账户、交易和持仓。新账本可以沿用已有账本的折旧和投资成本设置。',
 'Create separate books for each set of accounts, transactions and holdings. A new book can reuse depreciation and investment cost settings from an existing one.'],
 ['账本保存在哪里？','Where is my data stored?',
 '桌面版的账本保存在本机，和应用程序分开存放。',
 'The desktop app stores your books locally, separately from the application.'],
 ['有基金缺少净值时，投资收益率怎么算？','What happens if a fund is missing a price?',
 '当部分持仓缺少期初或期末估值时，投资页会标明可比持仓的范围和收益率。补齐估值后，可以查看完整组合的收益率。',
 'If some positions lack an opening or closing price, the portfolio view identifies the comparable holdings and their return. Once the missing valuations are available, you can see the return for the full portfolio.']
];
function renderDetails(){
 const accounts=accountData();
 const opened=all('#groups details').findIndex(e=>e.open);
 $('#groups').innerHTML=accounts.map(([k,title,codes,n,items],i)=>`<details name="accounts" class="account" ${opened===i?'open':''}><summary><span class="row">${icon(k)}${tr(...title)}</span><span class="codes">${Array.isArray(codes)?tr(...codes):codes}</span><b>${money(n)}</b>${icon('ChevronDown')}</summary><div class="breakdown">${items.map(([zh,en,val])=>`<div class="between"><span>${tr(zh,en)}</span><span>${val}</span></div>`).join('')}</div></details>`).join('');
 const shown=all('#questions details').map(e=>e.open);
 $('#questions').innerHTML=faq.map(([q,e,a,b],i)=>`<details ${shown[i]?'open':''}><summary>${tr(q,e)}${icon('Plus')}</summary><p>${tr(a,b)}</p></details>`).join('');
}
const textNodes=all('[data-en]');
textNodes.forEach(el=>el.dataset.zh=el.textContent);
function entryLanguage(){
 const url=new URL(location.href);
 const lang=url.searchParams.get('lang')?.toLowerCase();
 if(lang==='en'||lang==='zh'||lang==='zh-cn')return lang==='en'?'en':'zh-CN';
 return url.pathname.endsWith('/en.html')?'en':'zh-CN';
}
const pageDescription=$('meta[name="description"]');
const originalDescription=pageDescription.content;
function translateShell(){
 all('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.lang===document.documentElement.lang)));
 textNodes.forEach(el=>el.textContent=tr(el.dataset.zh,el.dataset.en));
 $('#backTop').setAttribute('aria-label',tr('回到顶部','Back to top'));
 $('#closeAbout').setAttribute('aria-label',tr('关闭','Close'));
 if(!publicLinks.blog)$('[data-link="blog"]').title=tr('博客暂未开放','Blog coming soon');
 pageDescription.content=tr(originalDescription,'Manage personal finances across currencies with double-entry bookkeeping, accrual accounting and monthly financial statements.');
}
function language(lang){
 if(lang===document.documentElement.lang)return;
 const anchor=all('section,article,details').filter(n=>n.getBoundingClientRect().top<=innerHeight*.42).at(-1);
 const y=anchor?.getBoundingClientRect().top;
 document.documentElement.lang=lang;
 const url=new URL(location.href);
 url.searchParams.set('lang',lang==='en'?'en':'zh');
 try { history.replaceState(history.state,'',url); } catch { /* Some file viewers keep the original URL. */ }
 translateShell();
 renderDetails();renderExamples();document.dispatchEvent(new Event('incake-language'));
 if(anchor&&anchor.isConnected && !home.contains(anchor))window.scrollBy(0,anchor.getBoundingClientRect().top-y);
}
all('[data-lang]').forEach(el=>el.onclick=()=>language(el.dataset.lang));
document.documentElement.lang=entryLanguage();
translateShell();
renderDetails();

