const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3318;
let cache=null,lf=null,fc=0,ec=0;
const SITES='01589440,01585200,01578310,01594440,01643000,01491000';
async function poll(){try{
const url=`https://waterservices.usgs.gov/nwis/stat/?format=json&sites=${SITES}&statReportType=daily&statTypeCd=mean,max,min&parameterCd=00060`;
const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw new Error(r.status);
cache=await r.json();lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,86400000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-usgs-daily-stats',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-usgs-daily-stats on '+P));
