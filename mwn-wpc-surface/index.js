const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3332;
cache={products:{
current_surface:'https://www.wpc.ncep.noaa.gov/sfc/namussfc09wbg.gif',
forecast_12h:'https://www.wpc.ncep.noaa.gov/sfc/91fwbg.gif',
forecast_24h:'https://www.wpc.ncep.noaa.gov/sfc/92fwbg.gif',
forecast_36h:'https://www.wpc.ncep.noaa.gov/sfc/93fwbg.gif',
forecast_48h:'https://www.wpc.ncep.noaa.gov/sfc/94fwbg.gif',
fronts_analysis:'https://www.wpc.ncep.noaa.gov/html/sfc2.shtml',
winter_wx:'https://www.wpc.ncep.noaa.gov/wwd/wssi/wssi_overview.gif'},_mwn_label:'WPC Surface Analysis'};
a.get('/',(q,r)=>r.json(cache));a.get('/status',(q,r)=>r.json({service:'mwn-wpc-surface',status:'ok'}));
a.listen(P,()=>console.log('mwn-wpc-surface on '+P));
