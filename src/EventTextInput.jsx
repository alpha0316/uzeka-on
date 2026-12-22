import React, {useEffect, useId, useRef} from 'react';
export const EVENT_TEXT_LIMITS={name:120,tagline:160,description:5000,clientName:120,address:250,venue:150,city:100,url:2048,directions:1000};
export default function EventTextInput({as:Tag='input',limit=120,value='',pt=false,...props}) {
 const ref=useRef(null), id=useId(), count=String(value).length;
 useEffect(()=>{ref.current?.setCustomValidity(count>limit?(pt?'Reduza o texto para '+limit+' caracteres.':'Shorten this text to '+limit+' characters.'):'');},[count,limit,pt]);
 return <span className={'ce-limited '+(Tag==='textarea'?'is-multiline':'')}>
 <Tag {...props} ref={ref} value={value} maxLength={limit} aria-describedby={id} onChange={e=>props.onChange?.(e)}/>
 <span className={'ce-character-meter'+(count>=limit?' at-limit':count>=limit*.9?' near-limit':'')} tabIndex={0} role="img" aria-label={count+' / '+limit+(pt?' caracteres':' characters')} style={{'--character-progress':Math.min(100,count/limit*100)+'%'}}>
 <span className="ce-character-ring" aria-hidden="true"/>
 <span className="ce-character-tooltip" role="tooltip" id={id}>{count} / {limit}</span>
 </span></span>;
}
