import React, {useEffect, useId, useRef, useState} from 'react';
import assets from './createEventAssets';
import EventTextInput from './EventTextInput';
import wifi from './assets/create-event/facility0.png';
import parking from './assets/create-event/facility1.png';
import security from './assets/create-event/facility2.png';
import bar from './assets/create-event/facility3.png';
import access from './assets/create-event/facility4.png';
import transport from './assets/create-event/facility5.png';

const facilities = [
 ['wifi', wifi, 'Free Wifi', 'Wi-Fi gratuito'],
 ['parking', parking, 'Parking', 'Estacionamento'],
 ['security', security, 'Security', 'Segurança'],
 ['bar', bar, 'Open bar', 'Bar aberto'],
 ['access', access, 'Wheelchair Access', 'Acesso em cadeira de rodas'],
 ['transport', transport, 'Transport', 'Transporte']
];

function orderError(t, pt) {
 if (t.max && Number(t.max)<Number(t.min||1)) return pt?'O máximo deve ser igual ou superior ao mínimo.':'The maximum must be at least the minimum.';
 return '';
}

export function ticketError(t, pt) {
 const limitError=orderError(t,pt);
 if(limitError)return limitError;
 if((t.salesStartTime&&!t.salesStart)||(t.salesEndTime&&!t.salesEnd))return pt?'Escolha uma data para a hora indicada.':'Choose a date for the selected sales time.';
 const start=t.salesStart && t.salesStart+'T'+(t.salesStartTime||'00:00');
 const end=t.salesEnd && t.salesEnd+'T'+(t.salesEndTime||'23:59');
 if(start && end && end<=start)return pt?'As vendas devem terminar depois de começarem.':'Sales must close after they open.';
 const now=new Date(Date.now()+3600000).toISOString().slice(0,16);
 if((end && end<now)||(start && (t.salesStartTime?start<now:t.salesStart<now.slice(0,10))))
  return pt?'Escolha datas de venda que não estejam no passado.':'Choose sales dates that are not in the past.';
 return '';
}

export function SalesNotice({pt}){
 return <div className="eo-notice"><i aria-hidden="true">!</i>{pt?'Horas de Luanda (UTC+1). Não pode guardar um período de vendas passado porque os compradores não poderão comprar bilhetes.':'Times are shown in Luanda time (UTC+1). You can’t save a past sales window because buyers won’t be able to purchase tickets.'}</div>;
}

export default function EventOptions({pt, event, ticket, onApply, onClose}){
 const tr=(en,port)=>pt?port:en;
 const ref=useRef(null), title=useId();
 const [draft,setDraft]=useState(()=>ticket?{...ticket,type:event.nature==='free'?'free':ticket.type||'paid'}:{
  facilities:event.facilities||[], adultsOnly:event.adultsOnly??true, directions:event.directions
 });
 const [error,setError]=useState('');
 const patch=values=>{setDraft(d=>({...d,...values}));setError('');};
 const bind=key=>({value:draft[key]??'',onChange:e=>patch({[key]:e.target.value})});
 useEffect(()=>{
  const previous=document.activeElement, dialog=ref.current;
  dialog.showModal();
  return ()=>{dialog.close();previous?.focus();};
 },[]);
 const optional=<small>{tr('Optional','Opcional')}</small>;
 function apply(e){
  e.preventDefault();
  const reason=ticket&&orderError(draft,pt);
  if(reason){
   setError(reason);
   requestAnimationFrame(()=>ref.current?.querySelector('[role=alert]')?.scrollIntoView({block:'nearest'}));
   return;
  }
  onApply(ticket&&draft.type==='free'?{...draft,price:'0'}:draft);
 }
 function numberField(key,label,help,required=false){
  return <label className="ce-field"><span>{label}{required?<b> *</b>:optional}{help&&<i title={help} aria-label={help}>?</i>}</span>
   <input type="number" min="1" required={required} placeholder="0" {...bind(key)}/>
  </label>;
 }
 return <dialog className={'eo '+(ticket?'eo-ticket':'eo-venue')} ref={ref} aria-labelledby={title}
  onCancel={e=>{e.preventDefault();e.stopPropagation();onClose();}}>
  <form onSubmit={apply}>
   <header><h2 id={title}>{ticket?tr('Advanced Ticket Setup','Configuração avançada do bilhete'):tr('Advanced Venue Options','Opções avançadas do local')}</h2>
    <p>{ticket?tr('Set ticket and order limits','Defina os limites por bilhete e por compra'):tr('Facilities and age','Comodidades e idade')}</p>
    <button type="button" className="ce-round" onClick={onClose} aria-label={tr('Close','Fechar')}><img src={assets.imgIconamoonClose} alt=""/></button>
   </header>
   <div className="eo-content">
    {ticket?<><div className="ce-field"><span>{tr('Ticket Type','Tipo de bilhete')}<b> *</b></span>
     <div className="ce-segment">{['free','paid'].map(type=><button key={type} type="button" disabled={type==='paid'&&event.nature==='free'} aria-pressed={type===draft.type} className={type===draft.type?'selected':''} onClick={()=>patch({type})}>{type==='free'?tr('Free','Grátis'):tr('Paid','Pago')}</button>)}</div>
    </div>
    <div className="eo-numbers">
     {numberField('max',tr('Maximum Tickets Per Order','Máximo de bilhetes por compra'),tr('Limit purchases per order','Limite por compra'))}
     {numberField('participants',tr('People Per Ticket','Pessoas por bilhete'),tr('Guests admitted with one ticket','Pessoas admitidas com um bilhete'),true)}
    </div>
    <details><summary>{tr('More ticket options','Mais opções do bilhete')}</summary>
     {numberField('min',tr('Minimum per order','Mínimo por compra'))}
     <label className="ce-field"><span>{tr('Ticket description','Descrição do bilhete')}{optional}</span><EventTextInput as="textarea" pt={pt} limit={1000} {...bind('description')}/></label>
    </details></>:<>
     <div className="ce-field"><span>{tr('Facilities Available','Comodidades disponíveis')}{optional}</span>
      <div className="eo-grid">{facilities.map(([key,image,en,port])=>{
       const selected=draft.facilities.includes(key);
       return <button key={key} type="button" aria-pressed={selected} onClick={()=>patch({facilities:selected?draft.facilities.filter(v=>v!==key):[...draft.facilities,key]})}>
        <img src={image} alt=""/>{tr(en,port)}
       </button>;
      })}</div>
     </div>
     <button className="eo-age" type="button" role="switch" aria-checked={draft.adultsOnly} onClick={()=>patch({adultsOnly:!draft.adultsOnly})}><i/>{tr('Age Above 18','Maiores de 18 anos')}</button>
     <details><summary>{tr('Arrival instructions & accessibility','Instruções de chegada e acessibilidade')}</summary>
      <label className="ce-field"><span>{tr('Directions','Como chegar')}{optional}</span><EventTextInput as="textarea" pt={pt} limit={1000} {...bind('directions')}/></label>
     </details>
    </>}
    {error&&<div className="ce-error" role="alert">{error}</div>}
   </div>
   <footer><button type="button" onClick={onClose}>{tr('Cancel','Cancelar')}</button><button type="submit">{tr('Done','Concluir')}</button></footer>
  </form>
 </dialog>;
}
