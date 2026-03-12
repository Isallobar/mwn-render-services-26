const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3326;
const today=()=>new Date().toISOString().slice(0,10);
const LAYERS={
modis_terra_truecolor:`https://gibs.earthdata.nasa.gov/wmts/epsg4326/best/MODIS_Terra_CorrectedReflectance_TrueColor/default/${today()}/250m/6/12/18.jpg`,
viirs_snpp_truecolor:`https://gibs.earthdata.nasa.gov/wmts/epsg4326/best/VIIRS_SNPP_CorrectedReflectance_TrueColor/default/${today()}/250m/6/12/18.jpg`,
modis_snow_cover:`https://gibs.earthdata.nasa.gov/wmts/epsg4326/best/MODIS_Terra_Snow_Cover/default/${today()}/500m/6/12/18.png`,
viirs_fires:`https://gibs.earthdata.nasa.gov/wmts/epsg4326/best/VIIRS_SNPP_Thermal_Anomalies_375m_All/default/${today()}/500m/6/12/18.png`,
cloud_top:`https://gibs.earthdata.nasa.gov/wmts/epsg4326/best/MODIS_Terra_Cloud_Top_Temp_Day/default/${today()}/2km/5/6/9.png`};
a.get('/',(q,r)=>r.json({date:today(),layers:LAYERS,_mwn_label:'NASA GIBS Imagery'}));
a.get('/status',(q,r)=>r.json({service:'mwn-nasa-gibs',status:'ok'}));
a.listen(P,()=>console.log('mwn-nasa-gibs on '+P));
