const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3328;
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{
const url='https://api.eia.gov/v2/electricity/rto/region-data/data/?frequency=hourly&data[0]=value&facets[respondent][]=PJM&sort[0][column]=period&sort[0][direction]=desc&length=24&api_key=DEMO_KEY';
const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw new Error(r.status);
cache={region:'PJM (Mid-Atlantic)',data:await r.json(),_mwn_label:'Power Grid Demand'};lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,3600000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-eia-power',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-eia-power on '+P));
