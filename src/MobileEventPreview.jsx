import {schedulePreview} from './EventSchedule';
import React, {useRef, useState} from 'react';
import assets from './createEventAssets';
const Icon=({name})=><img className="mep-icon" src={assets[name]} alt=""/>;
export default function MobileEventPreview({event,tickets=[],organization,pt}) {
 const tr=(a,b)=>pt?b:a, locale=pt?'pt-AO':'en-GB';
 const [view,setView]=useState(false),[scrolled,setScrolled]=useState(false),[photo,setPhoto]=useState(0),[counts,setCounts]=useState({});
 const scroll=useRef(null);
 const images=[event.cover,...(event.gallery||[])].filter(Boolean), cover=images[photo%images.length];
 const date=event.date?new Date(event.date+'T12:00:00'):null, valid=date&&!Number.isNaN(date.getTime());
 const title=event.name||tr('Event Title','Título do evento');
 const venue=event.venueMode==='online'?tr('Online event','Evento online'):event.venueMode==='soon'?tr('Venue to be announced','Local a anunciar'):event.venue||tr('Event Venue','Local do evento');
 const location=[event.venue,event.address,event.city].filter(Boolean).join(', ');
 const firstDate=valid?date.toLocaleDateString(locale,{day:'numeric',month:'short'})+(event.start?' · '+event.start:'')+(event.frequency!=='custom'&&event.end?' – '+event.end:'')+(event.frequency!=='custom'&&event.endDate&&event.endDate!==event.date?' · '+event.endDate:'')+tr(' · Luanda time',' · Hora de Luanda'):tr('Date Time Timezone','Data Hora Fuso horário');
 const when=[firstDate,schedulePreview(event,pt)].filter(Boolean).join(' · ');
 const entries=tickets.filter(t=>t.name?.trim()), money=(n,c='Kz')=>c+' '+Number(n||0).toLocaleString(locale,{minimumFractionDigits:2,maximumFractionDigits:2});
 const limit=t=>Math.max(0,Math.min(Number(t.max)||10,t.qty===''?10:Number(t.qty)||0)), qty=t=>Math.min(counts[t.id]||0,limit(t));
 const totalCount=entries.reduce((n,t)=>n+qty(t),0);
 const totals=entries.reduce((s,t)=>{if(qty(t)){const c=t.currency||'Kz';s[c]=(s[c]||0)+qty(t)*(event.nature==='free'?0:Number(t.price)||0);}return s;},{});
 const total=Object.entries(totals).map(([c,n])=>money(n,c)).join(' + ')||money(0);
 const lowest=entries.reduce((b,t)=>!b||Number(t.price)<Number(b.price)?t:b,null);
 const switchView=next=>{setView(next);setScrolled(false);scroll.current?.scrollTo({top:0});};
 return <div className="ce-device ce-phone mep-device" aria-label={tr('Mobile event preview','Pré-visualização móvel do evento')}>
 <img className="ce-phone-frame" src={assets.imgIPhone14ProDeepPurplePortrait} alt=""/>
 <div className="mep-screen">
 {(scrolled||view)&&<header className="mep-topbar"><button type="button" aria-label={tr('Back to event','Voltar ao evento')} onClick={()=>switchView(false)}>‹</button>{cover&&<img src={cover} alt=""/>}<strong>{title}</strong></header>}
 <div className={'mep-scroll'+(view?' mep-ticket-scroll':'')} ref={scroll} onScroll={e=>setScrolled(e.currentTarget.scrollTop>e.currentTarget.clientWidth*.73)}>
 {!view?<>
 <div className={'mep-hero'+(cover?' has-cover':'')} style={cover?{backgroundImage:'linear-gradient(180deg,transparent 40%,#000a),url("'+cover+'")'}:undefined}>
 {!cover&&<div className="mep-placeholder"><img src={assets.imgImagesSquareDuotone} alt=""/></div>}
 <button type="button" className="mep-photo-count" disabled={images.length<2} onClick={()=>setPhoto(i=>(i+1)%images.length)} aria-label={tr('Next event image','Próxima imagem')}><Icon name="imgImagesSquareDuotone1"/>{images.length?photo%images.length+1:1} / {images.length||5}</button>
 <div className="mep-title"><h3>{title}</h3><p><Icon name="imgMapPinLineDuotone"/>{venue}</p></div>
 <div className="mep-date"><span>{valid?date.toLocaleDateString(locale,{month:'short'}):tr('Month','Mês')}</span><strong>{valid?date.getDate():'00'}</strong></div>
 <div className="mep-dots">{Array.from({length:images.length||4},(_,i)=><button key={i} type="button" disabled={!images.length} aria-label={tr('Image','Imagem')+' '+(i+1)} aria-pressed={i===photo} onClick={()=>setPhoto(i)}/>)}</div>
 </div>
 <div className="mep-details"><div className="mep-chips"><span>{event.previewStatus||(event.status==='setup-complete'?tr('Set up','Configurado'):tr('Draft','Rascunho'))}</span><span>{tr('By','Por')} <b>{organization}</b></span></div>
 <section><h4>{tr('Date And Time','Data e hora')}</h4><p className="mep-meta"><Icon name="imgClockDuotone"/>{when}</p></section>
 <section><h4>{tr('Location','Localização')}</h4><p className="mep-meta"><Icon name="imgMapPinLineDuotone"/>{location||venue}</p><div className="mep-map">{location&&event.venueMode==='physical'&&<a href={'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(location)} target="_blank" rel="noreferrer">{tr('Open in Maps','Abrir no Maps')} ↗</a>}</div></section>
 <section><h4>{tr('Event Description','Descrição do evento')}</h4><p className="mep-description">{event.description||tr('No description added yet.','Ainda não foi adicionada uma descrição.')}</p></section>
 <section><h4>{tr('Event Organizer','Organizador do evento')}</h4><p>{organization}</p></section></div>
 </>:<>
 <p className="mep-ticket-meta">{when} · {venue}</p>
 {entries.map(t=><section className="mep-ticket" key={t.id}><div><h4>{t.name}</h4><p>{t.description}</p><p>{money(event.nature==='free'?0:t.price,t.currency)} {Number(t.participants)>1?tr('per group','por grupo'):tr('per person','por pessoa')}</p></div><div className="mep-counter"><button type="button" disabled={!qty(t)} aria-label={tr('Remove ','Remover ')+t.name} onClick={()=>setCounts(c=>({...c,[t.id]:Math.max(0,qty(t)-1)}))}>−</button><span>{qty(t)}</span><button type="button" disabled={qty(t)>=limit(t)} aria-label={tr('Add ','Adicionar ')+t.name} onClick={()=>setCounts(c=>({...c,[t.id]:Math.min(limit(t),qty(t)+1)}))}>+</button></div></section>)}
 <p className="mep-ticket-meta">{tr('Preview only. No booking or payment will be made.','Apenas pré-visualização. Não será efetuada nenhuma reserva ou pagamento.')}</p>
 </>}
 </div>
 <footer className="mep-purchase"><div><span>{view?(totalCount+' '+tr('tickets selected','bilhetes selecionados')):tr('Tickets','Bilhetes')}</span><small>{view?total:lowest?(event.nature==='free'?tr('Free','Grátis'):tr('From ','Desde ')+money(lowest.price,lowest.currency)):tr('No tickets added','Nenhum bilhete adicionado')}</small></div><button type="button" disabled={!entries.length} onClick={()=>switchView(!view)}>{view?tr('Back to event','Voltar ao evento'):tr('View Tickets','Ver bilhetes')}</button></footer>
 <div className="mep-home-indicator"/>
 </div></div>;
}
