const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3314;
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{
const products={
icing_current:'https://aviationweather.gov/data/obs/sat/goes/latest_goes16_vis.jpg',
pireps_icing:'https://aviationweather.gov/api/data/pirep?format=json&age=2&type=icing',
pireps_turb:'https://aviationweather.gov/api/data/pirep?format=json&age=2&type=turb'};
const results={};
for(const[k,url]of Object.entries(products)){try{if(url.endsWith('.jpg')){results[k]=url;}else{const r=await fetch(url,{headers:{'User-Agent':'MWN/1.0'},cache:'no-store'});if(r.ok)results[k]=await r.json();}}catch(e){}}
cache=results;lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,600000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-awc-icing',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-awc-icing on '+P));
