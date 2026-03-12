const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3320;
let cache=null,lf=null,fc=0,ec=0;
const STNS=[{id:'8574680',n:'Baltimore'},{id:'8575512',n:'Annapolis'},{id:'8577330',n:'Solomons Island'},{id:'8570283',n:'Ocean City'},{id:'8573364',n:'Tolchester'},{id:'8571892',n:'Cambridge'}];
async function poll(){try{const results=[];
for(const s of STNS){try{
const url=`https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?date=latest&station=${s.id}&product=water_level&datum=MLLW&time_zone=lst_ldt&units=english&format=json`;
const url2=`https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?date=latest&station=${s.id}&product=air_temperature&time_zone=lst_ldt&units=english&format=json`;
const url3=`https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?date=latest&station=${s.id}&product=wind&time_zone=lst_ldt&units=english&format=json`;
const[r1,r2,r3]=await Promise.all([fetch(url),fetch(url2),fetch(url3)]);
const d={station:s.n,id:s.id};
if(r1.ok)d.water_level=await r1.json();if(r2.ok)d.air_temp=await r2.json();if(r3.ok)d.wind=await r3.json();
results.push(d);}catch(e){}}
cache=results;lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,600000);
a.get('/',(q,r)=>r.json(cache||[]));a.get('/status',(q,r)=>r.json({service:'mwn-coops-realtime',lastFetch:lf,fetchCount:fc,errorCount:ec,stations:cache?.length||0}));
a.listen(P,()=>console.log('mwn-coops-realtime on '+P));
