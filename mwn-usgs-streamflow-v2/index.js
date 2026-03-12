const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3316;
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{
const url='https://waterservices.usgs.gov/nwis/iv/?format=json&stateCd=MD&parameterCd=00060,00065&siteType=ST&siteStatus=active';
const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw new Error(r.status);
cache=await r.json();lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,900000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-usgs-streamflow-v2',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-usgs-streamflow-v2 on '+P));
