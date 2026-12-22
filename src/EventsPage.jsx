import { SalesNotice, ticketError } from './EventOptions';
import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import * as art from './eventsAssets';
import MobileEventPreview from './MobileEventPreview';

import uzekaMark from './assets/verify-panel-mark.svg';
import festival from './assets/recent-events/festival.svg';
import luanda from './assets/recent-events/luanda.svg';
import atlantic from './assets/recent-events/atlantic.svg';
import jazz from './assets/recent-events/jazz.svg';
import namibe from './assets/recent-events/namibe.svg';
import museu from './assets/recent-events/museu.svg';

const covers = { festival, luanda, atlantic, jazz, namibe, museu };
const states = {
  sale: ['On Sale', 'À venda'],
  paused: ['Paused', 'Em pausa'],
  draft: ['Draft', 'Rascunho'],
  done: ['Completed', 'Concluído'],
  cancelled: ['Cancelled', 'Cancelado'],
};
const tabs = [
  'Overview',
  'Tickets',
  'Budget',
  'Suppliers',
  'Services',
  'Finance',
  'Caixa',
  'Team',
  'Tasks',
  'Door',
  'Settings',
];
const tabsPt = [
  'Visão geral',
  'Bilhetes',
  'Orçamento',
  'Fornecedores',
  'Serviços',
  'Finanças',
  'Caixa',
  'Equipa',
  'Tarefas',
  'Porta',
  'Definições',
];
const num = (n) => Number(n).toLocaleString('en-US');
const money = (n) => 'Kz ' + (n >= 1e6 ? (n / 1e6).toFixed(2) + 'M' : num(n));
const sum = (rows, key) => rows.reduce((s, r) => s + Number(r[key] || 0), 0);
const tickets = (rows) =>
  rows.map(([name, qty, sold, price, status = 'sale'], i) => ({
    id: i,
    name,
    qty,
    sold,
    price,
    status,
    revenue: price * sold,
  }));
const examples = [
  [
    'festival',
    'Festival de Luanda 2027',
    '2026-12-19',
    '12:16',
    'Cine Atlântico',
    'sale',
    574,
    tickets([
      ['General Access', 900, 441, 10000],
      ['VIP', 300, 212, 25000],
      ['Antecipado', 250, 141, 7500, 'paused'],
    ]),
  ],
  [
    'luanda',
    'Luanda Sessions',
    '2027-04-17',
    '19:00',
    'Palácio de Ferro',
    'sale',
    0,
    tickets([['General Access', 600, 426, 8000]]),
  ],
  [
    'atlantic',
    'Atlantic Food Fest',
    '2027-04-24',
    '12:00',
    'Ilha de Luanda',
    'paused',
    0,
    tickets([['General Access', 800, 218, 7050, 'paused']]),
  ],
  [
    'jazz',
    'Noite de Jazz',
    '2027-05-08',
    '20:30',
    'Casa 70',
    'draft',
    0,
    tickets([['General Access', 280, 0, 5000, 'draft']]),
  ],
  [
    'namibe',
    'Namibe Culture Night',
    '2027-03-20',
    '18:00',
    'Centro Cultural',
    'done',
    0,
    tickets([['General Access', 650, 612, 7000, 'done']]),
  ],
  [
    'museu',
    'Domingo no Museu',
    '2027-03-14',
    '15:00',
    'Museu da Moeda',
    'cancelled',
    0,
    tickets([['General Access', 160, 0, 0, 'cancelled']]),
  ],
].map(([id, name, date, start, venue, status, checked, tickets]) => ({
  id,
  name,
  date,
  start,
  venue,
  status,
  checked,
  tickets,
  cover: covers[id],
  city: id === 'namibe' ? 'Namibe' : 'Luanda',
  sample: true,
}));
function normalize(e) {
  const rows = (e.tickets || []).map((t, i) => ({
    ...t,
    id: t.id ?? i,
    status: t.status || 'draft',
    sold: t.sold || 0,
    // Editing the current price must not reprice tickets already sold.
    revenue: t.revenue ?? ((t.sold || 0) * t.price || 0),
  }));
  return {
    ...e,
    tickets: rows,
    status: states[e.status] ? e.status : 'draft',
    sold: sum(rows, 'sold'),
    qty: sum(rows, 'qty'),
    revenue: sum(rows, 'revenue'),
  };
}
const icon = (name, size = 14) => <img src={art[name]} width={size} height={size} alt="" />;
const dateLabel = (date, pt) =>
  date && !isNaN(Date.parse(date + 'T12:00:00'))
    ? new Date(date + 'T12:00:00').toLocaleDateString(pt ? 'pt-PT' : 'en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : '—';
function Chip({ row, pt }) {
  return <span className={'ev-chip ' + row.status}>{states[row.status][+pt]}</span>;
}
function Summary({ rows, pt, types = false, checks }) {
  const tr = (a, b) => (pt ? b : a);
  const count = (k) => rows.filter((r) => r.status === k).length;
  const sold = sum(rows, 'sold');
  const stats = [
    [
      types ? tr('Ticket types', 'Tipos de bilhete') : tr('Upcoming events', 'Próximos eventos'),
      types ? rows.length : count('sale') + count('paused'),
      <small>
        {count('sale')} {tr('on sale', 'à venda')} · {count('paused')} {tr('paused', 'em pausa')}
      </small>,
    ],
    [tr('Tickets sold', 'Bilhetes vendidos'), num(sold)],
    [tr('Ticket revenue', 'Receita de bilhetes'), money(sum(rows, 'revenue'))],
    types
      ? [tr('Unsold tickets', 'Por vender'), num(sum(rows, 'qty') - sold)]
      : [
          'Check-ins',
          num(checks ?? sum(rows, 'checked')),
          rows.some((e) => e.sample) && (
            <span className="ev-faces">
              {[0, 1, 2].map((i) => (
                <img key={i} src={art['Frame214722661' + i]} alt="" />
              ))}
            </span>
          ),
        ],
  ];
  return (
    <div className="ev-stats">
      {stats.map(([label, value, end], i) => (
        <div key={label}>
          <span>{label}</span>
          <div>
            <b>{value}</b>
            {end}
            {!types && rows.length === 6 && rows.every((e) => e.sample) && (i === 1 || i === 2) && (
              <em>↑ (+25%)</em>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
function Select({ value, change, options, label, calendar }) {
  return (
    <label className="ev-select">
      {options[value]}
      {icon(calendar ? 'CalendarPlusDuotone' : 'VuesaxLinearArrowDown', 14)}
      <select aria-label={label} value={value} onChange={(e) => change(e.target.value)}>
        {Object.entries(options).map(([k, v]) => (
          <option key={k} value={k}>
            {v}
          </option>
        ))}
      </select>
    </label>
  );
}
function Listing({ rows, pt, types = false, open }) {
  const tr = (a, b) => (pt ? b : a);
  const [query, setQuery] = useState(''),
    [status, setStatus] = useState('all'),
    [month, setMonth] = useState('all'),
    [sort, setSort] = useState('default'),
    [page, setPage] = useState(0),
    [chosen, choose] = useState([]);
  const filter = (fn) => (v) => {
    fn(v);
    setPage(0);
    choose([]);
  };
  const months = [...new Set(rows.map((e) => e.date?.slice(0, 7)).filter(Boolean))].sort();
  const found = rows.filter(
    (e) =>
      (status === 'all' || status === e.status) &&
      (month === 'all' || e.date?.startsWith(month)) &&
      [e.name, e.venue, e.city].join(' ').toLowerCase().includes(query.trim().toLowerCase()),
  );
  if (sort !== 'default')
    found.sort((a, b) =>
      sort === 'name'
        ? a.name.localeCompare(b.name)
        : sort === 'date'
          ? String(a.date).localeCompare(b.date)
          : b[sort] - a[sort],
    );
  const total = found.length,
    offset = Math.min(page, Math.max(0, Math.ceil(total / 6) - 1)) * 6,
    visible = found.slice(offset, offset + 6);
  const all = visible.length > 0 && visible.every((e) => chosen.includes(e.id));
  const title = types ? tr('ticket types', 'tipos de bilhete') : tr('events', 'eventos');
  const sold = tr('Tickets sold', 'Bilhetes vendidos'),
    revenue = tr('Revenue', 'Receita'),
    dates = tr('All dates', 'Todas as datas');
  const headers = types
    ? [tr('Ticket type', 'Tipo de bilhete'), tr('Unit price', 'Preço unitário'), tr('Unsold', 'Por vender')]
    : [tr('Event name', 'Evento'), tr('Date', 'Data'), tr('Venue', 'Local')];
  headers.push(tr('Status', 'Estado'), sold, revenue, tr('Action', 'Ação'));
  const search = types
    ? tr('Search by ticket type', 'Pesquisar por bilhete')
    : tr('Search by event or venue', 'Pesquisar evento ou local');
  return (
    <section className="ev-list">
      <div className="ev-tools">
        <label className="ev-search">
          {icon('VuesaxLinearSearchNormal', 16)}
          <input
            type="search"
            placeholder={search}
            aria-label={search}
            value={query}
            onChange={(e) => filter(setQuery)(e.target.value)}
          />
        </label>
        <label className="ev-select ev-sort" title={tr('Sort', 'Ordenar')}>
          {icon('VuesaxLinearSort', 16)}
          <select
            value={sort}
            aria-label={tr('Sort', 'Ordenar')}
            onChange={(e) => filter(setSort)(e.target.value)}
          >
            <option value="default">{tr('Default order', 'Ordem inicial')}</option>
            <option value="name">A–Z</option>
            {!types && <option value="date">{headers[1]}</option>}
            <option value="sold">{sold}</option>
            <option value="revenue">{revenue}</option>
          </select>
        </label>
        <Select
          value={status}
          change={filter(setStatus)}
          label={headers[3]}
          options={{
            all: tr('All statuses', 'Todos os estados'),
            ...Object.fromEntries(Object.entries(states).map(([k, v]) => [k, v[+pt]])),
          }}
        />
        {!types && (
          <Select
            calendar
            value={month}
            change={filter(setMonth)}
            label={dates}
            options={{
              all: dates,
              ...Object.fromEntries(
                months.map((m) => [
                  m,
                  new Date(m + '-01T12:00').toLocaleDateString(pt ? 'pt-PT' : 'en-GB', {
                    month: 'short',
                    year: 'numeric',
                  }),
                ]),
              ),
            }}
          />
        )}
        <span>
          {chosen.length
            ? chosen.length + tr(' selected', ' selecionados')
            : total + ' ' + (types ? title : tr('results', 'resultados'))}
        </span>
      </div>
      <div className="ev-scroll">
        <table>
          <colgroup>
            {(types ? [4, 18, 14, 10, 13, 14, 14, 13] : [4, 17.5, 13.5, 14.5, 9.5, 13.5, 13.5, 14]).map(
              (w, i) => (
                <col key={i} style={{ width: w + '%' }} />
              ),
            )}
          </colgroup>
          <thead>
            <tr>
              <th>
                <input
                  type="checkbox"
                  aria-label={tr('Select all', 'Selecionar tudo')}
                  checked={all}
                  onChange={() => choose(all ? [] : visible.map((e) => e.id))}
                />
              </th>
              {headers.map((h, i) => (
                <th key={i}>
                  {!types &&
                    icon(
                      [
                        'FolderOpenDuotone',
                        'CalendarPlus',
                        'CalendarXDuotone',
                        'VuesaxBoldTickCircle',
                        'CalendarPlus',
                        'CalendarPlus',
                        'PlusCircleDuotone',
                      ][i],
                    )}
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.map((r, i) => {
              const edit = types || r.status === 'draft';
              return (
                <tr key={r.id} onClick={() => open(r)} className={chosen.includes(r.id) ? 'chosen' : ''}>
                  <td onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      aria-label={r.name}
                      checked={chosen.includes(r.id)}
                      onChange={(e) =>
                        choose(e.target.checked ? [...chosen, r.id] : chosen.filter((k) => k !== r.id))
                      }
                    />
                  </td>
                  <td>
                    <button className="ev-name">
                      {!types && <img src={r.cover || art.CalendarCheck} alt="" />}
                      <b>
                        {r.name || tr('Untitled', 'Sem título')}
                        {!types && edit && <small>{tr('Not published', 'Não publicado')}</small>}
                      </b>
                    </button>
                  </td>
                  <td>
                    <b>{types ? money(r.price) : dateLabel(r.date, pt)}</b>
                    {!types && r.start && <small>{r.start} WAT</small>}
                  </td>
                  <td>{types ? num(r.qty - r.sold) : r.venue || '—'}</td>
                  <td>
                    <Chip row={r} pt={pt} />
                  </td>
                  <td>
                    <b>
                      {num(r.sold)} / {num(r.qty)}
                    </b>
                    <div className="ev-track">
                      <i
                        style={{
                          width: Math.min(100, (r.sold / (r.qty || 1)) * 100) + '%',
                          background: ['#2160da', '#7138e4', '#916000', '#678', '#008752'][
                            rows.indexOf(r) % 5
                          ],
                        }}
                      />
                    </div>
                  </td>
                  <td>
                    <b>{r.revenue ? money(r.revenue) : '—'}</b>
                  </td>
                  <td>
                    <button
                      onClick={(ev) => {
                        ev.stopPropagation();
                        open(r, types);
                      }}
                      className={'ev-action ' + (edit ? 'edit' : '')}
                    >
                      {icon(edit ? 'PencilLine' : 'EyeDuotone', 16)}
                      {edit ? tr('Edit', 'Editar') : tr('View', 'Ver')}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {!total && <p className="ev-empty">{tr('No matches', 'Sem resultados')}</p>}
      <footer>
        {tr('Showing', 'A mostrar')} {total ? offset + 1 : 0}–{offset + visible.length} {tr('of', 'de')}{' '}
        {total} {title}
        <button
          disabled={!offset}
          aria-label={tr('Previous', 'Anterior')}
          onClick={() => setPage(offset / 6 - 1)}
        >
          {icon('Previous', 15)}
        </button>
        <b>{offset / 6 + 1}</b>
        <button
          disabled={offset + 6 >= total}
          aria-label={tr('Next', 'Seguinte')}
          onClick={() => setPage(offset / 6 + 1)}
        >
          {icon('Next', 15)}
        </button>
      </footer>
    </section>
  );
}

function Week({ pt, compact = false }) {
  return (
    <section className="ev-card">
      <h3>{pt ? 'VENDAS DESTA SEMANA' : 'SALES THIS WEEK'}</h3>
      <div className="ev-week">
        {Array.from({ length: 7 }, (_, i) => (
          <span key={i}>
            {15 + i}
            {pt ? '' : i === 6 ? 'ST' : 'TH'}
          </span>
        ))}
        <img src={art.Vector21} alt="" />
        <img src={art.Vector20} alt="" />
        <img src={art.Ellipse1596} hidden={compact} alt="" />
      </div>
    </section>
  );
}
function Timeline({ pt, fixedTab, completed, toggleTask, navigate, setupPayment, payment }) {
  const [selected, change] = useState(0);
  const tab = fixedTab ?? selected;
  const labels = pt
    ? ['Atividades', 'Tarefas', 'Atenção', 'Equipa']
    : ['Activities', 'Tasks Due', 'Attention', 'Team'];
  const entries = [
    [
      [
        'Don Diego',
        pt ? 'Ana marcou Som e luz como pago' : 'Ana marked Som e luz as paid',
        pt ? 'Há 2 horas' : '2 hours ago',
        'CheckCircleDuotone1',
      ],
      [
        pt ? 'Sistema' : 'System',
        pt ? '12 bilhetes vendidos' : '12 tickets sold',
        pt ? 'Há 4 horas' : '4 hours ago',
        'TicketDuotone',
        uzekaMark,
      ],
      [
        pt ? 'Sistema' : 'System',
        pt ? 'Adicionou 1 400 pulseiras dos Serviços' : 'You added 1,400 wristbands from Services',
        pt ? 'Ontem' : 'Yesterday',
        'FolderOpenDuotone',
        uzekaMark,
      ],
      [
        'José Diego',
        pt ? 'José recebeu a função de porta' : 'José was given the Door role',
        pt ? 'Ontem' : 'Yesterday',
        'Plus',
        art.Frame1000005476,
      ],
    ],
    [
      [pt ? 'Confirmar equipa de palco' : 'Confirm stage crew', 'Ana', pt ? 'Hoje' : 'Today'],
      [
        pt ? 'Preparar equipa da porta' : 'Brief door staff',
        pt ? 'sem responsável' : 'unassigned',
        pt ? '2 abr' : '2 Apr',
      ],
      [pt ? 'Imprimir pulseiras' : 'Print wristbands', 'Prince', pt ? 'Amanhã' : 'Tomorrow'],
    ],
    [
      [
        pt ? 'Sem método de pagamento' : 'No payment method set',
        pt
          ? 'Pode vender, mas não receberá o pagamento após o evento.'
          : 'You can sell, but nothing can settle after the event.',
        pt ? 'Configurar' : 'Set up',
        setupPayment,
      ],
      [
        pt ? '2 despesas acima do orçamento' : '2 budget lines over plan',
        'Som e luz +Kz 340,000 • Segurança +Kz 120,000',
        pt ? 'Rever' : 'Review',
        () => navigate(2),
      ],
      [
        pt ? 'Catering Ndalu ainda não confirmou' : 'Catering Ndalu hasn’t confirmed',
        pt ? 'Proposta enviada há 8 dias · Kz 1,200,000' : 'Quote sent 8 days ago • Kz 1,200,000',
        pt ? 'Contactar' : 'Chase',
        () => navigate(3),
      ],
    ],
    [
      ['José Diego', pt ? 'Porta' : 'Door'],
      ['Ben Anyan', 'Admin'],
      ['Ana Manuel', pt ? 'Produção' : 'Production'],
    ],
  ];
  return (
    <section className="ev-card ev-timeline">
      {fixedTab == null && (
        <h3>
          {pt ? 'Histórico de atividade' : 'Activity Timeline'}
          <span>
            {labels.map((t, i) => (
              <button key={t} aria-pressed={i === tab} onClick={() => change(i)}>
                {t}
              </button>
            ))}
          </span>
        </h3>
      )}
      {tab === 1
        ? entries[1].map(([name, owner, date], i) => (
            <button key={name} className="ev-task" aria-pressed={completed[i]} onClick={() => toggleTask(i)}>
              {completed[i] ? icon('TaskDone', 20) : <span className="ev-unchecked" />}
              <span>
                <b>{name}</b>
                {date} • {owner}
              </span>
              <span className="ev-files">{icon('AttachFile', 12)} 1</span>
              <i style={{ backgroundImage: `url("${art.Frame2147226396}")` }}>{i === 2 ? '?' : 'AB'}</i>
            </button>
          ))
        : tab === 2
          ? entries[2].map(([title, detail, action, run], i) =>
              i === 0 && payment ? null : (
                <div key={title} className="ev-attention">
                  {icon(i ? 'StatusDot1' : 'StatusDot', 7)}
                  <div>
                    <b>{title}</b>
                    {detail}
                  </div>
                  <button onClick={run}>{action}</button>
                </div>
              ),
            )
          : entries[tab].map(([name, desc, time, symbol, avatar], i) => (
              <article key={i}>
                {avatar ? (
                  <img src={avatar} alt="" />
                ) : (
                  <i
                    className={!tab ? 'ev-initials' : undefined}
                    style={!tab ? { backgroundImage: `url("${art.Frame2147226396}")` } : undefined}
                  >
                    {name
                      .split(' ')
                      .map((s) => s[0])
                      .join('')
                      .slice(0, 2)}
                  </i>
                )}
                <div>
                  <b>{name}</b>
                  {!tab && i !== 1 && (
                    <small>
                      {i === 0
                        ? pt
                          ? 'Participante'
                          : 'Attendee'
                        : 'Canjara · ' + (i === 2 ? (pt ? 'Serviços' : 'Services') : pt ? 'Equipa' : 'Team')}
                    </small>
                  )}
                  <p>
                    {symbol && icon(symbol, 16)}
                    {desc}
                  </p>
                </div>
                <time>{time}</time>
              </article>
            ))}
    </section>
  );
}
function Overview({ event: e, pt, timeline }) {
  return (
    <>
      <Summary rows={[e]} pt={pt} />
      <div className="ev-charts">
        <div>
          <section className="ev-card ev-sales-card">
            <h3>{pt ? 'Vendas por tipo de bilhete' : 'Sales by ticket type'}</h3>
            <div className={'ev-breakdown ' + (e.id === 'festival' ? 'festival' : '')}>
              {e.id === 'festival' && (
                <div className="ev-ring" aria-hidden="true">
                  {['Ellipse2', 'Ellipse3', 'Ellipse6', 'Ellipse5', 'Line6', 'Line13', 'Line13'].map(
                    (k, i) => (
                      <img key={i} src={art[k]} alt="" />
                    ),
                  )}
                </div>
              )}
              {e.tickets.map((r, i) => (
                <div key={i} className={'ev-key k' + i}>
                  <b>{r.name}</b>
                  <small>
                    {r.sold} / {r.qty} · <b>{money(r.revenue)}</b>
                  </small>
                </div>
              ))}
              {!e.tickets.length && (pt ? 'Sem bilhetes' : 'No tickets')}
            </div>
          </section>
          {e.sample && <Week pt={pt} />}
        </div>
        {e.sample && <Timeline {...timeline} />}
      </div>
    </>
  );
}
function Overlay({ children, close, pt, preview = false }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className={'ev-overlay ' + (preview ? 'ev-preview' : '')}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div>
        <button className="ev-x" aria-label={pt ? 'Fechar' : 'Close'} onClick={close}>
          {icon('Close', 18)}
        </button>
        {children}
      </div>
    </dialog>
  );
}
function TicketForm({ ticket, pt, save, lockedFree }) {
  const tr = (a, b) => (pt ? b : a);
  const [free, setFree] = useState(lockedFree || ticket.type === 'free' || ticket.price === 0);
  const [error, setError] = useState('');
  function apply(ev) {
    ev.preventDefault();
    const v = Object.fromEntries(new FormData(ev.currentTarget));
    const next = { ...ticket, ...v, type: free ? 'free' : 'paid', price: free ? 0 : +v.price, qty: +v.qty };
    if (!next.name.trim()) return setError(tr('Enter a ticket name', 'Indique o nome do bilhete'));
    if (next.salesStart !== ticket.salesStart) next.salesStartTime = '';
    if (next.salesEnd !== ticket.salesEnd) next.salesEndTime = '';
    const message = ticketError(next, pt);
    if (message) return setError(message);
    save(next);
  }
  const input = (label, key, type, props = {}) => (
    <label>
      {label} {props.required ? '*' : tr('(Optional)', '(Opcional)')}
      <input type={type} name={key} defaultValue={ticket[key] ?? ''} {...props} />
    </label>
  );
  return (
    <form onSubmit={apply} className="ev-form" onChange={() => setError('')}>
      <div>{tr('Ticket Type', 'Tipo de bilhete')} *</div>
      <div className="ce-segment">
        {[true, false].map((f) => (
          <button
            key={String(f)}
            type="button"
            disabled={!f && lockedFree}
            className={free === f ? 'selected' : ''}
            onClick={() => setFree(f)}
          >
            {f ? tr('Free', 'Grátis') : tr('Paid', 'Pago')}
          </button>
        ))}
      </div>
      {input(tr('Ticket Name', 'Nome do bilhete'), 'name', 'text', { required: true, maxLength: 80 })}
      <div className="ce-columns">
        <label>
          {tr('Price', 'Preço')} *
          <span className="ev-price">
            <input
              type="number"
              key={String(free)}
              name="price"
              disabled={free}
              required
              min="0"
              step="0.01"
              defaultValue={free ? 0 : ticket.price}
            />
            <span>{ticket.currency || 'Kz'}</span>
          </span>
        </label>
        {input(tr('Quantity', 'Quantidade'), 'qty', 'number', {
          required: true,
          min: Math.max(1, ticket.sold),
        })}
        {input(tr('Sales Begin', 'Início das vendas'), 'salesStart', 'date')}
        {input(tr('Sales End', 'Fim das vendas'), 'salesEnd', 'date')}
      </div>
      <SalesNotice pt={pt} />
      <div className="ce-columns">
        {input(tr('Maximum per order', 'Máximo por compra'), 'max', 'number', { min: 1 })}
        {input(tr('People per ticket', 'Pessoas por bilhete'), 'participants', 'number', {
          required: true,
          min: 1,
          defaultValue: ticket.participants || 1,
        })}
      </div>
      {error && (
        <p className="ce-error" role="alert">
          {error}
        </p>
      )}
      <footer className="ev-bottom">
        <button>{tr('Save', 'Guardar')}</button>
      </footer>
    </form>
  );
}
function Attendees({ ticket, pt }) {
  const tr = (a, b) => (pt ? b : a);
  const names = [
    'Ana Manuel',
    'Joel Mateus',
    'Marta André',
    'Daniel Costa',
    'Lúcia Gomes',
    'Sofia Miguel',
    'Paulo João',
    'Eva Fernandes',
  ].slice(0, ticket.sold);
  const code = ticket.name
    .split(' ')
    .map((s) => s[0])
    .join('')
    .toUpperCase();
  const [send, setSend] = useState(false);
  const [result, setResult] = useState('');
  return (
    <>
      <h2>{tr('Attendees', 'Participantes')}</h2>
      <p>
        {tr('View ticket holders and their ticket status.', 'Veja os participantes e o estado dos bilhetes.')}
      </p>
      {send ? (
        <form
          onSubmit={(ev) => {
            ev.preventDefault();
            setResult(
              tr('Preview only. No tickets were sent.', 'Pré-visualização. Nenhum bilhete foi enviado.'),
            );
            setSend(false);
          }}
        >
          <label>
            Email *<input type="email" required />
          </label>
          <label>
            {tr('Quantity', 'Quantidade')} *
            <input required type="number" min={1} max={ticket.qty - ticket.sold} defaultValue={1} />
          </label>
          <button type="button" onClick={() => setSend(false)}>
            {tr('Cancel', 'Cancelar')}
          </button>
          <footer className="ev-bottom">
            <button>{tr('Simulate sending', 'Simular envio')}</button>
          </footer>
        </form>
      ) : (
        <>
          {result && <p role="status">{result}</p>}
          <section className="ev-card ev-guests">
            <h3>
              {tr('ATTENDEE LIST', 'LISTA DE PARTICIPANTES')}
              {names.length > 0 && <small>{tr('Sample data', 'Exemplo')}</small>}
            </h3>
            <div>
              {tr('Attendee', 'Participante')}
              <span>{tr('Ticket status', 'Estado')}</span>
            </div>
            {names.map((name, i) => (
              <div key={name}>
                <span>
                  <b>{name}</b>
                  {code}-{String(ticket.sold - i).padStart(4, '0')}
                </span>
                {i % 4 === 2 ? (
                  <span className="ev-chip paused">{tr('Pending', 'Pendente')}</span>
                ) : (
                  <span className="ev-chip sale">{tr('Confirmed', 'Confirmado')}</span>
                )}
              </div>
            ))}
            <div>
              {names.length
                ? tr('Showing ' + names.length + ' sample records', names.length + ' registos de exemplo')
                : tr('No attendees', 'Sem participantes')}
            </div>
          </section>
          <footer className="ev-bottom">
            <button
              disabled={ticket.sold >= ticket.qty}
              onClick={() => {
                setResult('');
                setSend(true);
              }}
            >
              {tr('Send Tickets', 'Enviar bilhetes')}
            </button>
          </footer>
        </>
      )}
    </>
  );
}
function TicketLog({ pt, ticket, event }) {
  const [filter, setFilter] = useState(0);
  const labels = pt ? ['Atividade', 'Edições', 'Criação'] : ['All activity', 'Edits', 'Creation'];
  const history = [
    ...(ticket.history || []),
    ...(event.sample ? [{ name: 'Ben Anyan', type: 1 }] : []),
    { name: event.sample ? 'Ben Anyan' : 'Prince', type: 2 },
  ];
  return (
    <section className="ev-card ev-timeline">
      <h3>
        {pt ? 'Histórico de atividade' : 'Activity Timeline'}
        <span>
          {labels.map((l, i) => (
            <button key={l} aria-pressed={filter === i} onClick={() => setFilter(i)}>
              {l}
            </button>
          ))}
        </span>
      </h3>
      {history
        .filter((r) => !filter || r.type === filter)
        .map(({ name, type, when }, i) => (
          <article key={i}>
            <i>{name === 'Prince' ? 'EP' : 'BA'}</i>
            <div>
              <b>{name}</b>
              <p>
                {type === 1
                  ? pt
                    ? 'Configuração editada'
                    : 'Ticket setup edited'
                  : pt
                    ? 'Tipo de bilhete criado'
                    : 'Ticket type created'}
              </p>
            </div>
            <time>{when || (event.sample ? (pt ? 'Há 3 sem.' : '3w ago') : '')}</time>
          </article>
        ))}
      {filter === 1 && history.length === 1 && <p>{pt ? 'Sem edições' : 'No edits'}</p>}
    </section>
  );
}
function TicketDrawer({ ticket, event, pt, close, save, startEditing, initialTab }) {
  const tr = (a, b) => (pt ? b : a);
  const [tab, setTab] = useState(initialTab ?? 0),
    [editing, edit] = useState(startEditing);
  const labels = pt ? ['Geral', 'Participantes', 'Histórico'] : ['General', 'Attendees', 'Activity Logs'];
  const fields = [
    [tr('Ticket name', 'Nome do bilhete'), ticket.name, 'UserSquareDuotone'],
    [tr('Price', 'Preço'), money(ticket.price), 'UserDuotone'],
    [tr('Quantity', 'Quantidade'), ticket.qty, 'CalendarDotsDuotone1'],
    [tr('People per ticket', 'Pessoas por bilhete'), ticket.participants || 1, 'UserDuotone'],
    [
      tr('Sales duration', 'Período de venda'),
      [ticket.salesStart, ticket.salesEnd].filter(Boolean).join(' – ') || '—',
      'CalendarCheck',
    ],
    [tr('Tickets per order', 'Bilhetes por compra'), ticket.max || '—', 'UsersDuotone'],
  ];
  return (
    <Overlay close={close} pt={pt}>
      {editing ? (
        <>
          <h2>
            {tr('Edit', 'Editar')} {ticket.name}
          </h2>
          <TicketForm
            pt={pt}
            lockedFree={event.nature === 'free'}
            ticket={ticket}
            save={(next) => {
              save(next);
              edit(false);
              setTab(0);
            }}
          />
        </>
      ) : (
        <>
          <button className="ev-x ev-edit" aria-label={tr('Edit', 'Editar')} onClick={() => edit(true)}>
            {icon('PencilLine', 16)}
          </button>
          <h2>{ticket.name}</h2>
          <p>
            {icon('CalendarCheck')} {event.name} <Chip row={ticket} pt={pt} />
          </p>
          <nav>
            {labels.map((l, i) => (
              <button key={l} aria-pressed={i === tab} onClick={() => setTab(i)}>
                {l}
              </button>
            ))}
          </nav>
          {tab === 0 ? (
            <>
              <div className="ev-stats">
                {[tr('Sold', 'Vendidos'), tr('Remaining', 'Restantes'), tr('Revenue', 'Receita')].map(
                  (l, i) => (
                    <div key={l}>
                      <span>{l}</span>
                      <b>{[ticket.sold, ticket.qty - ticket.sold, money(ticket.revenue)][i]}</b>
                    </div>
                  ),
                )}
              </div>
              {event.sample && <Week pt={pt} compact />}
              <section className="ev-card">
                <h3>{tr('TICKET SETUP', 'CONFIGURAÇÃO')}</h3>
                {fields.map(([k, v, a]) => (
                  <p key={k}>
                    {icon(a)}
                    {k}
                    <b>{v}</b>
                  </p>
                ))}
              </section>
              <section className="ev-card">
                <h3>{tr('ACTIVITY AND OWNERSHIP', 'ATIVIDADE E AUTORIA')}</h3>
                <p>
                  {icon('UsersDuotone')}
                  {tr('Created by', 'Criado por')}
                  <b>{event.sample ? 'Ben Anyan' : 'Prince'}</b>
                </p>
                {(event.sample || ticket.history?.length > 0) && (
                  <p>
                    {icon('UsersDuotone')}
                    {tr('Last edit', 'Última edição')}
                    <b>{ticket.history?.[0]?.name || 'Ben Anyan'}</b>
                  </p>
                )}
              </section>
            </>
          ) : tab === 1 ? (
            <Attendees pt={pt} ticket={ticket} />
          ) : (
            <TicketLog pt={pt} ticket={ticket} event={event} />
          )}
        </>
      )}
    </Overlay>
  );
}
function Preview({ event, organization, pt }) {
  return (
    <MobileEventPreview
      pt={pt}
      event={{ ...event, previewStatus: states[event.status][+pt] }}
      tickets={event.tickets}
      organization={organization}
    />
  );
}
export function EventLink({ id }) {
  const sample = examples.find((e) => e.id === id);
  let stored;
  try {
    stored = JSON.parse(localStorage.getItem('event-preview-' + id) || 'null');
  } catch {
    /* Storage may be disabled. */
  }
  return (
    <div className="ev-public">
      {sample || stored ? (
        <Preview
          event={stored?.event || sample}
          pt={stored?.pt ?? false}
          organization={stored?.organization || 'ALPHA'}
        />
      ) : (
        <p>Event preview unavailable on this device.</p>
      )}
    </div>
  );
}
function EditEvent({ event, pt, close, save }) {
  const labels = pt ? ['Nome do evento', 'Data', 'Hora', 'Local'] : ['Event name', 'Date', 'Time', 'Venue'];
  return (
    <Overlay close={close} pt={pt}>
      <h2>{pt ? 'Editar evento' : 'Edit event'}</h2>
      <form
        onSubmit={(ev) => {
          ev.preventDefault();
          save(Object.fromEntries(new FormData(ev.currentTarget)));
          close();
        }}
      >
        {['name', 'date', 'start', 'venue'].map((key, i) => (
          <label key={key}>
            {labels[i]} {i === 3 ? (pt ? '(Opcional)' : '(Optional)') : '*'}
            <input
              required={i !== 3}
              maxLength={i === 0 ? 100 : 160}
              type={['text', 'date', 'time', 'text'][i]}
              name={key}
              defaultValue={event[key]}
            />
          </label>
        ))}
        <button className="overview-create">{pt ? 'Guardar' : 'Save'}</button>
      </form>
    </Overlay>
  );
}
function useEventSections(initial) {
  const [mobile, setMobile] = useState(() => matchMedia('(max-width:860px)').matches);
  const [tab, setTab] = useState(initial);
  const nav = useRef(null);
  const sections = useRef([]);
  const bar = useRef(null);
  const offset = () => bar.current.offsetHeight + nav.current.offsetHeight;
  function navigate(index) {
    setTab(index);
    if (mobile) {
      const top = sections.current[index].getBoundingClientRect().top + window.scrollY;
      window.scrollTo(0, index ? top - offset() : 0);
    }
  }
  useEffect(() => {
    const media = matchMedia('(max-width:860px)');
    const resize = () => setMobile(media.matches);
    media.addEventListener('change', resize);
    return () => media.removeEventListener('change', resize);
  }, []);
  useLayoutEffect(() => {
    if (!mobile) return;
    // Position guide deep links and preserve the selected section on breakpoint changes.
    navigate(tab);
    let frame;
    function sync() {
      const edge = offset() + 2;
      let active = 0;
      sections.current.forEach((section, index) => {
        if (section && section.getBoundingClientRect().top <= edge) active = index;
      });
      setTab(active);
    }
    function schedule() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(sync);
    }
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [mobile]);
  useLayoutEffect(() => {
    const strip = nav.current;
    const current = strip.children[tab].getBoundingClientRect();
    const bounds = strip.getBoundingClientRect();
    if (current.left < bounds.left + 12 || current.right > bounds.right - 12)
      strip.scrollLeft += current.left - bounds.left + (current.width - bounds.width) / 2;
  }, [tab, mobile]);
  return { mobile, tab, navigate, nav, sections, bar };
}

function Details({
  menuButton,
  setupPayment,
  payment,
  event: e,
  pt,
  back,
  change,
  organization,
  initialView,
  onGuideScreen,
}) {
  const tr = (a, b) => (pt ? b : a);
  const ticketTab = ['general', 'attendees', 'logs'].indexOf(initialView);
  const showTicket = ticketTab >= 0 || initialView === 'edit';
  const { mobile, tab, navigate, nav, sections, bar } = useEventSections(
    showTicket || initialView === 'tickets' ? 1 : 0,
  );
  const completed = e.completedTasks || [false, false, true];
  const timeline = {
    pt,
    completed,
    navigate,
    setupPayment,
    payment,
    toggleTask: (index) =>
      change({ completedTasks: completed.map((done, i) => (i === index ? !done : done)) }),
  };
  const labels = pt ? tabsPt : tabs;
  const [panel, setPanel] = useState(() => {
      if (initialView === 'preview') return 'preview';
      if (showTicket)
        return {
          ticketId: e.tickets[0]?.id,
          editing: initialView === 'edit',
          initialTab: Math.max(ticketTab, 0),
        };
      return e.status === 'draft' && e.sample ? 'edit-event' : null;
    }),
    [notice, setNotice] = useState('');
  useEffect(() => {
    if (!panel) onGuideScreen?.(['event-overview', 'event-tickets'][tab] || '');
  }, [tab, panel, onGuideScreen]);
  const ticket = e.tickets.find((t) => t.id === panel?.ticketId);
  const url = location.href.split('#')[0] + '#event/' + e.id;
  function cache() {
    try {
      const {
        name,
        date,
        start,
        end,
        endDate,
        venue,
        venueMode,
        city,
        address,
        description,
        cover,
        gallery,
        status,
        frequency,
        extraDates,
        nature,
        tickets,
      } = e;
      const event = {
        name,
        date,
        start,
        end,
        endDate,
        venue,
        venueMode,
        city,
        address,
        description,
        cover,
        gallery,
        status,
        frequency,
        extraDates,
        nature,
        tickets: tickets.map(({ id, name, description, price, qty, max, currency }) => ({
          id,
          name,
          description,
          price,
          qty,
          max,
          currency,
        })),
      };
      localStorage.setItem('event-preview-' + e.id, JSON.stringify({ event, pt, organization }));
    } catch {
      return false;
    }
    return true;
  }
  async function share() {
    if (!cache()) {
      setPanel('preview');
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setNotice(
        e.sample
          ? tr('Link copied', 'Link copiado')
          : tr('Local preview link copied · this device only', 'Link copiado · apenas neste dispositivo'),
      );
    } catch {
      setNotice(url);
    }
  }
  function sectionContent(i) {
    if (i === 0) return <Overview pt={pt} event={e} timeline={timeline} />;
    if (i === 1)
      return (
        <>
          <Summary types rows={e.tickets} pt={pt} />
          <Listing
            types
            pt={pt}
            rows={e.tickets}
            open={(t, editing = false) => setPanel({ ticketId: t.id, editing })}
          />
        </>
      );
    if (i !== 7 && i !== 8) return null;
    if (e.sample) return <Timeline {...timeline} fixedTab={i === 7 ? 3 : 1} />;
    return (
      <div className="ev-section-info">
        {i === 7 ? tr('No team members assigned', 'Sem membros atribuídos') : tr('No tasks added', 'Sem tarefas')}
      </div>
    );
  }
  return (
    <section className="ev-detail">
      {mobile && (
        <header className="ev-bar" ref={bar}>
          {menuButton}
          <h1>{e.name}</h1>
          <Chip row={e} pt={pt} />
        </header>
      )}
      <header>
        <button onClick={back}>
          {mobile && '← '}
          {tr('Events', 'Eventos')}
        </button>
        {!mobile && (
          <>
            {icon('ChevronRight', 12)}
            {e.name}
          </>
        )}
      </header>
      <div className="ev-head">
        <div>
          {!mobile && (
            <h1>
              {e.name} <Chip row={e} pt={pt} />
            </h1>
          )}
          <div className="ev-meta">
            <span>
              {icon('CalendarCheck')} {dateLabel(e.date, pt)}
            </span>
            <span>
              {icon('ClockDuotone')} {e.start || '—'} WAT
            </span>
            {(e.venue || e.city) && (
              <span>
                {icon('MapPinLineDuotone')} {[e.venue, e.city].filter(Boolean).join(', ')}
              </span>
            )}
            <span>
              {icon('UsersFourDuotone')} {num(e.capacity || e.qty)} {tr('capacity', 'lugares')}
            </span>
          </div>
        </div>
        <div className="ev-actions">
          <button onClick={() => setPanel('preview')}>
            {icon('ImageSquareDuotone')}
            {tr('Preview', 'Pré-visualizar')}
          </button>
          <button onClick={share}>
            {icon('ShareFat')}
            {tr('Share link', 'Partilhar')}
          </button>
          <button aria-label={tr('Options', 'Opções')} onClick={() => setPanel('edit-event')}>
            {icon('DotsThreeOutlineVerticalDuotone')}
          </button>
          <a
            href={url}
            target="_blank"
            rel="noopener"
            onClick={(ev) => {
              if (!cache()) {
                ev.preventDefault();
                setPanel('preview');
              }
            }}
          >
            {tr('View event page', 'Ver evento')}
            {icon('External')}
          </a>
        </div>
      </div>
      {notice && (
        <button className="ev-notice" onClick={() => setNotice('')}>
          {notice} ×
        </button>
      )}
      <nav ref={nav} aria-label={tr('Event sections', 'Secções do evento')}>
        {labels.map((label, i) => (
          <button key={label} aria-pressed={i === tab} onClick={() => navigate(i)}>
            {label}
          </button>
        ))}
      </nav>
      {labels.map(
        (label, i) =>
          (mobile || i === tab) && (
            <section
              className="ev-section"
              key={i}
              aria-label={label}
              ref={(el) => {
                sections.current[i] = el;
              }}
            >
              {mobile && i > 0 && <h2>{label}</h2>}
              {sectionContent(i)}
            </section>
          ),
      )}
      {panel === 'edit-event' && <EditEvent event={e} pt={pt} close={() => setPanel(null)} save={change} />}
      {panel === 'preview' && (
        <Overlay preview close={() => setPanel(null)} pt={pt}>
          <Preview event={e} pt={pt} organization={organization} />
        </Overlay>
      )}
      {ticket && (
        <TicketDrawer
          startEditing={panel.editing}
          initialTab={panel.initialTab}
          pt={pt}
          event={e}
          ticket={ticket}
          close={() => setPanel(null)}
          save={(next) =>
            change({
              tickets: e.tickets.map((t) =>
                t === ticket
                  ? {
                      ...next,
                      history: [
                        {
                          type: 1,
                          name: 'Prince',
                          when: new Date().toLocaleTimeString(pt ? 'pt-PT' : 'en-GB', {
                            hour: '2-digit',
                            minute: '2-digit',
                          }),
                        },
                        ...(t.history || []),
                      ],
                    }
                  : t,
              ),
            })
          }
        />
      )}
    </section>
  );
}
export default function EventsPage({
  menuButton,
  setupPayment,
  active,
  work,
  pt,
  open,
  selected,
  resume,
  update,
  organization,
  initialView,
  onGuideScreen,
}) {
  const [period, setPeriod] = useState('all');
  const rows = [
    ...(work.event?.status === 'draft' ? [{ ...work.event, id: 'draft' }] : []),
    ...(work.created || []),
    ...(active ? examples : []),
  ].map((e) => normalize({ ...e, ...work.eventChanges?.[e.id] }));
  const event = rows.find((e) => e.id === selected);
  const periods = { all: pt ? 'Todas as datas' : 'All dates' };
  for (const e of rows)
    if (e.date && !isNaN(Date.parse(e.date)))
      periods[e.date.slice(0, 7)] = new Date(e.date.slice(0, 7) + '-01T12:00').toLocaleDateString(
        pt ? 'pt-PT' : 'en-GB',
        { month: 'long', year: 'numeric' },
      );
  const visible = rows.filter((e) => period === 'all' || e.date?.startsWith(period));
  return (
    <div className="ev-page">
      {event ? (
        <Details
          menuButton={menuButton}
          setupPayment={setupPayment}
          payment={work.payment}
          key={event.id}
          initialView={initialView}
          onGuideScreen={onGuideScreen}
          event={event}
          pt={pt}
          organization={organization}
          back={() => open(null)}
          change={(patch) =>
            update({
              eventChanges: {
                ...work.eventChanges,
                [selected]: { ...work.eventChanges?.[selected], ...patch },
              },
            })
          }
        />
      ) : (
        <>
          <div className="od-intro">
            <h1>{pt ? 'Boa tarde, Prince' : 'Good Afternoon Prince'}</h1>
            <Select options={periods} value={period} change={setPeriod} label={pt ? 'Período' : 'Period'} />
          </div>
          <Summary pt={pt} rows={visible} />
          <Listing
            key={period}
            rows={visible}
            pt={pt}
            open={(e) => (e.id === 'draft' ? resume() : open(e.id))}
          />
        </>
      )}
    </div>
  );
}
