import luanda from './assets/recent-events/luanda.svg';
import namibe from './assets/recent-events/namibe.svg';
import atlantic from './assets/recent-events/atlantic.svg';
import EventOptions, {SalesNotice,ticketError} from './EventOptions';
import EventSchedule, {scheduleError,schedulePreview} from './EventSchedule';
import marker from './assets/create-event/OrangeMarker.svg';
import ExcelImport from './ExcelImport';
import EventDropdown from './EventDropdown';
import MobileEventPreview from './MobileEventPreview';
import EventTextInput, {EVENT_TEXT_LIMITS} from './EventTextInput';
import EventControlModal from './EventControlModal';
import React, { useEffect, useRef, useState } from 'react';
import EventWave from './EventWave';
import eventAssets from './createEventAssets';

const emptyEvent = { name: '', tagline: '', nature: 'paid', category: '', privacy: 'public', description: '', client: false, clientName: '', frequency: 'once', date: '', start: '', endDate: '', end: '', venueMode: 'physical', address: '', venue: '', city: '', capacity: '', url: '', directions: '', cover: '', gallery: [] };
const newTicket = () => ({ id: Date.now() + Math.random(), name: '', price: '', qty: '', participants: '1', currency: 'Kz', salesStart: '', salesEnd: '', min: '1', max: '10', description: '' });
const eventLabels = [
 ['Start A New Event', 'Começar um novo evento', 'Start from scratch, use a template, or import your event details.', 'Comece do zero, use um modelo ou importe os detalhes do evento.'],
 ['General Event Details', 'Detalhes gerais do evento', 'Name your event, describe it, and choose who can see it.', 'Dê um nome ao evento, descreva-o e escolha quem o pode ver.'],
 ['Date', 'Data', 'Set the start and end times and choose whether your event repeats.', 'Defina o início e o fim e escolha se o evento se repete.'],
 ['Venue', 'Local', 'Add a location, set the event as online, or announce the venue later.', 'Adicione um local, defina como online ou anuncie o local mais tarde.'],
 ['Tickets', 'Bilhetes', 'Create ticket types, set prices and quantities, and choose when sales open and close.', 'Crie bilhetes, defina preços e quantidades e o período de venda.'],
 ['Media', 'Multimédia', 'Upload a cover photo and add gallery images to show guests what to expect.', 'Adicione uma capa e imagens para mostrar o que os convidados podem esperar.'],
 ['Publish', 'Publicar', 'View your event or keep planning your budget, tasks, and team.', 'Veja o evento ou continue a planear o orçamento, as tarefas e a equipa.']
];
function EventAsset({ name, className = '' }) { return <img className={'ce-icon ' + className} src={eventAssets[name]} alt="" />; }
const OptionalLabel = React.createContext('Optional');
function hasRequired(children) {return React.Children.toArray(children).some(child=>React.isValidElement(child)&&(child.props.required||hasRequired(child.props.children)));}
function EventField({ label, optional, required, children }) { const fallback=React.useContext(OptionalLabel); const isRequired=required||hasRequired(children); return <label className="ce-field"><span>{label}{isRequired?<b> *</b>:<small>{optional||fallback}</small>}</span>{children}</label>; }
function EventPopup({ title, children, onClose, footer }) {
 const ref = useRef(null);
 useEffect(() => { const prev = document.activeElement; ref.current.showModal(); return () => prev?.focus?.(); }, []);
 return <dialog className="ce-popup" ref={ref} onCancel={e => {e.preventDefault(); e.stopPropagation(); onClose();}}><header><h2>{title}</h2><button type="button" onClick={onClose} aria-label="Close"><EventAsset name="imgIconamoonClose" /></button></header><div className="ce-popup-body">{children}</div>{footer && <footer>{footer}</footer>}</dialog>;
}
function EventPreview({ event, tickets, organization, pt, mode }) {
 if(mode === 'phone') return <MobileEventPreview event={event} tickets={tickets} organization={organization} pt={pt}/>;
 const tr = (a,b) => pt ? b : a;
 const dt = event.date ? new Date(event.date + 'T12:00:00') : null;
 const venue = event.venueMode === 'online' ? tr('Online event','Evento online') : event.venueMode === 'soon' ? tr('Venue to be announced','Local a anunciar') : event.venue || tr('Event Venue','Local do evento');
 return <div className={'ce-device ' + (mode === 'desktop' ? 'ce-desktop' : 'ce-phone')}>
  {mode === 'phone' && <img className="ce-phone-frame" src={eventAssets.imgIPhone14ProDeepPurplePortrait} alt="" />}
  <div className="ce-device-screen">
   {mode === 'desktop' && <div className="ce-browser-bar"><i/><i/><i/><span>uzeka.com</span></div>}
   <div className="ce-preview-hero" style={event.cover ? {backgroundImage:`url(${event.cover})`} : undefined}>
    {!event.cover && <EventAsset name="imgImagesSquareDuotone" className="ce-photo-placeholder" />}
    <span className="ce-photo-count"><EventAsset name="imgImagesSquareDuotone1" />1 / {1 + event.gallery.length}</span>
    <div className="ce-preview-title"><h3 className={event.name ? '' : 'ce-placeholder'}>{event.name || tr('Event Title','Título do evento')}</h3><p><EventAsset name="imgMapPinLineDuotone" />{venue}</p></div>
    <div className="ce-date-badge"><span>{dt ? dt.toLocaleDateString(pt?'pt-PT':'en-GB',{month:'short'}) : tr('Month','Mês')}</span><strong>{dt ? dt.getDate() : '00'}</strong></div>
    <div className="ce-photo-dots"><i/><i/><i/><i/></div>
   </div>
   <div className="ce-preview-details"><div className="ce-preview-chips"><span>{event.status==='setup-complete'?tr('Set up','Configurado'):tr('Draft','Rascunho')}</span><span>{tr('By','Por')} <b>{organization}</b></span></div>
    <section><h4>{tr('Date And Time','Data e hora')}</h4><p><EventAsset name="imgClockDuotone" />{dt ? `${dt.toLocaleDateString(pt?'pt-PT':'en-GB')} · ${event.start || '—'} (WAT)` : tr('Date Time Timezone','Data Hora Fuso horário')}</p>{schedulePreview(event,pt)&&<p>{schedulePreview(event,pt)}</p>}</section>
    <section><h4>{tr('Location','Localização')}</h4><p><EventAsset name="imgMapPinLineDuotone" />{venue}</p>{event.address && <p>{event.address}{event.city ? ', '+event.city : ''}</p>}<div className="ce-map-placeholder" /></section>
    {event.description && <section><h4>{tr('About this event','Sobre o evento')}</h4><p>{event.description}</p></section>}
   </div>
  </div>
 </div>;
}

export default function CreateEvent({ guide, lang = 'en', organization = 'ALPHA', organizationId = 'alpha', onClose, onComplete, onCreated, onSaveDraft }) {
 const pt = lang === 'pt', tr = (a,b) => pt ? b : a;
 const key = (guide ? 'uzeka-guide-draft-' : 'uzeka-create-event-draft-') + organizationId;
 const sample = guide?.step > 1;
 const initialStep = guide?.step;
 const [saved,setSaved] = useState(() => {
  if (guide?.step) return null;
  try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch { return null; } });
 const [event,setEvent] = useState(() => ({...emptyEvent,...(guide ? null : saved?.event),...(sample ? {
   name:'Festival de Luanda 2027',category:'Experience',date:'2027-04-03',endDate:'2027-04-03',
   start:'18:00',end:'23:00',venue:'Cine Atlântico',city:'Luanda',address:'Luanda, Angola',capacity:'1450',cover:luanda
  } : {})}));
 const [tickets,setTickets] = useState(() => sample ? [{...newTicket(),name:'General Access',price:'10000',qty:'900'}] : !guide && saved?.tickets?.length ? saved.tickets : [newTicket()]);
 const [step,setStep] = useState(() => initialStep ?? Math.min(saved?.step || 0,5));
 const [furthest,setFurthest] = useState(() => initialStep ?? Math.min(saved?.step || 0,5));
 const [mode,setMode] = useState('phone');
 const [popup,setPopup] = useState('');
 const [control,setControl] = useState('');
 const [busy,setBusy] = useState(false);
 const retry = useRef(null);
 const baseline = useRef(null);
 const [template,setTemplate] = useState(0);
 const [error,setError] = useState('');
 const [notice,setNotice] = useState('');
 const [options,setOptions] = useState(null);
 const [expandedTicket,setExpandedTicket] = useState(0);

 const [nextActions,setNextActions] = useState(() => saved?.nextActions || []);
 const [importText,setImportText] = useState('');
 const shell = useRef(null), form = useRef(null), content = useRef(null);
 const set = (k,v) => { setError('');setEvent(s=>({...s,[k]:v})); };
 const setTicket = (i,k,v) => {
  setError('');
  setTickets(rows=>rows.map((row,j)=>j===i?{...row,[k]:v,...(!v&&['salesStart','salesEnd'].includes(k)?{[k+'Time']:''}:{})}:row));
 };
 if(baseline.current===null)baseline.current=JSON.stringify({event,tickets,nextActions});
 const dirty=JSON.stringify({event,tickets,nextActions})!==baseline.current;
 const requestClose=()=>step===6?complete():dirty?setControl('close'):onClose();
 const payload = (created=step===6) => ({...event,...(event.frequency==='custom'?{endDate:'',end:''}:{extraDates:[]}),type:event.nature==='invitation'?0:2,tickets,nextActions,status:created?'setup-complete':'draft'});
 useEffect(() => {
  const prev = document.activeElement, overflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden'; shell.current.showModal();
  if (guide?.popup === 'venue') setOptions('venue');
  else if (guide?.popup === 'ticket') setOptions(0);
  else if (guide?.popup) setPopup(guide.popup);
  return () => {document.body.style.overflow=overflow;prev?.focus?.();};
 }, []);
 useEffect(() => {content.current?.scrollTo(0,0);setError('');},[step]);
 useEffect(() => {if(!notice)return;const timer=setTimeout(()=>setNotice(''),3500);return()=>clearTimeout(timer);},[notice]);
 async function persist(showSuccess=false, failure='saveError') {
  if(busy)return false;
  setBusy(true);
  try {
   const draft={event,tickets,step,nextActions};
   localStorage.setItem(key,JSON.stringify(draft));
   const result=await onSaveDraft?.(payload());
   if(result===false)throw new Error('Save rejected');
   setSaved(draft);baseline.current=JSON.stringify({event,tickets,nextActions});
   if(showSuccess)setControl('saved');
   return true;
  }catch{setControl(failure);return false;}
  finally{setBusy(false);}
 }
 async function saveDraft(){retry.current=saveDraft;await persist(true);}
 async function complete(){
  retry.current=complete;setBusy(true);
  try {const result=await onComplete(payload());if(result===false)throw new Error('Completion rejected');}
  catch{setControl('publishError');}finally{setBusy(false);}
 }
 async function next() {
  if(!form.current.reportValidity())return;
  if(step===1&&!event.name.trim()){setError(tr('Enter an event name.','Introduza o nome do evento.'));return;}
  if(step===2){const message=scheduleError(event,pt);if(message){setError(message);return;}}
  if(step===4&&event.nature!=='invitation'&&tickets.some(t=>!t.name.trim()||Number(t.qty)<1||(event.nature!=='free'&&t.price===''))){setError(tr('Give every ticket a name, a price and a quantity.','Indique nome, preço e quantidade para cada bilhete.'));return;}
  if(step===4&&event.nature!=='invitation'){
   const index=tickets.findIndex(t=>ticketError(t,pt));
   if(index>=0){setExpandedTicket(index);setError(ticketError(tickets[index],pt));return;}
  }
  if(step===5){
   if(busy)return;
   retry.current=next;
   setBusy(true);
   try{
    if(await onCreated?.(payload(true))===false)throw new Error('Creation rejected');
    localStorage.removeItem(key);
    setSaved(null);
    setControl('');
   }catch{setControl('publishError');return;}
   finally{setBusy(false);}
  }
  setStep(s=>s+1);setFurthest(s=>Math.max(s,step+1));
 }
 async function upload(files,gallery=false) {
  const list=Array.from(files||[]); if(!list.length)return;
  if(list.some(f=>!['image/png','image/jpeg'].includes(f.type)||f.size>2*1024*1024)){setError(tr('Choose PNG or JPEG images up to 2MB each.','Escolha imagens PNG ou JPEG até 2MB cada.'));return;}
  if(gallery&&event.gallery.length+list.length>4){setError(tr('Add up to four gallery images.','Adicione até quatro imagens à galeria.'));return;}
  try {const data=await Promise.all(list.map(file=>new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file);})));set(gallery?'gallery':'cover',gallery?[...event.gallery,...data]:data[0]);}catch{setError(tr('Could not read this image.','Não foi possível ler a imagem.'));}
 }
 function applyImport() {
  try {
   let data;
   if(importText.trim().startsWith('{'))data=JSON.parse(importText);
   else data=Object.fromEntries(importText.split('\n').filter(l=>l.includes(':')).map(l=>{const n=l.indexOf(':');return[l.slice(0,n).trim().toLowerCase(),l.slice(n+1).trim()];}));
   const mapped={};for(const k of ['name','tagline','description','date','start','endDate','end','venue','address','city','capacity'])if(data[k]!=null)mapped[k]=String(data[k]);
   if(!Object.keys(mapped).length)throw Error();
   setEvent(e=>({...e,...mapped}));setPopup('');setStep(1);setFurthest(s=>Math.max(s,1));setNotice(tr('Details imported. Review before continuing.','Detalhes importados. Reveja antes de continuar.'));
  }catch{setError(tr('Use JSON or lines such as name: My event, date: 2027-04-24 and venue: Luanda.','Use JSON ou linhas como name: Meu evento, date: 2027-04-24 e venue: Luanda.'));}
 }
 const previewEvent=step===6?{...event,status:'setup-complete'}:event;
 const optional = tr('Optional','Opcional');
 const input = (k,placeholder='',type='text',required=false,extra={}) => EVENT_TEXT_LIMITS[k]?<EventTextInput pt={pt} limit={EVENT_TEXT_LIMITS[k]} value={event[k]} onChange={e=>set(k,e.target.value)} placeholder={placeholder} type={type} required={required} {...extra}/>:<input value={event[k]} onChange={e=>set(k,e.target.value)} placeholder={placeholder} type={type} required={required} {...extra}/>;
 return <OptionalLabel.Provider value={optional}><dialog ref={shell} className="ce-shell" aria-label={tr('Create Event','Criar evento')} onCancel={e=>{e.preventDefault();requestClose();}}>
 <div className="ce-layout ce-options-step" data-step={step}>
  <header className="eo-mobile-header" key={step}><button type="button" className="ce-round" onClick={()=>step===0||step===6?requestClose():setStep(step-1)} aria-label={tr('Back','Voltar')}><EventAsset name="imgVuesaxLinearArrowLeft1"/></button><h2>{step===6?tr('Event setup','Configuração do evento'):eventLabels[step][pt?1:0]}</h2><details onClick={e=>{if(e.target.closest('button'))e.currentTarget.open=false;}} onBlur={e=>{if(e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget))e.currentTarget.open=false;}}><summary className="ce-round" aria-label={tr('More options','Mais opções')}>⋮</summary><div>
  {step<6&&<button type="button" onClick={()=>setControl('save')}>{tr('Save Draft','Guardar rascunho')}</button>}
  <button type="button" onClick={()=>setPopup('preview')}>{tr('View Preview','Pré-visualização')}</button>
  <button type="button" onClick={requestClose}>{tr('Close','Fechar')}</button></div></details></header>
  <aside className="ce-sidebar"><header><button type="button" className="ce-round" onClick={requestClose} aria-label={tr('Back to overview','Voltar à visão geral')}><EventAsset name="imgVuesaxLinearArrowLeft1" /></button><div><h1>{tr('Create Event','Criar evento')}</h1><p>{tr('Overview','Visão geral')} / <b>{tr('Create Event','Criar evento')}</b></p></div></header>
  <nav aria-label={tr('Event setup steps','Etapas do evento')}>{eventLabels.map((row,i)=><button type="button" key={i} className={'ce-step'+(step===i?' selected':'')} onClick={()=>{setStep(i);setError('');}} disabled={i>furthest||step===6||busy} aria-current={step===i?'step':undefined}>{i===2&&step===2?<img className="ce-icon" alt="" src={marker}/>:<EventAsset name={i<furthest||step===6?'imgStepComplete':i===step&&i>0?`imgStep${Math.min(i+1,5)}`:'imgStep1'} />}<span>{i===0?tr('Start Event','Começar evento'):row[pt?1:0]}</span></button>)}</nav></aside>
  <form className="ce-editor" ref={form} onSubmit={e=>{e.preventDefault();next();}}>
   <header className="ce-heading"><h2>{eventLabels[step][pt?1:0]}</h2><p>{eventLabels[step][pt?3:2]}</p></header>
   <div className="ce-content" ref={content}>
   {step===0&&<><div className="ce-start-options">{[
    ['imgVuesaxBoldNote',tr('Start A New Event','Novo evento'),tr('Create a new event from scratch.','Crie um evento do zero.'),''],
    ['imgMaterialIconThemeTemplate',tr('Template','Modelo'),tr('Select an existing event template.','Selecione um modelo de evento.'),'template'],
    ['imgFileUploadIcon',tr('Upload a file','Carregar ficheiro'),tr('Import event details from a file.','Extraia dados de folhas de cálculo e documentos.'),'import']
   ].map(([icon,title,desc,target],i)=><button type="button" key={title} className={i===0?'selected':''} onClick={()=>target?setPopup(target):(setStep(1),setFurthest(s=>Math.max(s,1)))}><EventAsset name={icon}/>{i===0&&<span className="ce-default-tag">{tr('Default','Padrão')}</span>}<strong>{title}</strong><small>{desc}</small></button>)}</div>
   <h3 className="ce-recent-heading">{tr('Recent Events','Eventos recentes')}</h3><div className="ce-mobile-note">{tr('Choose a past event to reuse its details in your new event.','Escolha um evento anterior para reutilizar os seus dados.')}</div><div className="ce-recent-list">{saved&&<button type="button" className="ce-saved-draft" onClick={()=>{setEvent({...emptyEvent,...saved.event});setTickets(saved.tickets?.length?saved.tickets:[newTicket()]);setStep(Math.min(saved.step||1,5));setFurthest(Math.min(saved.step||1,5));}}><EventAsset name="imgVuesaxBoldNote"/><span><strong>{saved.event.name||tr('Untitled event','Evento sem título')}</strong><small>{tr('Saved draft','Rascunho guardado')}</small></span><span className="ce-round"><EventAsset name="imgVuesaxLinearArrowLeft" className="ce-forward-arrow"/></span></button>}{['Luanda Sessions','Namibe Culture Night','Atlantic Food Fest'].map((name,i)=><button type="button" key={name} onClick={()=>{setEvent(e=>({...e,name:name+' '+tr('(copy)','(cópia)'),venue:name==='Luanda Sessions'?'Baía de Luanda':'',city:'Luanda'}));setStep(1);setFurthest(s=>Math.max(s,1));}}><img className="ce-event-thumbnail" src={[luanda,namibe,atlantic][i]} alt=""/><span><strong>{name}</strong><small>{[tr('1 Week Ago','Há 1 semana'),tr('1 Month Ago','Há 1 mês'),tr('4 Months Ago','Há 4 meses')][i]}</small></span><span className="ce-recent-meta"><small><EventAsset name="imgMapPinLineDuotone1"/>Luanda</small><small><EventAsset name={i===0?'imgClockDuotone1':'imgCheckCircleDuotone'}/>{i===0?tr('Pending','Pendente'):tr('Completed','Concluído')}</small></span><span className="ce-round"><EventAsset name="imgVuesaxLinearArrowLeft" className="ce-forward-arrow"/></span></button>)}</div></>}
   {step===1&&<div className="ce-fields"><EventField label={tr('Event Name','Nome do evento')} required>{input('name',tr('Your Event Name','Nome do seu evento'),'text',true)}</EventField><EventField label={tr('Tagline','Slogan')} optional={optional}>{input('tagline','Jams, Vibes, Music')}</EventField>
   <EventField label={tr('Nature Of Event','Natureza do evento')} required><EventDropdown kind="nature" label={tr('Nature Of Event','Natureza do evento')} value={event.nature} onChange={e=>set('nature',e.target.value)}><option value="paid">{tr('Paid tickets','Bilhetes pagos')}</option><option value="free">{tr('Free tickets','Bilhetes gratuitos')}</option><option value="invitation">{tr('Invitation only','Apenas por convite')}</option></EventDropdown></EventField>
   <div className="ce-columns"><EventField label={tr('Category','Categoria')}><EventDropdown kind="category" label={tr('Category','Categoria')} value={event.category} onChange={e=>set('category',e.target.value)}><option value="">{tr('Select Category','Selecione a categoria')}</option>{[['Educative','Educativo'],['Experience','Experiência'],['Sports','Desporto'],['Party','Festa'],['Corporate','Corporativo']].map(([en,pt])=><option key={en} value={en}>{tr(en,pt)}</option>)}</EventDropdown></EventField><EventField label={tr('Privacy','Privacidade')} required><EventDropdown kind="privacy" label={tr('Privacy','Privacidade')} value={event.privacy} onChange={e=>set('privacy',e.target.value)}><option value="public">{tr('Public','Público')}</option><option value="private">{tr('Private','Privado')}</option><option value="unlisted">{tr('Unlisted','Não listado')}</option></EventDropdown></EventField></div>
   <EventField label={tr('Description','Descrição')} optional={optional}><EventTextInput as="textarea" pt={pt} limit={EVENT_TEXT_LIMITS.description} value={event.description} onChange={e=>set('description',e.target.value)} rows={3}/></EventField>
   <label className="ce-client"><input type="checkbox" checked={event.client} onChange={e=>set('client',e.target.checked)}/><span className="ce-switch">{!event.client&&<EventAsset name="imgModeLightStateFalse"/>}</span><span>{tr('I am producing this event for a client','Estou a produzir este evento para um cliente')}<small>{optional}</small></span></label>{event.client&&<EventField label={tr('Client name','Nome do cliente')}>{input('clientName')}</EventField>}</div>}
   {step===2&&<EventSchedule event={event} pt={pt} update={patch=>{setError('');setFurthest(2);setEvent(current=>({...current,...patch}));}}/>}
   {step===3&&<div className="ce-fields ce-venue"><div className="ce-segment">{[['physical','Add Location','Adicionar local'],['online','Online','Online'],['soon','Announcing Soon','Anunciar em breve']].map(([v,en,pt])=><button type="button" key={v} className={event.venueMode===v?'selected':''} onClick={()=>set('venueMode',v)}>{v==='soon'?<><span className="ce-long-mode">{tr(en,pt)}</span><span className="ce-short-mode">{tr('Announcing','Em breve')}</span></>:tr(en,pt)}</button>)}</div>
   {event.venueMode==='physical'?<><EventField label={tr('Address','Morada')} required>{input('address',tr('Enter Event Location Address','Introduza a morada do evento'),'text',true)}</EventField><a className="ce-link" href={'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(event.address||'Luanda')} target="_blank" rel="noreferrer">{tr('Search Location On Map','Pesquisar local no mapa')}</a><EventField label={tr('Venue','Local')} required>{input('venue',tr('Name Of Venue','Nome do local'),'text',true)}</EventField><EventField label={tr('City','Cidade')} optional={optional}>{input('city','Luanda')}</EventField></>:event.venueMode==='online'?<EventField label={tr('Event link','Ligação do evento')} required>{input('url','https://','url',true)}</EventField>:<p className="ce-help">{tr('Guests will see “Venue to be announced”. You can add it later.','Os convidados verão “Local a anunciar”. Pode adicioná-lo mais tarde.')}</p>}
   <EventField label={<>{tr('Capacity','Capacidade')}<i className="eo-help" title={tr('Maximum number of guests','Número máximo de convidados')}>?</i></>} optional={optional}>{input('capacity',tr('1,000 People','1.000 pessoas'),'number',false,{min:1})}</EventField><button type="button" className="ce-link" aria-haspopup="dialog" onClick={()=>setOptions('venue')}><EventAsset name="imgVuesaxLinearSetting5"/>{tr('Advance Venue Options','Opções avançadas do local')}</button></div>}
   {step===4&&<div className="ce-fields">{event.nature==='invitation'?<p className="ce-help">{tr('This is an invitation-only event. Continue to add your event media.','Este evento é apenas por convite. Continue para adicionar imagens.')}</p>:<>{tickets.map((ticket,i)=><article className="ce-ticket" key={ticket.id}><header><button type="button" onClick={()=>setExpandedTicket(expandedTicket===i?null:i)} aria-expanded={expandedTicket===i}><EventAsset name="imgClarityDragHandleLine"/>{tr('Ticket','Bilhete')} {i+1}<EventAsset name="imgVuesaxLinearArrowDown"/></button>{tickets.length>1&&<button type="button" aria-label={tr('Remove ticket','Remover bilhete')+' '+(i+1)} onClick={()=>{setTickets(ts=>ts.filter((_,j)=>j!==i));setExpandedTicket(0);}}><EventAsset name="imgIconamoonClose"/></button>}</header>{expandedTicket===i&&<div className="ce-ticket-body"><EventField label={tr('Ticket Name','Nome do bilhete')} required><EventTextInput pt={pt} limit={80} value={ticket.name} onChange={e=>setTicket(i,'name',e.target.value)} placeholder={tr('General Admission','Entrada geral')} required/></EventField><div className="ce-columns"><EventField label={tr('Price','Preço')}><div className="ce-money"><input type="number" min="0" step="0.01" required value={event.nature==='free'||ticket.type==='free'?0:ticket.price} disabled={event.nature==='free'||ticket.type==='free'} placeholder="0" onChange={e=>setTicket(i,'price',e.target.value)}/><select aria-label={tr('Currency','Moeda')+' *'} required value={ticket.currency} onChange={e=>setTicket(i,'currency',e.target.value)}>{['Kz','USD','EUR'].map(c=><option key={c}>{c}</option>)}</select></div></EventField><EventField label={tr('Quantity','Quantidade')}><input type="number" min="1" step="1" required value={ticket.qty} placeholder="0" onChange={e=>setTicket(i,'qty',e.target.value)}/></EventField></div><div className="ce-columns"><EventField label={tr('Sales Begin','Início das vendas')}><input type="date" value={ticket.salesStart} onChange={e=>setTicket(i,'salesStart',e.target.value)}/></EventField><EventField label={tr('Sales End','Fim das vendas')}><input type="date" min={ticket.salesStart} value={ticket.salesEnd} onChange={e=>setTicket(i,'salesEnd',e.target.value)}/></EventField></div><SalesNotice pt={pt}/><button type="button" className="ce-link" aria-haspopup="dialog" onClick={()=>setOptions(i)}><EventAsset name="imgVuesaxLinearSetting5"/>{tr('Advance Ticket Setup','Configuração avançada do bilhete')}</button></div>}</article>)}<button type="button" className="ce-add-ticket" onClick={()=>{setTickets(ts=>[...ts,newTicket()]);setExpandedTicket(tickets.length);}}><EventAsset name="imgPlus"/>{tr('Add Ticket','Adicionar bilhete')}</button></>}</div>}
   {step===5&&<div className="ce-fields"><EventField label={tr('Cover photo','Foto de capa')}><span className="ce-upload ce-cover-upload" onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();upload(e.dataTransfer.files);}}>{event.cover?<img className="ce-uploaded" src={event.cover} alt={tr('Event cover','Capa do evento')}/>:<><EventAsset name="imgUploadSimpleDuotone"/><strong>{tr('Add Cover Image','Adicionar imagem de capa')}</strong><small>{tr('png or jpeg. Max Size 2MB','png ou jpeg. Tamanho máximo 2MB')}</small></>}<input type="file" accept="image/png,image/jpeg" onChange={e=>upload(e.target.files)} aria-label={tr('Upload cover image','Carregar imagem de capa')}/></span></EventField>{event.cover&&<button type="button" className="ce-link" onClick={()=>set('cover','')}>{tr('Remove cover','Remover capa')}</button>}<EventField label={tr('Gallery','Galeria')}><span className="ce-gallery">{event.gallery.map((src,i)=><span className="ce-gallery-item" key={i}><img src={src} alt={tr('Gallery image','Imagem da galeria')+' '+(i+1)}/><button type="button" aria-label={tr('Remove image','Remover imagem')+' '+(i+1)} onClick={()=>set('gallery',event.gallery.filter((_,j)=>j!==i))}>×</button></span>)}{event.gallery.length<4&&<span className="ce-upload ce-gallery-upload"><EventAsset name="imgUploadSimpleDuotone1"/><input type="file" multiple accept="image/png,image/jpeg" onChange={e=>upload(e.target.files,true)} aria-label={tr('Upload gallery images','Carregar imagens da galeria')}/></span>}</span></EventField></div>}
   {step===6&&<div className="ce-complete"><EventAsset name="imgSealCheckDuotone"/><h3>{tr('Your event is set up','O seu evento está configurado')}</h3><p>{tr('You’re in control. Keep planning your event, budget and team.','Está no controlo. Continue a planear o evento, o orçamento e a equipa.')}</p><div className="ce-next-actions"><h4>{tr('Next steps for your event','Próximos passos para o evento')} <small>{optional}</small></h4>{[tr(`Draft a budget for ${event.capacity?'~'+event.capacity:'your'} guests`,`Criar um orçamento para ${event.capacity?'~'+event.capacity:'os seus'} convidados`),tr('Build a checklist from your event date','Criar uma lista de tarefas a partir da data'),tr('Invite your team','Convidar a equipa')].map((label,i)=><label key={i}><input type="checkbox" checked={nextActions.includes(i)} onChange={()=>setNextActions(a=>a.includes(i)?a.filter(x=>x!==i):[...a,i])}/><span>{label}</span><EventAsset name="imgPlus"/></label>)}</div><div className="ce-complete-buttons"><button type="button" onClick={()=>setPopup('preview')}>{tr('View event','Ver evento')}</button><button type="button" className="ce-primary" onClick={complete}>{guide?tr('Event details','Detalhes do evento'):tr('Return to overview','Voltar à visão geral')}</button></div></div>}
   {error&&<p className="ce-error" role="alert">{error}</p>}
   </div>
   {step<6&&<footer className="ce-footer"><button type="button" onClick={()=>step===0?requestClose():setStep(s=>s-1)}>{tr('Back','Voltar')}</button><span/><button type="button" onClick={()=>setControl('save')}>{tr('Save Draft','Guardar rascunho')}</button><button type="submit" className="ce-primary" disabled={busy}>{step===5?tr('Submit','Submeter'):tr('Continue','Continuar')}</button></footer>}
  </form>
  <section className="ce-preview-panel" aria-label={tr('Event Preview','Pré-visualização do evento')}><EventWave/><header><div><h2>{tr('Event Preview','Pré-visualização')}</h2><div className="ce-segment">{['phone','desktop'].map(v=><button type="button" key={v} className={mode===v?'selected':''} onClick={()=>setMode(v)}>{v==='phone'?tr('Phone','Telemóvel'):'Desktop'}</button>)}</div></div><div className="ce-preview-actions"><button type="button" onClick={()=>setPopup('preview')}><EventAsset name="imgQuillFullscreen"/>{tr('View Full Preview','Ver pré-visualização')}</button><button type="button" className="ce-round" aria-label={tr('Close event creation','Fechar criação do evento')} onClick={requestClose}><EventAsset name="imgIconamoonClose"/></button></div></header><div className="ce-preview-stage"><EventPreview event={previewEvent} tickets={tickets} organization={organization} pt={pt} mode={mode}/></div></section>
 </div>
 {notice&&<div className="ce-toast" role="status">{notice}</div>}
 {popup==='preview'&&<EventPopup title={tr('Event Preview','Pré-visualização do evento')} onClose={()=>setPopup('')}><EventPreview event={previewEvent} tickets={tickets} organization={organization} pt={pt} mode={mode}/></EventPopup>}
 {popup==='template'&&<EventPopup title={tr('Event Template','Modelo de evento')} onClose={()=>setPopup('')} footer={<><button onClick={()=>setPopup('')}>{tr('Back','Voltar')}</button><button className="ce-primary" onClick={()=>{setEvent(e=>({...e,category:template===0?'Party':'Corporate',nature:template===0?'paid':'free'}));setTickets([{...newTicket(),name:template===0?tr('General Admission','Entrada geral'):tr('Registration','Inscrição'),price:template===0?'':'0'}]);setPopup('');setStep(1);setFurthest(s=>Math.max(s,1));}}>{tr('Continue','Continuar')}</button></>}><p className="ce-help">{tr('Select your preferred event template','Selecione o modelo de evento')}</p><div className="ce-templates">{[tr('Ticketed event','Evento com bilhetes'),tr('Free registration','Inscrição gratuita')].map((label,i)=><button key={i} className={template===i?'selected':''} onClick={()=>setTemplate(i)}><span><input type="radio" readOnly checked={template===i} tabIndex={-1}/></span><strong>{label}</strong></button>)}</div></EventPopup>}
 {popup==='import'&&<ExcelImport onClose={()=>setPopup('')} preview={<EventPreview event={previewEvent} tickets={tickets} organization={organization} pt={pt} mode="phone"/>} onImport={data=>{setEvent(e=>({...e,...data.event,importedBudget:data.budget,importedSuppliers:data.suppliers}));if(data.tickets.length)setTickets(data.tickets.map(t=>({...newTicket(),...t})));setPopup('');setStep(1);setFurthest(s=>Math.max(s,1));setNotice('Workbook imported. Review your event details.');}}/>}
 {options!==null&&<EventOptions pt={pt} event={event} ticket={options==='venue'?null:tickets[options]} onClose={()=>setOptions(null)} onApply={values=>{
  if(options==='venue')setEvent(previous=>({...previous,...values}));
  else setTickets(previous=>previous.map((t,index)=>index===options?values:t));
  setError('');setOptions(null);
 }}/>}
 {control&&<EventControlModal kind={control} pt={pt} busy={busy} onClose={()=>setControl('')} onSecondary={control==='close'?onClose:()=>setControl('')} onPrimary={control==='save'?saveDraft:control==='saveError'||control==='publishError'?()=>retry.current?.():()=>setControl('')}/>}
 </dialog></OptionalLabel.Provider>;
}
