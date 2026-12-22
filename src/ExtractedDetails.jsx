import React,{useRef} from 'react';
import nameIcon from './assets/extracted/name.svg';
import sourceIcon from './assets/extracted/source.svg';
import externalIcon from './assets/extracted/external.svg';
import dateIcon from './assets/extracted/date.svg';
import checkIcon from './assets/extracted/check.svg';
import pickIcon from './assets/extracted/pick.svg';
import venueIcon from './assets/extracted/venue.svg';
const icons={name:nameIcon,date:dateIcon,venue:venueIcon};
const labels={name:'Name',date:'Date',venue:'Venue & city',capacity:'Capacity',start:'Start time',description:'Description'};
export default function ExtractedDetails({sheets,setSheets,documentText,onSource}){
 const dateRef=useRef(null);
 const general=sheets.findIndex(s=>s.category==='General');const sheet=sheets[general];
 if(!sheet)return null;
 const index=k=>sheet.mapping.indexOf(k),value=k=>sheet.rows[0]?.[index(k)]??'';
 const mock=k=>sheet.mockColumns?.includes(index(k));
 const update=(key,v)=>setSheets(all=>all.map((s,i)=>i===general?{...s,rows:s.rows.map((r,n)=>n===0?r.map((cell,c)=>c===index(key)?v:cell):r)}:s));
 function source(key){const paragraphs=documentText.split(/\n\s*\n/).filter(Boolean);const match=paragraphs.findIndex(p=>String(value(key)).trim()&&p.includes(String(value(key))));return <button className="ex-source" type="button" onClick={onSource}><img src={sourceIcon} alt=""/><span>{mock(key)?'Sample data':match>=0?'paragraph '+(match+1):'View document'}</span><img src={externalIcon} alt=""/></button>}
 return <section className="ex-details"><h4>WHAT WE READ</h4>{['name','date','venue','capacity','start','description'].filter(k=>index(k)>=0).map(key=>{
 const needsReview=key==='date'&&mock(key);return <article key={key} className={'ex-card'+(needsReview?' ex-review':'')}><div className="ex-label">{icons[key]&&<img src={icons[key]} alt=""/>}<span>{labels[key]}</span><span className={'ex-status'+(needsReview?' ex-warning':'')}>{mock(key)?'Sample · review':'Found'}</span></div>
 {needsReview?<><p>The document does not give an exact date. Review the suggested date before continuing.</p><div className="ex-date-actions"><button type="button" onClick={()=>update('date',value('date'))}>Use {String(value('date'))}<img src={checkIcon} alt=""/></button><button type="button" onClick={()=>{dateRef.current?.focus({preventScroll:true});dateRef.current?.showPicker?.();}}>Pick a date<img src={pickIcon} alt=""/></button><input ref={dateRef} aria-label="Event date" type="date" value={value('date')} onChange={e=>update('date',e.target.value)}/></div></>:<div className="ex-value"><input aria-label={labels[key]} type={key==='date'?'date':key==='start'?'time':'text'} value={String(value(key))} onChange={e=>update(key,e.target.value)}/>{key==='venue'&&index('city')>=0&&<input aria-label="City" value={String(value('city'))} onChange={e=>update('city',e.target.value)}/>}</div>}{source(key)}</article>})}
 {sheets.filter(s=>s.category==='Tickets').map(s=><article className="ex-card ex-tickets" key={s.name}><div className="ex-label"><span>Ticket types</span><span className="ex-status">{s.mockColumns?.length?'Sample data':s.rows.length+' found'}</span></div><p>{s.rows.map(r=>`${r[s.mapping.indexOf('name')]||'Ticket'} Kz ${r[s.mapping.indexOf('price')]||0}`).join(' · ')}</p></article>)}
 </section>;
}
