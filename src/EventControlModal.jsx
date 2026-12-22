import React, {useEffect,useId,useRef} from 'react';
import errorIcon from './assets/event-controls/error.svg';
import saveIcon from './assets/event-controls/save.svg';
import successIcon from './assets/event-controls/success.svg';
import assets from './createEventAssets';
const copy={
 close:['Close Create Event?','Fechar criação do evento?','Unsaved changes will be lost if you close this page.','As alterações não guardadas serão perdidas se fechar esta página.','Discard','Descartar','Keep editing','Continuar a editar'],
 save:['Save as draft?','Guardar como rascunho?','You can finish your event later. It won’t be published.','Pode terminar o evento mais tarde. Não será publicado.','Cancel','Cancelar','Save draft','Guardar rascunho'],
 saved:['Draft saved','Rascunho guardado','You can reopen your draft from Recent Events.','Pode reabrir o rascunho nos Eventos recentes.',null,null,'Keep editing','Continuar a editar'],
 saveError:['Couldn’t save draft','Não foi possível guardar','Your changes are still here. Try saving again.','As suas alterações continuam aqui. Tente guardar novamente.','Cancel','Cancelar','Try again','Tentar novamente'],
 publishError:['Couldn’t publish event','Não foi possível publicar','Your event wasn’t published. Try again when you’re ready.','O evento não foi publicado. Tente novamente quando estiver pronto.','Cancel','Cancelar','Try again','Tentar novamente']
};
export default function EventControlModal({kind,pt,onClose,onPrimary,onSecondary,busy}) {
 const ref=useRef(null), title=useId(), description=useId(), c=copy[kind], offset=pt?1:0;
 useEffect(()=>{const prev=document.activeElement;ref.current.showModal();ref.current.querySelector('.ce-control-primary')?.focus();return()=>prev?.isConnected&&prev.focus?.();},[]);
 return <dialog ref={ref} className="ce-control-modal" aria-labelledby={title} aria-describedby={description} aria-busy={busy} onCancel={e=>{e.preventDefault();e.stopPropagation();if(!busy)onClose();}}>
 <button type="button" className="ce-control-close" aria-label={pt?'Fechar':'Close'} disabled={busy} onClick={onClose}><img src={assets.imgIconamoonClose} alt=""/></button>
 <div className={'ce-control-icon '+(kind==='save'||kind==='saved'?'':'is-error')}><img src={kind==='save'?saveIcon:kind==='saved'?successIcon:errorIcon} alt=""/></div>
 <h2 id={title}>{c[offset]}</h2><p id={description}>{c[2+offset]}</p>
 <footer>{c[4]&&<button type="button" className="ce-control-secondary" disabled={busy} onClick={onSecondary||onClose}>{c[4+offset]}</button>}<button type="button" className="ce-control-primary" autoFocus disabled={busy} onClick={onPrimary}>{busy?(pt?'A guardar…':'Saving…'):c[6+offset]}</button></footer>
 </dialog>;
}
