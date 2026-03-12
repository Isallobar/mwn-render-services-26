const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3322;
let cache={},lf=null,fc=0,ec=0;const H={'User-Agent':'MWN/1.0'};
const PRODUCTS=[{type:'AFD',wfo:'LWX'},{type:'AFD',wfo:'PHI'},{type:'HWO',wfo:'LWX'},{type:'HWO',wfo:'PHI'},{type:'NOW',wfo:'LWX'},{type:'SPS',wfo:'LWX'},{type:'PNS',wfo:'LWX'}];
async function poll(){try{
for(const p of PRODUCTS){try{const url=`https://api.weather.gov/products/types/${p.type}/locations/${p.wfo}`;
const r=await fetch(url,{headers:H,cache:'no-store'});if(!r.ok)continue;const d=await r.json();
const latest=d['@graph']?.[0];if(latest?.['@id']){const r2=await fetch(latest['@id'],{headers:H});if(r2.ok){const txt=await r2.json();cache[p.type+'_'+p.wfo]={issued:txt.issuanceTime,text:txt.productText?.substring(0,2000)};}}
}catch(e){}}lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,600000);
a.get('/',(q,r)=>r.json(cache));a.get('/:type',(q,r)=>{const matches=Object.entries(cache).filter(([k])=>k.startsWith(q.params.type.toUpperCase()));r.json(Object.fromEntries(matches));});
a.get('/status',(q,r)=>r.json({service:'mwn-nws-products',lastFetch:lf,fetchCount:fc,errorCount:ec,products:Object.keys(cache)}));
a.listen(P,()=>console.log('mwn-nws-products on '+P));
