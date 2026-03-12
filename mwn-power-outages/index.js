const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3334;
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{
const url='https://poweroutage.us/api/web/counties?key=DEMO&state=Maryland';
const r=await fetch(url,{cache:'no-store'});
if(r.ok){cache=await r.json();}else{
cache={note:'PowerOutage.us may need API key. Alt: BGE outage map at outagemap.bge.com',
bge_outage_map:'https://outagemap.bge.com/',pepco:'https://www.pepco.com/Outages/CheckOutageStatus',
delmarva:'https://www.delmarva.com/Outages/CheckOutageStatus',potomac_edison:'https://www.firstenergycorp.com/outages.html'};}
lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,300000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-power-outages',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-power-outages on '+P));
