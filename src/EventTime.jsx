import React, {useId, useLayoutEffect, useRef, useState} from 'react';
import assets from './createEventAssets';

const times = Array.from({length:48}, (_,i)=>String(i>>1).padStart(2,'0')+(i%2?':30':':00'));

function parseTime(text){
 const match=text.trim().match(/^(\d{1,2})(?::?([0-5]\d))?\s*(am|pm)?$/i);
 if(!match)return '';
 let hour=Number(match[1]);
 if(match[3]){
  if(hour<1||hour>12)return '';
  hour=hour%12+(match[3].toLowerCase()==='pm'?12:0);
 }
 if(hour>23)return '';
 return String(hour).padStart(2,'0')+':'+(match[2]||'00');
}

export default function EventTime(props){
 const [touch,setTouch]=useState(()=>window.matchMedia('(pointer: coarse)').matches);
 useLayoutEffect(()=>{
  const media=window.matchMedia('(pointer: coarse)');
  const update=()=>setTouch(media.matches);
  media.addEventListener('change',update);
  return ()=>media.removeEventListener('change',update);
 },[]);
 if(!touch)return <DesktopTime {...props}/>;
 // Use a single system picker so the software keyboard never competes with a list.
 const {label,value='',required=false,onChange}=props;
 return <label className="schedule-pill">
  <img src={assets.imgVuesaxBoldClock} alt=""/>
  <span aria-hidden="true">{value||'hh: mm'}</span>
  <input type="time" aria-label={label} required={required} value={value}
   onChange={e=>onChange(e.target.value)}/>
 </label>;
}

function DesktopTime({label,value='',onChange,pt,required=false}){
 const id=useId(), input=useRef(null), menu=useRef(null);
 const [text,setText]=useState(value), [open,setOpen]=useState(false);
 const [active,setActive]=useState(-1);
 useLayoutEffect(()=>{setText(value)},[value]);
 useLayoutEffect(()=>{
  input.current.setCustomValidity(text&&!parseTime(text)?(pt?'Use uma hora válida, como 17:30.':'Enter a valid time, such as 17:30.'):'');
 },[text,pt]);
 useLayoutEffect(()=>{
  if(!open)return;
  const list=menu.current;
  list.showPopover?.();
  const place=()=>{
   const rect=input.current.parentElement.getBoundingClientRect();
   const below=window.innerHeight-rect.bottom-12, above=rect.top-12;
   const up=below<210&&above>below;
   list.style.width=Math.max(rect.width,144)+'px';
   list.style.maxHeight=Math.min(222,Math.max(44,up?above:below))+'px';
   list.style.left=Math.max(6,Math.min(rect.left,window.innerWidth-list.offsetWidth-6))+'px';
   list.style.top=(up?rect.top-list.offsetHeight-6:rect.bottom+6)+'px';
  };
  place();
  const index=times.findIndex(t=>t>=(value||'09:00'));
  list.scrollTop=Math.max(0,(index<0?47:index)*36-72);
  const away=e=>{if(!list.contains(e.target)&&!input.current.parentElement.contains(e.target))setOpen(false)};
  document.addEventListener('pointerdown',away,true);
  window.addEventListener('scroll',place,true);
  window.addEventListener('resize',place);
  return ()=>{
   document.removeEventListener('pointerdown',away,true);
   window.removeEventListener('scroll',place,true);
   window.removeEventListener('resize',place);
  };
 },[open]);
 function commit(time){
  setText(time);if(time!==value)onChange(time);setActive(-1);setOpen(false);
 }
 function keys(e){
  if(e.key==='Escape'&&open){e.preventDefault();e.stopPropagation();setOpen(false);setActive(-1);}
  if(e.key==='Enter'){
   e.preventDefault();
   const time=open&&active>=0?times[active]:parseTime(text);
   if(time)commit(time);else input.current.reportValidity();
  }
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
   e.preventDefault();
   const current=active>=0?active:times.indexOf(value);
   const next=current<0?18:Math.min(47,Math.max(0,current+(e.key==='ArrowDown'?1:-1)));
   setActive(next);setOpen(true);
   requestAnimationFrame(()=>menu.current?.children[next]?.scrollIntoView({block:'nearest'}));
  }
 }
 return <div className="schedule-pill event-time">
  <img src={assets.imgVuesaxBoldClock} alt=""/>
  <input ref={input} role="combobox" aria-expanded={open} aria-controls={open?id:undefined}
   aria-activedescendant={open&&active>=0?id+'-'+active:undefined} aria-label={label}
   placeholder="hh: mm" autoComplete="off" inputMode="numeric" required={required} value={text}
   onClick={e=>{e.currentTarget.select();setActive(-1);setOpen(true)}}
   onKeyDown={keys} onChange={e=>{
    const raw=e.target.value;
    setText(raw);setActive(-1);setOpen(false);
    if(!raw||parseTime(raw)===raw)onChange(raw);
   }}
   onBlur={()=>{setOpen(false);const time=parseTime(text);if(time)commit(time)}}
  />
  {open&&<div ref={menu} id={id} role="listbox" aria-label={label} popover="manual" className="event-times"
   onPointerDown={e=>e.preventDefault()}>
   {times.map((time,i)=><div role="option" key={time} id={id+'-'+i} aria-selected={time===value}
    className={i===active?'active':''} onClick={()=>commit(time)}>{time}</div>)}
  </div>}
 </div>;
}
