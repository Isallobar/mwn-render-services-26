const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3329;
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{
const url='https://www.airnowapi.org/aq/observation/latLong/current/?format=application/json&latitude=39.29&longitude=-76.61&distance=50&API_KEY=DEMO_KEY';
const r=await fetch(url,{cache:'no-store'});
cache=r.ok?await r.json():{note:'AirNow requires free API key from airnowapi.org'};lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,1800000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-epa-airnow-fires',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-epa-airnow-fires on '+P));
