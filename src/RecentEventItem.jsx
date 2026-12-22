import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

function RecentEventItem({ event, thumbnail, statusIcon, pt, onClick }) {
  const trigger = useRef(null);
  const openTimer = useRef(null);
  const closeTimer = useRef(null);
  const loadTimer = useRef(null);
  const [position, setPosition] = useState(null);
  const [loading, setLoading] = useState(true);
  const place = () => {
    if (!trigger.current) return;
    const rect = trigger.current.getBoundingClientRect();
    const width = Math.min(270, window.innerWidth - 24);
    const right = rect.right + 10;
    setPosition({
      width,
      left: right + width <= window.innerWidth - 12 ? right : Math.max(12, rect.left - width - 10),
      top: Math.max(12, Math.min(rect.top - 12, window.innerHeight - 220))
    });
  };
  const cancelClose = () => window.clearTimeout(closeTimer.current);
  const open = () => {
    cancelClose();
    window.clearTimeout(openTimer.current);
    if (position) return;
    openTimer.current = window.setTimeout(() => {
      place();
      setLoading(true);
      window.clearTimeout(loadTimer.current);
      loadTimer.current = window.setTimeout(() => setLoading(false), 650);
    }, 350);
  };
  const close = () => {
    window.clearTimeout(openTimer.current);
    cancelClose();
    closeTimer.current = window.setTimeout(() => {
      window.clearTimeout(loadTimer.current);
      setPosition(null);
    }, 180);
  };
  const dismiss = () => {
    window.clearTimeout(openTimer.current);
    window.clearTimeout(closeTimer.current);
    window.clearTimeout(loadTimer.current);
    setPosition(null);
  };
  const isOpen = !!position;
  useEffect(() => {
    if (!isOpen) return;
    const onKey = e => { if (e.key === 'Escape') dismiss(); };
    const onMove = () => place();
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onMove);
    window.addEventListener('scroll', onMove, true);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onMove);
      window.removeEventListener('scroll', onMove, true);
    };
  }, [isOpen]);
  useEffect(() => () => {
    window.clearTimeout(openTimer.current);
    window.clearTimeout(closeTimer.current);
    window.clearTimeout(loadTimer.current);
  }, []);
  const left = !event.capacity ? 100 : Math.max(0, Math.min(100, Math.round((1 - event.sold / event.capacity) * 100)));
  const status = event.days < 0 ? (pt ? 'Concluído' : 'Completed') : event.days === 0 ? (pt ? 'Em curso' : 'Happening now') : (pt ? 'Pendente' : 'Pending');
  const date = event.date ? new Date(event.date+'T12:00:00') : new Date();
  if(!event.date)date.setDate(date.getDate() + event.days);
  const dateLabel = date.toLocaleDateString(pt ? 'pt-AO' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  return <>
    <button ref={trigger} className="recent-event" type="button" aria-expanded={isOpen}
      onPointerEnter={e => { if (e.pointerType !== 'touch') open(); }} onPointerLeave={close}
      onFocus={open} onBlur={close} onClick={() => { dismiss(); onClick(); }}>
      <img className="re-thumbnail" src={thumbnail} alt="" /><span>{event.name}</span>{statusIcon}
    </button>
    {position && createPortal(
      <aside className="event-preview" style={position} aria-label={event.name}
        onPointerEnter={cancelClose} onPointerLeave={close}>
        {loading ? <div className="event-preview-skeleton" aria-label={pt ? 'A carregar' : 'Loading'}>
          <div className="preview-skeleton-head"><i className="preview-shimmer" /><div><b className="preview-shimmer" /><b className="preview-shimmer" /></div></div>
          <div className="preview-skeleton-stats"><i className="preview-shimmer" /><i className="preview-shimmer" /></div>
          <b className="preview-shimmer preview-skeleton-bar" />
        </div> : <div className="event-preview-content">
          <div className="event-preview-head"><img src={thumbnail} alt="" /><div><strong>{event.name}</strong><small>{dateLabel}</small></div></div>
          <div className="event-preview-status"><i />{status}</div>
          <div className="event-preview-stats">
            <div><strong>{event.sold.toLocaleString(pt ? 'pt-AO' : 'en-GB')}</strong><small>{pt ? 'Bilhetes vendidos' : 'Tickets sold'}</small></div>
            <div><strong>{left}%</strong><small>{pt ? 'Restantes' : 'Capacity left'}</small></div>
          </div>
          <div className="event-preview-meter" aria-hidden="true"><i style={{ width: (100 - left) + '%' }} /></div>
        </div>}
      </aside>, document.body)}
  </>;
}
export default RecentEventItem;
