const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3321;
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{
const url='https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?date=today&station=8574680&product=predictions&datum=MLLW&time_zone=lst_ldt&units=english&format=json&interval=h';
const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw new Error(r.status);
cache={station:'Baltimore',predictions:await r.json(),_mwn_label:'Tide Predictions Baltimore'};lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,3600000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-coops-flood-freq',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-coops-flood-freq on '+P));
