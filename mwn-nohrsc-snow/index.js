const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3319;
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{
cache={products:{
snow_depth:'https://www.nohrsc.noaa.gov/snow_model/GIS/National/nsm_depth/NSM_National_nsm_depth_latest.png',
swe:'https://www.nohrsc.noaa.gov/snow_model/GIS/National/nsm_swe/NSM_National_nsm_swe_latest.png',
snow_cover:'https://www.nohrsc.noaa.gov/nsa/images/latest/national_snow_analysis.jpg',
ne_depth:'https://www.nohrsc.noaa.gov/snow_model/GIS/Northeast/nsm_depth/NSM_Northeast_nsm_depth_latest.png',
ne_swe:'https://www.nohrsc.noaa.gov/snow_model/GIS/Northeast/nsm_swe/NSM_Northeast_nsm_swe_latest.png',
midatlantic:'https://www.nohrsc.noaa.gov/interactive/html/map.html'},_mwn_label:'NOHRSC Snow Analysis'};
lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,3600000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-nohrsc-snow',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-nohrsc-snow on '+P));
