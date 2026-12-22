import React, {useEffect, useRef} from 'react';
import assets from './createEventAssets';

const period = 4800;
const tau = Math.PI * 2;

export default function EventWave() {
 const ref = useRef(null);
 useEffect(() => {
  const canvas = ref.current;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const image = new Image();
  const source = document.createElement('canvas');
  const raster = source.getContext('2d');
  if (!raster) return;
  let frame, scale, amplitude;

  function draw(ms) {
   ctx.clearRect(0, 0, canvas.width, canvas.height);
   const phase = ms / period * tau;
   const strip = Math.round(2 * scale);
   for (let x = 0; x < canvas.width; x += strip) {
    const width = Math.min(strip, canvas.width - x);
    const offset = amplitude * Math.sin(x / (380 * scale) * tau - phase);
    ctx.drawImage(source, x, 0, width, source.height, x, offset, width, source.height);
   }
   frame = requestAnimationFrame(draw);
  }

  function refresh() {
   cancelAnimationFrame(frame);
   const {clientWidth:w, clientHeight:h} = canvas;
   if (!w || !h || document.hidden || !image.naturalWidth) return;
   scale = Math.min(window.devicePixelRatio || 1, 2);
   amplitude = Math.min(14, h * .034) * scale;
   canvas.width = source.width = Math.round(w * scale);
   canvas.height = source.height = Math.round(h * scale);
   // Crop the original artwork once per resize, then animate only the ribbon.
   const fit = Math.max(source.width / image.width, source.height / image.height);
   const width = image.width * fit, height = image.height * fit;
   raster.drawImage(image, (source.width-width)/2, (source.height-height)/2, width, height);
   if (motion.matches) ctx.drawImage(source, 0, 0);
   else frame = requestAnimationFrame(draw);
  }

  image.onload = refresh;
  image.src = assets.imgImage782974;
  const observer = new ResizeObserver(refresh);
  observer.observe(canvas);
  document.addEventListener('visibilitychange', refresh);
  motion.addEventListener('change', refresh);
  return () => {
   cancelAnimationFrame(frame);
   observer.disconnect();
   image.onload = null;
   document.removeEventListener('visibilitychange', refresh);
   motion.removeEventListener('change', refresh);
  };
 }, []);
 return <canvas className="ce-wave" ref={ref} aria-hidden="true"/>;
}
