const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3330;
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{
cache={products:{
drought_outlook_monthly:'https://www.cpc.ncep.noaa.gov/products/expert_assessment/month_drought.png',
drought_outlook_seasonal:'https://www.cpc.ncep.noaa.gov/products/expert_assessment/season_drought.png',
drought_monitor_md:'https://droughtmonitor.unl.edu/data/png/current/current_md_trd.png',
drought_monitor_us:'https://droughtmonitor.unl.edu/data/png/current/current_usdm.png',
precip_outlook_monthly:'https://www.cpc.ncep.noaa.gov/products/predictions/30day/off15_prcp.gif',
temp_outlook_monthly:'https://www.cpc.ncep.noaa.gov/products/predictions/30day/off15_temp.gif',
precip_outlook_814:'https://www.cpc.ncep.noaa.gov/products/predictions/814day/814prcp.new.gif',
temp_outlook_814:'https://www.cpc.ncep.noaa.gov/products/predictions/814day/814temp.new.gif',
precip_outlook_610:'https://www.cpc.ncep.noaa.gov/products/predictions/610day/610prcp.new.gif',
temp_outlook_610:'https://www.cpc.ncep.noaa.gov/products/predictions/610day/610temp.new.gif'},
_mwn_label:'CPC Drought & Outlooks'};lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,3600000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-cpc-drought-outlook',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-cpc-drought-outlook on '+P));
