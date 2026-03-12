const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3311;
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{
const url='https://aviationweather.gov/api/data/taf?ids=KBWI,KDCA,KIAD,KSBY&format=json';
const r=await fetch(url,{headers:{'User-Agent':'MWN/1.0'},cache:'no-store'});if(!r.ok)throw new Error(r.status);
cache=await r.json();lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,600000);
a.get('/',(q,r)=>r.json(cache||[]));a.get('/status',(q,r)=>r.json({service:'mwn-awc-tafs',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-awc-tafs on '+P));
