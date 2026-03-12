const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3325;
a.get('/',async(q,r)=>{const lat=q.query.lat||39.29,lon=q.query.lon||-76.61,start=q.query.start||'20240101',end=q.query.end||'20241231';
try{const url=`https://power.larc.nasa.gov/api/temporal/daily/point?start=${start}&end=${end}&latitude=${lat}&longitude=${lon}&community=RE&parameters=ALLSKY_SFC_SW_DWN,T2M,T2M_MAX,T2M_MIN,PRECTOTCORR,WS2M,RH2M&format=json`;
const f=await fetch(url);r.json(await f.json());}catch(e){r.status(500).json({error:e.message});}});
a.get('/status',(q,r)=>r.json({service:'mwn-nasa-power',status:'ok'}));
a.listen(P,()=>console.log('mwn-nasa-power on '+P));
