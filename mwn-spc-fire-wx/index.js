const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3331;
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{
const[d1,d2]=await Promise.all([
fetch('https://www.spc.noaa.gov/products/fire_wx/fwdy1.html',{cache:'no-store'}),
fetch('https://www.spc.noaa.gov/products/fire_wx/fwdy2.html',{cache:'no-store'})]);
cache={day1_img:'https://www.spc.noaa.gov/products/fire_wx/day1fireotlk.gif',
day2_img:'https://www.spc.noaa.gov/products/fire_wx/day2fireotlk.gif',
day1_text:d1.ok?(await d1.text()).substring(0,3000):'',
day2_text:d2.ok?(await d2.text()).substring(0,3000):'',
_mwn_label:'SPC Fire Weather Outlook'};lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,3600000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-spc-fire-wx',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-spc-fire-wx on '+P));
