const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3333;
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{
const url='https://api.openaq.org/v3/locations?coordinates=39.29,-76.61&radius=50000&limit=20';
const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw new Error(r.status);
cache=await r.json();lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,1800000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-openaq',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-openaq on '+P));
