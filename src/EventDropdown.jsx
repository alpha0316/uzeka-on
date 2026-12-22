import React, { useEffect, useId, useRef, useState } from 'react';
import categories from './assets/event-dropdowns/categories.png';
import experience from './assets/event-dropdowns/experience.png';
import paid from './assets/event-dropdowns/paid.svg';
import free from './assets/event-dropdowns/free.svg';
import invitation from './assets/event-dropdowns/invitation.svg';
import arrow from './assets/event-dropdowns/arrow.svg';

const natureIcons = { paid, free, invitation };
function OptionIcon({ kind, value }) {
 if (kind === 'nature' && natureIcons[value]) return <span className="ce-option-icon"><img src={natureIcons[value]} alt="" /></span>;
 if (kind !== 'category' || !value) return null;
 return <span className={'ce-category-icon ce-category-' + value.toLowerCase()}><img src={value === 'Experience' ? experience : categories} alt="" /></span>;
}

export default function EventDropdown({ children, value, onChange, kind, label }) {
 const [open, setOpen] = useState(false);
 const [active, setActive] = useState(0);
 const root = useRef(null), trigger = useRef(null), list = useRef(null);
 const id = useId();
 const options = React.Children.toArray(children).filter(React.isValidElement).map(child => ({
  value: child.props.value ?? child.props.children, label: child.props.children
 }));
 const choices = options.filter(option => option.value !== '');
 const selected = options.find(option => option.value === value);
 const close = () => { setOpen(false); trigger.current?.focus(); };
 const choose = option => { onChange({ target: { value: option.value } }); close(); };
 useEffect(() => {
  if (!open) return;
  const away = e => { if (!root.current?.contains(e.target)) setOpen(false); };
  document.addEventListener('pointerdown', away);
  list.current?.focus();
  return () => document.removeEventListener('pointerdown', away);
 }, [open]);
 useEffect(() => { if(open) list.current?.children[active]?.scrollIntoView({block:'nearest'}); }, [active, open]);
 const show = () => { setActive(Math.max(0, choices.findIndex(option => option.value === value))); setOpen(true); };
 const keys = e => {
  if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); }
  else if (e.key === 'Tab') setOpen(false);
  else if (['ArrowDown','ArrowUp','Home','End'].includes(e.key)) {
   e.preventDefault();
   setActive(i => e.key === 'Home' ? 0 : e.key === 'End' ? choices.length - 1 : (i + (e.key === 'ArrowDown' ? 1 : -1) + choices.length) % choices.length);
  } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(choices[active]); }
  else if (e.key.length === 1) {
   const index = choices.findIndex(option => String(option.label).toLowerCase().startsWith(e.key.toLowerCase()));
   if (index >= 0) setActive(index);
  }
 };
 return <span className="ce-dropdown" ref={root}>
  <button ref={trigger} type="button" className={'ce-dropdown-trigger' + (!value ? ' is-placeholder' : '')} aria-label={label} aria-haspopup="listbox" aria-expanded={open} aria-controls={id} onClick={() => open ? setOpen(false) : show()} onKeyDown={e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); show(); } }}>
   <span>{selected?.label || value}</span><span className="ce-dropdown-arrow"><img src={arrow} alt="" /></span>
  </button>
  {open && <span className="cc-pop ce-dropdown-pop">
   <span id={id} ref={list} role="listbox" tabIndex={-1} aria-label={label} aria-activedescendant={id + '-' + active} className="cc-list ce-dropdown-list" onKeyDown={keys}>
    {choices.map((option,i) => <span key={option.value} id={id + '-' + i} role="option" aria-selected={option.value === value} className={'cc-item ce-dropdown-option' + (active === i ? ' active' : '')} onPointerMove={() => setActive(i)} onClick={e => { e.preventDefault(); choose(option); }}>
     <OptionIcon kind={kind} value={option.value}/><span>{option.label}</span>
    </span>)}
   </span>
  </span>}
 </span>;
}
