import React, { useEffect, useRef, useState } from 'react';
import journeyTicket from './assets/journey/ticket-duotone.svg';

const JOURNEY_COPY = {
  en: {
    title: 'From invitation to settlement.',
    intro: 'Follow an event from the first ticket to the final payout.',
    explore: 'Explore The Journey', data: 'See the data', hideData: 'Hide the data',
    pause: 'Pause journey animation', play: 'Play journey animation',
    stages: [
      ['Sell Tickets', 'Guests buy tickets online with local payment options.'],
      ['Scan At The Door', 'Validate tickets as guests arrive, even when venue Wi-Fi drops.'],
      ['Get Paid', 'Track your sales and receive your settlement to a local bank.']
    ],
    lines: [['TICKETS SOLD', 'GUEST INTEREST'], ['CHECK-INS', 'ARRIVALS'], ['PAYOUTS', 'SALES']],
    series: [
      ['Tickets sold', 'Guest interest'],
      ['Validated tickets', 'Guest arrivals'],
      ['Settled payouts', 'Ticket sales']
    ],
    tabLabel: 'Journey stages', illustrative: 'Illustrative journey',
    chart: 'Illustration of the event journey', note: 'Illustrative curves showing the journey from ticket sales to settlement.',
    dates: ['DEC 2025', 'JUN', 'NOV 2026']
  },
  pt: {
    title: 'Do convite ao pagamento.',
    intro: 'Acompanhe um evento do primeiro bilhete ao pagamento final.',
    explore: 'Explore O Percurso', data: 'Ver dados', hideData: 'Ocultar dados',
    pause: 'Pausar animação', play: 'Reproduzir animação',
    stages: [
      ['Vender Bilhetes', 'Os convidados compram bilhetes com opções de pagamento locais.'],
      ['Validar À Porta', 'Valide bilhetes à chegada, mesmo sem Wi-Fi no local.'],
      ['Receber', 'Acompanhe as vendas e receba o pagamento numa conta local.']
    ],
    lines: [['BILHETES VENDIDOS', 'INTERESSE'], ['VALIDAÇÕES', 'CHEGADAS'], ['PAGAMENTOS', 'VENDAS']],
    series: [
      ['Bilhetes vendidos', 'Interesse dos convidados'],
      ['Bilhetes validados', 'Chegadas dos convidados'],
      ['Pagamentos liquidados', 'Vendas de bilhetes']
    ],
    tabLabel: 'Etapas do percurso', illustrative: 'Percurso ilustrativo',
    chart: 'Ilustração do percurso do evento', note: 'Curvas ilustrativas do percurso da venda ao pagamento.',
    dates: ['DEZ 2025', 'JUN', 'NOV 2026']
  }
};

const JOURNEY_DURATION = 6500;
const JOURNEY_CURVES = [
  [[191, 188, 179, 174, 169, 150, 122, 119, 113, 70, 57], [167, 158, 137, 143, 151, 151, 145, 148, 153, 144, 141]],
  [[184, 179, 167, 147, 142, 132, 103, 78, 72, 62, 48], [166, 159, 151, 155, 161, 158, 147, 141, 144, 139, 135]],
  [[190, 187, 182, 173, 162, 143, 115, 89, 67, 48, 36], [166, 163, 157, 151, 150, 147, 151, 144, 139, 137, 132]]
];

// Smooth cubic segments keep the strands continuous at every stage.
function journeyCurve(family, strand, stagePosition, elapsed, pointer = null) {
  const a = Math.floor(stagePosition);
  const b = Math.min(a + 1, 2);
  const blend = stagePosition - a;
  const spread = (strand - 5) / 5;
  const points = JOURNEY_CURVES[a][family].map((y, i) => {
    const x = i / (JOURNEY_CURVES[a][family].length - 1);
    const base = y + (JOURNEY_CURVES[b][family][i] - y) * blend;
    const fan = family === 0 ? 3 + 13 * x + 5 * Math.sin(Math.PI * x) : 5 + 8 * Math.sin(Math.PI * x);
    const px = x * 720;
    let py = base + spread * fan + 1.7 * Math.sin(x * 8 + elapsed * .45 + family) * Math.sin(Math.PI * x);
    if (pointer && pointer.strength > .001) {
      const dx = px - pointer.x, dy = py - pointer.y;
      const influence = Math.exp(-dx * dx / (2 * 90 * 90) - dy * dy / (2 * 55 * 55));
      py += (dy || (strand - 5) * 2 || 3) * influence * .95 * pointer.strength;
    }
    return [px, Math.max(5, Math.min(215, py))];
  });
  let d = 'M' + points[0].join(',');
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)], p1 = points[i], p2 = points[i + 1], p3 = points[Math.min(points.length - 1, i + 2)];
    d += ' C' + [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6,
      p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, ...p2].map(n => n.toFixed(2)).join(',');
  }
  return d;
}

function JourneyWave({ stage, setStage, playing, copy, progressRef }) {
  const paths = useRef([]);
  const pole = useRef(null);
  const pointer = useRef({ x: 0, y: 0, strength: 0 });
  const pointerTarget = useRef({ x: 0, y: 0, strength: 0 });
  const movePointer = event => {
    if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerTarget.current = { x: (event.clientX - rect.left) / rect.width * 720,
      y: (event.clientY - rect.top) / rect.height * 220, strength: 1 };
  };
  const leavePointer = () => { pointerTarget.current.strength = 0; };
  const reveal = useRef(null);
  const state = useRef({ stage: 0, phase: 0, position: 0, elapsed: 0 });
  const control = useRef({ playing, setStage });
  useEffect(() => { control.current = { playing, setStage }; }, [playing, setStage]);
  useEffect(() => {
    if (state.current.stage !== stage) {
      state.current.stage = stage;
      state.current.phase = 0;
    }
  }, [stage]);
  useEffect(() => {
    let frame = 0, last = 0, visible = true;
    const draw = () => {
      const s = state.current;
      for (let family = 0; family < 2; family++) {
        for (let i = 0; i < 11; i++) {
          paths.current[family * 11 + i]?.setAttribute('d', journeyCurve(family, i, s.position, s.elapsed / 1000, pointer.current));
        }
      }
      const x = 30 + s.phase * 660;
      pole.current?.setAttribute('x1', x);
      pole.current?.setAttribute('x2', x);
      reveal.current?.setAttribute('width', x);
      progressRef.current.forEach((el, i) => {
        if (el) el.style.transform = 'scaleX(' + (i === s.stage ? (control.current.playing ? s.phase : 1) : 0) + ')';
      });
    };
    const tick = now => {
      frame = 0;
      if (!visible) return;
      const dt = last ? Math.min(80, now - last) : 0;
      last = now;
      const s = state.current;
      if (control.current.playing) {
        s.elapsed += dt;
        s.phase += dt / JOURNEY_DURATION;
        if (s.phase >= 1) {
          s.phase %= 1;
          s.stage = (s.stage + 1) % 3;
          control.current.setStage(s.stage);
        }
        // Travel forward through the loop, including the transition from the last stage.
        const target = s.stage;
        const delta = target - s.position;
        s.position += delta * Math.min(1, dt / 650);
      }
      const p = pointer.current, target = pointerTarget.current;
      const ease = 1 - Math.exp(-dt / 85);
      p.x += (target.x - p.x) * ease;
      p.y += (target.y - p.y) * ease;
      p.strength += (target.strength - p.strength) * ease;
      if (control.current.playing || p.strength > .001 || target.strength) draw();
      frame = requestAnimationFrame(tick);
    };
    const start = () => { if (!frame && visible) { last = 0; frame = requestAnimationFrame(tick); } };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start(); else { cancelAnimationFrame(frame); frame = 0; last = 0; }
    });
    if (pole.current?.ownerSVGElement) observer.observe(pole.current.ownerSVGElement);
    draw();
    start();
    return () => { cancelAnimationFrame(frame); observer.disconnect(); };
  }, [progressRef]);
  useEffect(() => {
    const s = state.current;
    s.stage = stage;
    if (!playing) {
      s.position = stage;
      s.phase = 0;
      paths.current.forEach((el, i) => el?.setAttribute('d', journeyCurve(Math.floor(i / 11), i % 11, stage, s.elapsed / 1000)));
      pole.current?.setAttribute('x1', 30);
      pole.current?.setAttribute('x2', 30);
      reveal.current?.setAttribute('width', 30);
      progressRef.current.forEach((el, i) => { if (el) el.style.transform = 'scaleX(' + (i === stage ? 1 : 0) + ')'; });
    }
  }, [stage, playing, progressRef]);
  return <div className="journey-chart" role="img" aria-label={copy.chart + ': ' + copy.lines[stage].join(' / ')}>
    <svg viewBox="0 0 720 220" preserveAspectRatio="none" className="journey-wave" aria-hidden="true"
      onPointerMove={movePointer} onPointerLeave={leavePointer} onPointerCancel={leavePointer}>
      <defs>
        <clipPath id="journey-reveal"><rect ref={reveal} width="30" height="220" /></clipPath>
        <linearGradient id="journey-edge-fade">
          <stop offset="0" stopColor="white" stopOpacity="0" />
          <stop offset=".07" stopColor="white" />
          <stop offset=".93" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <mask id="journey-edge-mask"><rect width="720" height="220" fill="url(#journey-edge-fade)" /></mask>
      </defs>
      <line ref={pole} x1="30" x2="30" y1="22" y2="206" stroke="#a9b5b4" strokeOpacity=".45" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      <g fill="none" mask="url(#journey-edge-mask)">
        {Array.from({ length: 22 }, (_, i) => <path key={i} id={'journey-line-' + i} ref={el => { paths.current[i] = el; }}
          stroke={i < 11 ? '#15966f' : '#66736f'} strokeOpacity={i < 11 ? .45 + (i % 4) * .12 : .3 + (i % 4) * .1}
          strokeWidth="1" vectorEffect="non-scaling-stroke" />)}
      </g>
      <g clipPath="url(#journey-reveal)" mask="url(#journey-edge-mask)" fill="none" pointerEvents="none" opacity=".45">
        {Array.from({ length: 11 }, (_, i) => <use key={i} href={'#journey-line-' + i} />)}
      </g>
    </svg>
    <span className="journey-chart-label journey-chart-label-top">{copy.lines[stage][0]}</span>
    <span className="journey-chart-label journey-chart-label-bottom">{copy.lines[stage][1]}</span>
    <div className="journey-chart-dates">{copy.dates.map(d => <span key={d}>{d}</span>)}</div>
  </div>;
}

export default function EventJourney({ lang }) {
  const copy = JOURNEY_COPY[lang] || JOURNEY_COPY.en;
  const [stage, setStage] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const progressRef = useRef([]);
  const tabRefs = useRef([]);
  const selectStage = (index, focus = false) => {
    setPlaying(false);
    setStage(index);
    if (focus) tabRefs.current[index]?.focus();
  };
  const handleTabKey = (event, index) => {
    const next = { ArrowRight: (index + 1) % 3, ArrowLeft: (index + 2) % 3, Home: 0, End: 2 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    selectStage(next, true);
  };

  return <aside className="panel journey-panel">
    <div className="journey-content">
      <header className="journey-header"><h2>{copy.title}</h2><p>{copy.intro}</p></header>
      <div className="journey-heading-row"><h3 className="journey-chart-heading">{copy.explore}</h3>
        <button className="journey-play" type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? copy.pause : copy.play} title={playing ? copy.pause : copy.play}>
          {playing ? 'Ⅱ' : '▶'}</button>
      </div>
      <div className="journey-chart-wrap">
        <JourneyWave stage={stage} setStage={setStage} playing={playing} copy={copy} progressRef={progressRef} />
      </div>
      <div className="journey-stages" role="tablist" aria-label={copy.tabLabel}>
        {copy.stages.map(([name], i) => <button type="button" key={name} role="tab"
          id={'journey-tab-' + i} aria-controls="journey-explanation" aria-selected={stage === i}
          tabIndex={stage === i ? 0 : -1} ref={el => { tabRefs.current[i] = el; }}
          className={stage === i ? 'selected' : ''} onClick={() => selectStage(i)}
          onKeyDown={event => handleTabKey(event, i)}>
          <span className="journey-progress" ref={el => { progressRef.current[i] = el; }} />
          <span className="journey-progress" ref={el => { progressRef.current[i] = el; }} />
          <img src={journeyTicket} alt="" />{name}
        </button>)}
      </div>
      <section className="journey-explanation" id="journey-explanation" role="tabpanel"
        aria-labelledby={'journey-tab-' + stage} tabIndex={0}>
        <h4>{copy.stages[stage][0]}</h4>
        <p>{copy.stages[stage][1]}</p>
      </section>
    </div>
  </aside>;
}
