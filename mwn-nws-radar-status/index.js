const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3324;
let cache=null,lf=null,fc=0,ec=0;const H={'User-Agent':'MWN/1.0'};
const RADARS=['KLWX','KDOX','KCCX','KAKQ','KDIX','KPBZ','KRLX'];
async function poll(){try{const results=[];
for(const r of RADARS){try{const url=`https://api.weather.gov/radar/stations/${r}`;
const resp=await fetch(url,{headers:H,cache:'no-store'});if(resp.ok)results.push(await resp.json());}catch(e){}}
cache=results;lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,600000);
a.get('/',(q,r)=>r.json(cache||[]));a.get('/status',(q,r)=>r.json({service:'mwn-nws-radar-status',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-nws-radar-status on '+P));
