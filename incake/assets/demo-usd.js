// Illustrative US-dollar book used by the English product page and film.
// The Mac Studio schedule is in cents, from the app's 36-month double-declining method.
const usdBook = (() => {
  const depreciation = [
    20000,18889,17840,16848,15912,15028,14194,13405,12660,11957,11293,10665,
    10073,9513,8985,8485,8014,7569,7148,6751,6376,6022,5687,5371,
    5073,4791,4545,4545,4545,4545,4545,4545,4545,4545,4545,4546
  ];
  const subscription=19999, equipment=360000, advance=50000;
  const monthly=Math.round(subscription/12);
  const salary=1200000, living=430000, gain=180000;
  const initialCash=3640000, initialInvestments=6000000;
  const opening=initialCash+equipment+initialInvestments;
  const paid=living+subscription+advance;
  const netCash=salary-paid;
  const cash=initialCash+netCash;
  const expenses=living+monthly+depreciation[0];
  const income=salary+gain-expenses;
  const assets=cash+advance+(subscription-monthly)+(equipment-depreciation[0])+initialInvestments+gain;
  const bank=3000000;
  if(assets!==opening+income||depreciation.reduce((a,b)=>a+b,0)!==equipment*.9)
    throw new Error('Invalid USD example');
  return Object.freeze({
    currency:'USD',depreciation,subscription,equipment,
    advance:advance/100, bank:bank/100, wallets:(cash-bank)/100,
    price:subscription/100,monthly:monthly/100,prepaid:(subscription-monthly)/100,
    cost:equipment/100,carrying:(equipment-depreciation[0])/100,charge:depreciation[0]/100,
    opening:opening/100,openingCash:initialCash/100,cash:cash/100,netCash:netCash/100,
    paid:paid/100,expenses:expenses/100,netIncome:income/100,assets:assets/100
  });
})();
