const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3315;
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{const results={};
for(const fcst of['06','12','24']){
const url=`https://aviationweather.gov/api/data/windtemp?region=all&level=low&fcst=${fcst}&format=json`;
const r=await fetch(url,{headers:{'User-Agent':'MWN/1.0'},cache:'no-store'});if(r.ok)results['fcst_'+fcst]=await r.json();}
cache=results;lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,3600000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-awc-winds-aloft',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-awc-winds-aloft on '+P));
