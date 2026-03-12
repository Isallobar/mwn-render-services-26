const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3312;
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{
const[s1,s2,s3]=await Promise.all([
fetch('https://aviationweather.gov/api/data/airsigmet?format=json',{headers:{'User-Agent':'MWN/1.0'},cache:'no-store'}),
fetch('https://aviationweather.gov/api/data/isigmet?format=json',{headers:{'User-Agent':'MWN/1.0'},cache:'no-store'}),
fetch('https://aviationweather.gov/api/data/cwa?format=json',{headers:{'User-Agent':'MWN/1.0'},cache:'no-store'})]);
cache={airsigmet:s1.ok?await s1.json():[],isigmet:s2.ok?await s2.json():[],cwa:s3.ok?await s3.json():[]};
lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,300000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-awc-sigmets',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-awc-sigmets on '+P));
