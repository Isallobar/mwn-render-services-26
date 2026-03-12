const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3323;
let cache=null,lf=null,fc=0,ec=0;const H={'User-Agent':'MWN/1.0'};
async function poll(){try{
const url='https://api.weather.gov/zones?area=MD&type=forecast';
const r=await fetch(url,{headers:H,cache:'no-store'});if(!r.ok)throw new Error(r.status);
cache=await r.json();lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,86400000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-nws-zones',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-nws-zones on '+P));
