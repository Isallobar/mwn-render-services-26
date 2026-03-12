const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3310;
let cache=null,lf=null,fc=0,ec=0;
const STATIONS='KBWI,KDCA,KIAD,KSBY,KFDK,KHGR,KNAK,KOCX,KESN,KMTN,KDMW,KCGE,KGAI';
async function poll(){try{
const url=`https://aviationweather.gov/api/data/metar?ids=${STATIONS}&format=json&hours=2`;
const r=await fetch(url,{headers:{'User-Agent':'MWN/1.0'},cache:'no-store'});if(!r.ok)throw new Error(r.status);
cache=await r.json();lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,300000);
a.get('/',(q,r)=>r.json(cache||[]));a.get('/status',(q,r)=>r.json({service:'mwn-awc-metars',lastFetch:lf,fetchCount:fc,errorCount:ec,reports:cache?.length||0}));
a.listen(P,()=>console.log('mwn-awc-metars on '+P));
