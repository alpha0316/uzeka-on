import EventTime from './EventTime';
import React from 'react';
import EventDropdown from './EventDropdown';
import assets from './createEventAssets';
import add from './assets/create-event/BoldAddCircle.svg';
import tick from './assets/create-event/BoldTickCircle.svg';
import refresh from './assets/create-event/LinearRefresh2.svg';

const frequencies = {
 once: ['Once','Uma vez'],
 daily: ['Daily','Diariamente'],
 weekly: ['Weekly','Semanalmente'],
 monthly: ['Monthly','Mensalmente'],
 weekdays: ['Weekdays ( Monday - Friday )','Dias úteis (segunda a sexta)'],
 custom: ['Custom','Personalizado']
};

export function scheduleError(event, pt) {
 if(event.frequency==='custom'){
  let previous=event.date;
  for(const day of event.extraDates || []){
   if(day.date<=previous) return pt?'Escolha uma data posterior para cada dia.':'Each day must be later than the previous day.';
   previous=day.date;
  }
 } else {
  if(event.frequency==='weekdays' && [0,6].includes(new Date(event.date+'T12:00').getDay()))
   return pt?'Escolha um dia útil para começar.':'Choose a Monday to Friday start date.';
  if(event.endDate+'T'+event.end<=event.date+'T'+event.start)
   return pt?'O fim deve ser depois do início.':'The end must be after the start.';
 }
 return '';
}

export function schedulePreview(event,pt){
 const {frequency,extraDates=[]}=event;
 if(!frequency||frequency==='once')return '';
 if(frequency!=='custom')return frequencies[frequency]?.[Number(pt)] || '';
 return extraDates.filter(day=>day.date).map(day=>new Date(day.date+'T12:00').toLocaleDateString(pt?'pt-PT':'en-GB',{day:'numeric',month:'short',year:'numeric'})+' · '+day.start).join(' / ');
}

function openCalendar(e){
 // Touch browsers already open their native picker on tap.
 if(window.matchMedia('(pointer: coarse)').matches || !e.currentTarget.showPicker)return;
 try{
  e.currentTarget.showPicker();
  e.preventDefault();
 }catch{/* Leave native activation available. */}
}

function DatePair({label,date,time,onDate,onTime,min,remove,pt}){
 return <div className="ce-field">
  <span>{label}<b> *</b>{remove&&<button type="button" className="schedule-remove" onClick={remove} aria-label={(pt?'Remover ':'Remove ')+label}>×</button>}</span>
  <div className="ce-datetime">
   <label className="schedule-pill">
    <img alt="" src={assets.imgVuesaxBoldCalendar}/>
    <span aria-hidden="true">{date?date.split('-').reverse().join('/'):'dd/mm/yyyy'}</span>
    <input type="date" required min={min} value={date} aria-label={label+' · '+(pt?'Data':'Date')}
     onClick={openCalendar}
     onChange={e=>onDate(e.target.value)}/>
   </label>
   <EventTime required pt={pt} label={label+' · '+(pt?'Hora':'Time')} value={time} onChange={onTime}/>
  </div>
 </div>;
}

function RepeatSummary({event,pt}){
 const {frequency,date,start}=event;
 const day=date?new Date(date+'T12:00'):null;
 const n=day?.getDate();
 const suffix=n>=11&&n<=13?'th':({1:'st',2:'nd',3:'rd'}[n%10]||'th');
 const formatted=day && (pt?day.toLocaleDateString('pt-PT',{dateStyle:'full'}):
  day.toLocaleDateString('en-GB',{weekday:'long'})+', '+n+suffix+' '+day.toLocaleDateString('en-GB',{month:'long',year:'numeric'}));
 const time=start && (pt?start:new Date('2000-01-01T'+start).toLocaleTimeString('en-US',{hour:'numeric',minute:start.endsWith(':00')?undefined:'2-digit'}));
 const cadence=frequency==='weekdays'?(pt?'nos dias úteis':'on weekdays'):schedulePreview(event,pt).toLowerCase();
 return <div className="schedule-summary"><img src={refresh} alt=""/><span>
  {pt?'O evento ocorre ':'Event happens '}{cadence}{day&&<>{pt?' a partir de ':' from '}<strong>{formatted}</strong>{time&&<>{pt?' às ':' at '}<strong>{time}</strong></>}</>}
 </span></div>;
}

export default function EventSchedule({event,update,pt}){
 const {frequency,date,start,endDate,end,extraDates=[],sameTime=true}=event;
 const custom=frequency==='custom', label=pt?'Frequência':'Frequency';
 const changeTime=start=>update({start,...(sameTime?{extraDates:extraDates.map(day=>({...day,start}))}:{})});
 const changeDay=(index,patch)=>update({extraDates:extraDates.map((day,i)=>i===index?{...day,...patch}:day)});
 return <div className="ce-fields ce-schedule">
  <div className="ce-field ce-date-fields"><span>{label}<b> *</b></span>
   <EventDropdown kind="frequency" label={label} value={frequency} onChange={e=>update({frequency:e.target.value})}>
    {Object.entries(frequencies).map(([value,names])=><option key={value} value={value}>{names[Number(pt)]}</option>)}
   </EventDropdown>
  </div>
  <DatePair pt={pt} label={custom?(pt?'Dia 1':'Day 1'):(pt?'Data e hora de início':'Start date and time')} date={date} time={start}
   onDate={date=>update({date})} onTime={changeTime}/>
  {custom?<>{extraDates.map((day,i)=><DatePair key={i} pt={pt} label={(pt?'Dia ':'Day ')+(i+2)} date={day.date} time={day.start}
   min={i?extraDates[i-1].date:date} onDate={date=>changeDay(i,{date})} onTime={sameTime?changeTime:start=>changeDay(i,{start})}
   remove={()=>update({extraDates:extraDates.filter((_,j)=>j!==i)})}/>)}
   <div className="schedule-actions">
    <button type="button" onClick={()=>update({extraDates:[...extraDates,{date:'',start:sameTime?start:''}]})}><img src={add} alt=""/>{pt?'Adicionar data e hora':'Add Date And Time'}</button>
    <button type="button" aria-pressed={sameTime} onClick={()=>update({sameTime:!sameTime,extraDates:sameTime?extraDates:extraDates.map(day=>({...day,start}))})}>{sameTime?<img src={tick} alt=""/>:<i/>}{pt?'Usar a mesma hora para todas as datas':'Use Same Time For All Dates'}</button>
   </div>
  </>:<>
   <DatePair pt={pt} label={pt?'Data e hora de fim':'End date and time'} date={endDate} time={end} min={date} onDate={endDate=>update({endDate})} onTime={end=>update({end})}/>
   {frequency!=='once'&&<RepeatSummary event={event} pt={pt}/>}
  </>}
 </div>;
}
