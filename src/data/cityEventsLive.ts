import {sb} from '../lib/supabase';
import {CITY,EVENTS,type CityEvent,type CityNames} from './cityEvents';
// يقرأ المناسبات المنشورة فقط (سياسة القراءة العامة في القاعدة تُخفي غير المنشور والمنتهي). لو فشل الاتصال نرجع للقائمة الاحتياطية.
export type Sky={events:CityEvent[];cities:CityNames};
const FALLBACK:Sky={events:EVENTS,cities:CITY};
export async function loadSky():Promise<Sky>{
 try{
  const [ev,ct]=await Promise.all([
   sb.from('city_events').select('id,city_code,title_ar,title_en,starts_on,ends_on,source_url').order('starts_on').limit(150),
   sb.from('event_cities').select('city_code,name_en,name_ar').eq('active',true)]);
  if(ev.error||ct.error||!ev.data||!ct.data)return FALLBACK;
  const cities:CityNames={...CITY};
  for(const c of ct.data)cities[c.city_code]={ar:c.name_ar||c.name_en,en:c.name_en};
  const events:CityEvent[]=ev.data.map(r=>({id:String(r.id),city:r.city_code,ar:r.title_ar,en:r.title_en,from:r.starts_on,to:r.ends_on,source:r.source_url}));
  return {events,cities};
 }catch{return FALLBACK}
}
