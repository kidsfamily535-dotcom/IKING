import {useEffect,useState} from 'react';
import {type CityEvent} from '../data/cityEvents';
import {loadSky,trackCardClick,type Sky} from '../data/cityEventsLive';
import './eventsky.css';
// «سماء المناسبات»: تذاكر صعود تمر في شريط، كل واحدة تفتح «اطلب رحلتك» بنص جاهز يراجعه العميل. لا يُرسل شيء تلقائيًا.
const DAY=864e5;
export default function EventSky({lang}:{lang:string}){
 const ar=lang==='ar',[city,setCity]=useState<string>('ALL'),[paused,setPaused]=useState(false),[sky,setSky]=useState<Sky|null>(null);
 useEffect(()=>{let on=true;loadSky().then(s=>{if(on)setSky(s)});return()=>{on=false}},[]);
 const today=Date.parse(new Date().toLocaleDateString('en-CA')+'T00:00:00Z');
 const live=(sky?.events??[]).filter(e=>Date.parse(e.to+'T00:00:00Z')>=today).sort((a,b)=>a.from.localeCompare(b.from));
 if(!sky||!live.length)return null;
 const nm=(c:string)=>sky.cities[c]?.[ar?'ar':'en']??c,codes=[...new Set(live.map(e=>e.city))].slice(0,7),known=['RUH','DXB','CAI'],hue=(c:string)=>known.includes(c)?c:'h'+([...c].reduce((a,ch)=>a+ch.charCodeAt(0),0)%4);
 const list=live.filter(e=>city==='ALL'||e.city===city).slice(0,30);
 const f=(d:string,o:Intl.DateTimeFormatOptions)=>new Intl.DateTimeFormat(ar?'ar-EG-u-nu-latn':'en-GB',{...o,timeZone:'UTC'}).format(new Date(d+'T00:00:00Z'));
 const range=(e:CityEvent)=>e.from===e.to?f(e.from,{day:'numeric',month:'long'}):`${f(e.from,{day:'numeric',month:'short'})} – ${f(e.to,{day:'numeric',month:'short'})}`;
 const when=(e:CityEvent)=>{const n=Math.round((Date.parse(e.from+'T00:00:00Z')-today)/DAY);
  if(n<=0)return ar?'جارية الآن':'On now';
  if(ar)return n===1?'غدًا':n===2?'بعد يومين':n<=10?`بعد ${n} أيام`:`بعد ${n} يومًا`;
  return n===1?'Tomorrow':`In ${n} days`};
 const href=(e:CityEvent)=>'?view=ask&say='+encodeURIComponent(ar?`عاوز رحلة إلى ${nm(e.city)} لحضور ${e.ar} (${range(e)} ${e.from.slice(0,4)})`:`I need a flight to ${nm(e.city)} for ${e.en} (${range(e)} ${e.from.slice(0,4)})`);
 const loop=list.length>2;
 const ticket=(e:CityEvent,dup:boolean)=><li key={(dup?'d':'')+e.id} className={`es-t es-${hue(e.city)}${dup?' es-dup':''}`} aria-hidden={dup||undefined}>
  <a className="es-go" href={href(e)} onClick={()=>trackCardClick(e,ar?'ar':'en')} tabIndex={dup?-1:0} dir={ar?'rtl':'ltr'}>
   <span className="es-stub"><b>{e.city}</b><small>{nm(e.city)}</small></span>
   <span className="es-body"><span className="es-when">{when(e)}</span><strong>{ar?e.ar:e.en}</strong><span className="es-date">{range(e)}</span></span>
   <span className="es-cta">{ar?'رتّب رحلتي':'Plan my flight'}</span>
  </a></li>;
 return <section className={`es${paused?' es-paused':''}`} aria-label={ar?'مناسبات تستحق السفر':'Worth flying for'} dir={ar?'rtl':'ltr'}>
  <div className="es-head">
   <h2><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12zM12 15a3 3 0 100-6 3 3 0 000 6z"/></svg>{ar?'العين شايفة لك':'The Eye spotted'}</h2>
   <div className="es-chips" role="group" aria-label={ar?'المدينة':'City'}>
    {['ALL',...codes].map(c=><button key={c} type="button" aria-pressed={city===c} onClick={()=>setCity(c)}>{c==='ALL'?(ar?'الكل':'All'):nm(c)}</button>)}
    {loop&&<button type="button" className="es-pp" aria-pressed={paused} aria-label={ar?'إيقاف الحركة':'Pause motion'} onClick={()=>setPaused(p=>!p)}>{paused?'▶':'❚❚'}</button>}
   </div>
  </div>
  <div className="es-view" dir="ltr">
   {list.length?<ul key={city} className={loop?'es-track es-loop':'es-track'} style={loop?{animationDuration:`${list.length*9}s`}:undefined}>
     {list.map(e=>ticket(e,false))}{loop&&list.map(e=>ticket(e,true))}</ul>
    :<p className="es-none">{ar?'لا مناسبات قادمة مراجَعة لهذه المدينة الآن.':'No reviewed upcoming events for this city yet.'}</p>}
  </div>
  <p className="es-foot">{ar?'فعاليات عامة، ولسنا رعاة لها. راجع التاريخ مع المنظّم.':'Public events; we are not sponsors. Check dates with the organiser.'}</p>
 </section>;
}
