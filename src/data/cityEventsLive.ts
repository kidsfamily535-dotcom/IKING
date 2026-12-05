import {sb,SB_URL,SB_KEY} from '../lib/supabase';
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
// قياس الضغط على الكروت: صف واحد لكل ضغطة (المناسبة والمدينة واللغة فقط، بلا أي بيانات شخصية). الفشل لا يمنع الانتقال.
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export function trackCardClick(e:CityEvent,lang:'ar'|'en'){
 try{
  fetch(`${SB_URL}/rest/v1/event_card_clicks`,{method:'POST',keepalive:true,headers:{apikey:SB_KEY,Authorization:`Bearer ${SB_KEY}`,'Content-Type':'application/json',Prefer:'return=minimal'},
   body:JSON.stringify({event_id:UUID.test(e.id)?e.id:null,city_code:e.city,title_en:e.en.slice(0,90),lang})}).catch(()=>{});
 }catch{/* لا شيء */}
}
