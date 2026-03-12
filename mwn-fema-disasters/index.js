const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3327;
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{
const url='https://www.fema.gov/api/open/v2/DisasterDeclarationsSummaries?$filter=state%20eq%20%27MD%27&$orderby=declarationDate%20desc&$top=20';
const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw new Error(r.status);
cache=await r.json();lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,3600000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-fema-disasters',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-fema-disasters on '+P));
