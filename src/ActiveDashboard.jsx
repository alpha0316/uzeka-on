import React, { useMemo, useState } from 'react';
import OverviewRecentOrdersTable from './OverviewRecentOrdersTable';
import TicketSalesCard from './TicketSalesCard';

function makeDashboardOrders() {
  const names = ['Amélia Costa', 'João Mendes', 'Maria Silva', 'Daniel Santos', 'Ana Ferreira', 'Paulo Lima', 'Inês Rocha', 'Carlos Neto'];
  const events = ['Luanda Sessions', 'Atlantic Food Fest', 'Namibe Culture Night'];
  const types = ['General admission', 'VIP', 'Early bird', 'Group'];
  const prices = [6500, 14000, 5000, 8000];
  const now = new Date();
  const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const orders = [];
  for (let day = 0; day < 180; day++) {
    /* day 0 is today: decay going back so each period is up on the one before */
    const trend = Math.pow(0.9926, day);
    const count = Math.max(4, Math.round((18 + 6 * Math.cos(day / 6) + 3 * Math.sin(day / 3.5)) * trend));
    for (let i = 0; i < count; i++) {
      const seed = day * 71 + i * 17 + 5;
      const type = seed % 4;
      const quantity = 1 + (seed % 3);
      const status = seed % 19 === 0 ? 'Refunded' : seed % 13 === 0 ? 'Pending' : seed % 23 === 0 ? 'Cancelled' : 'Paid';
      const time = day === 0 ? now.getTime() - (count - i) * 60000 : midnight - (day - 1) * 86400000 - (count - i) * 1800000;
      orders.push({ id: String(seed) + '-' + day, reference: (0xA81F2C + day * 97 + i).toString(16).toUpperCase(),
        event: events[seed % 3], type: types[type], typeIndex: type, quantity, customer: names[seed % names.length],
        status, phone: `+244 9${String(12 + names.indexOf(names[seed % names.length]) * 3).padStart(2, '0')} ${String(120000 + names.indexOf(names[seed % names.length]) * 10713).match(/.{1,3}/g).join(' ')}`, value: prices[type] * quantity, time, day });
    }
  }
  return orders.sort((a, b) => b.time - a.time);
}

function ActiveDashboard({ pt, mode = 'home', onNavigate, Modal, preview = false }) {
  const orders = useMemo(makeDashboardOrders, []);
  const [period, setPeriod] = useState(30);
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState('');
  const l = pt ? {
    greeting: 'Boa noite, Prince', range: 'Últimos', days: 'dias', total: 'Bilhetes vendidos', revenue: 'Receita de bilhetes',
    active: 'Eventos ativos', customers: 'Clientes', checkins: 'Entradas', issues: 'Problemas abertos', team: 'Membros da equipa',
    avg: 'Valor médio', avgShort: 'Valor médio', paid: 'Pedidos pagos', paidShort: 'Pagos', trend: 'Tendência', revenueTitle: 'Receita total', ordersTitle: 'Total de bilhetes vendidos',
    split: 'Repartição da receita', recent: 'Pedidos recentes', all: 'Ver todos os pedidos', alerts: 'Alertas do sistema',
    allAlerts: 'Ver alertas', none: 'Sem alertas no momento', sample: 'Dados de exemplo', order: 'Pedido', status: 'Estado',
    time: 'Preço e hora', empty: 'Ainda não há pedidos', close: 'Fechar', search: 'Pesquisar pedidos', more: 'Mostrar mais',
    resolve: 'Resolver alerta', noData: 'Sem dados', paidStatus: 'Pago', pending: 'Pendente', refunded: 'Reembolsado', cancelled: 'Cancelado',
    types: ['Entrada geral', 'VIP', 'Antecipado', 'Grupo'], today: 'Hoje', ago: 'atrás', dayShort: 'd',
    ofSold: 'de {n} vendidos', lastPeriod: 'Período anterior', other: 'Outros bilhetes',
    alertText: ['Confirmar a liquidação de Luanda Sessions.', 'Rever a capacidade de Atlantic Food Fest.']
  } : {
    greeting: 'Good evening, Prince', range: 'Last', days: 'days', total: 'Total tickets sold', revenue: 'Ticket revenue',
    active: 'Active events', customers: 'Customers', checkins: 'Check-ins', issues: 'Open issues', team: 'Team members',
    avg: 'Avg. order value', avgShort: 'Avg. value', paid: 'Paid orders', paidShort: 'Paid', trend: 'Trend', revenueTitle: 'Total revenue', ordersTitle: 'Total tickets sold',
    split: 'Revenue break down', recent: 'Recent orders', all: 'See all orders', alerts: 'System alerts',
    allAlerts: 'See all alerts', none: 'No alerts right now', sample: 'Sample data', order: 'Order', status: 'Status',
    time: 'Price & Time', empty: 'No orders yet', close: 'Close', search: 'Search orders', more: 'Show more',
    resolve: 'Resolve alert', noData: 'No data', paidStatus: 'Paid', pending: 'Pending', refunded: 'Refunded', cancelled: 'Cancelled',
    types: ['General admission', 'VIP', 'Early bird', 'Group'], today: 'Today', ago: 'ago', dayShort: 'd',
    ofSold: 'of {n} sold', lastPeriod: 'Last period', other: 'Other tickets',
    alertText: ['Confirm the settlement for Luanda Sessions.', 'Review capacity for Atlantic Food Fest.']
  };
  const locale = pt ? 'pt-AO' : 'en-GB';
  const number = n => n.toLocaleString(locale, { maximumFractionDigits: 0 });
  const money = n => 'Kz ' + n.toLocaleString(locale, { maximumFractionDigits: 0 });
  const current = orders.filter(o => o.day < period);
  const previous = orders.filter(o => o.day >= period && o.day < period * 2);
  const paid = current.filter(o => o.status === 'Paid');
  const revenue = paid.reduce((sum, o) => sum + o.value, 0);
  const priorRevenue = previous.filter(o => o.status === 'Paid').reduce((sum, o) => sum + o.value, 0);
  const change = priorRevenue ? (revenue - priorRevenue) / priorRevenue * 100 : null;
  /* this period's share of the two, so the bar never pins to full and the
     tick sits where the two periods would be level */
  const share = revenue + priorRevenue ? revenue / (revenue + priorRevenue) * 100 : 50;
  const sold = paid.reduce((n, o) => n + o.quantity, 0);
  const scanned = Math.round(sold * .62);
  const doorRate = sold ? scanned / sold : 0;

  /* the frame carries two leaders and an "other" bucket, so the four ticket
     types fold into three rows and the card keeps its 211px height */
  const byType = l.types.map((name, i) => ({ name, value: paid.filter(o => o.typeIndex === i).reduce((sum, o) => sum + o.value, 0) }))
    .sort((x, y) => y.value - x.value);
  const breakdown = [
    { ...byType[0], color: 'striped', dot: '#34C759' },
    { ...byType[1], color: '#FFCC00', dot: '#FFCC00' },
    { name: l.other, value: byType.slice(2).reduce((sum, t) => sum + t.value, 0), color: '#007AFF', dot: '#007AFF' }
  ];
  const statusLabel = s => ({ Paid: l.paidStatus, Pending: l.pending, Refunded: l.refunded, Cancelled: l.cancelled })[s];
  const tone = s => ({ Paid: 'green', Pending: 'amber', Refunded: 'purple', Cancelled: 'red' })[s];
  const purchaserLabels = pt ? {
    customer: 'Cliente', purchased: 'Data da compra', event: 'Evento', tickets: 'Bilhete', qty: 'Qtd.', status: 'Estado',
    amount: 'Total', actions: 'Ações', view: 'Ver', title: 'Compradores de bilhetes', all: 'Ver todos os compradores',
    empty: 'Ainda não há compras de bilhetes', search: 'Pesquisar compradores'
  } : {
    customer: 'Customer', purchased: 'Date purchased', event: 'Event', tickets: 'Ticket', qty: 'Qty', status: 'Status',
    amount: 'Total', actions: 'Actions', view: 'View', title: 'Recent ticket buyers', all: 'See all customers',
    empty: 'No ticket purchases yet', search: 'Search customers'
  };
  const rows = current.filter(o => o.status === 'Paid' || o.status === 'Refunded').map(o => ({
    ...o,
    avatarTone: ['teal', 'orange', 'teal', 'purple', 'blue'][o.customer.charCodeAt(0) % 5],
    purchaseDate: new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', year: 'numeric' }).format(o.time),
    purchaseTime: new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit' }).format(o.time),
    ticketName: l.types[o.typeIndex],
    status: o.status === 'Refunded' ? l.refunded : parseInt(o.reference, 16) % 5 === 0 ? (pt ? 'A emitir' : 'Issuing') : parseInt(o.reference, 16) % 3 === 0 ? (pt ? 'Entrada registada' : 'Checked in') : (pt ? 'Confirmado' : 'Confirmed'),
    statusTone: o.status === 'Refunded' ? 'purple' : parseInt(o.reference, 16) % 5 === 0 ? 'amber' : parseInt(o.reference, 16) % 3 === 0 ? 'blue' : 'green',
    amount: money(o.value)
  }));
  const filtered = rows.filter(o => [o.reference, o.customer, o.phone, o.event, o.ticketName].join(' ').toLowerCase().includes(query.toLowerCase()));
  const rangeSelect = <label className="od-range"><span className="sr-only">{l.range} {l.days}</span>
    <select aria-label={pt ? 'Período' : 'Date range'} value={period} onChange={e => { setPeriod(Number(e.target.value)); }}>
      {[7, 30, 90].map(n => <option key={n} value={n}>{l.range} {n} {l.days}</option>)}
    </select></label>;
  const action = (label, page) => <button className="od-link" onClick={() => onNavigate(page)}>{label}</button>;
  const priorSold = previous.filter(o => o.status === 'Paid').reduce((n, o) => n + o.quantity, 0);
  const soldDelta = priorSold ? (sold - priorSold) / priorSold * 100 : null;
  /* initials for the check-in avatar stack, from the most recent paid orders */
  const faces = paid.slice(0, 3).map(o => o.customer.charAt(0));
  const metrics = [
    { label: l.total, value: number(sold), delta: soldDelta },
    { label: l.revenue, value: 'Kz ' + new Intl.NumberFormat(locale, { notation: 'compact', maximumFractionDigits: 2 }).format(revenue), delta: change },
    { label: l.active, value: '2', tone: 'secondary' },
    { label: l.checkins, value: number(scanned), tone: 'event', faces },
    { label: l.team, value: '5', tone: 'success' }
  ];
  return <section className="active-dashboard">
    {mode === 'home' ? <>
      <div className="od-intro"><h1>{pt ? l.greeting : (new Date().getHours() < 12 ? 'Good morning, Prince' : new Date().getHours() < 18 ? 'Good afternoon, Prince' : l.greeting)}</h1>{rangeSelect}</div>
      <div className="od-metrics">{metrics.map(m => <div key={m.label}><span>{m.label}</span>
        <div className="od-mv"><strong className={m.tone ? 'od-' + m.tone : ''}>{m.value}</strong>
          {m.delta != null && <em className={m.delta < 0 ? 'od-danger' : 'od-success'}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={m.delta < 0 ? 'M12 5v14M6 13l6 6 6-6' : 'M12 19V5M6 11l6-6 6 6'} /></svg>
            ({(m.delta > 0 ? '+' : '') + m.delta.toFixed(0)}%)</em>}
          {m.faces && <span className="od-avs">{m.faces.map((f, i) => <i key={i} className={'tone-' + ['blue', 'amber', 'purple'][i]}>{f}</i>)}</span>}
        </div></div>)}</div>
      <div className="od-performance">
        <article className="od-card">
          <h2>{l.revenueTitle}</h2>
          <div className="od-head"><strong className="od-value">{money(revenue)}</strong>
            {change !== null && <em className={change < 0 ? 'od-danger' : 'od-success'}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={change < 0 ? 'M12 5v14M6 13l6 6 6-6' : 'M12 19V5M6 11l6-6 6 6'} /></svg>
              ({(change > 0 ? '+' : '') + change.toFixed(0)}%)</em>}</div>
          <div className="od-meter" title={l.lastPeriod + ' · ' + money(priorRevenue)}>
            <i style={{ flex: Math.max(6, share) }} /><b /><u style={{ flex: Math.max(6, 100 - share) }} /></div>
          <div className="od-facts">
            {[[l.avgShort, money(paid.length ? revenue / paid.length : 0), 26],
              [l.paidShort, number(paid.length), 21],
              [l.trend, change === null ? l.noData : <em className={change < 0 ? 'od-danger' : 'od-success'}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={change < 0 ? 'M12 5v14M6 13l6 6 6-6' : 'M12 19V5M6 11l6-6 6 6'} /></svg>
                ({(change > 0 ? '+' : '') + change.toFixed(0)}%)</em>, 21]
            ].map(([label, value, fill]) => <div key={label}>
              <i><b style={{ height: fill + 'px' }} /></i><span>{label}<strong>{value}</strong></span></div>)}
          </div>
        </article>
        <TicketSalesCard title={l.ordersTitle} value={number(sold)} delta={soldDelta}
          averageLabel={l.avg} averageValue={money(paid.length ? revenue / paid.length : 0)} />
        <article className="od-card"><h2>{l.split}</h2><strong className="od-value">{money(revenue)}</strong>
          <div className="od-segments">{breakdown.map(b => <i key={b.name} className={b.color === 'striped' ? 'od-seg-striped' : ''}
            style={{ background: b.color === 'striped' ? undefined : b.color, flex: Math.max(6, revenue ? b.value / revenue * 100 : 0) }} />)}</div>
          <div className="od-legend">{breakdown.map(b => <div key={b.name}><i style={{ background: b.dot }} /><span>{b.name}</span>
            <small>{revenue ? (b.value / revenue * 100).toFixed(0) : '0'}%</small><b>{money(b.value)}</b></div>)}</div>
        </article>
      </div>
      <div className="od-operations">
        <OverviewRecentOrdersTable rows={rows} labels={purchaserLabels} title={purchaserLabels.title} emptyText={purchaserLabels.empty} limit={preview ? 4 : 8} headerAction={action(purchaserLabels.all, 'orders')} onOrderClick={setSelected} />

      </div>
    </> : mode === 'orders' ? <>
      <div className="od-intro"><h1>{purchaserLabels.title}</h1>{rangeSelect}</div>
      <input className="od-search" placeholder={purchaserLabels.search} aria-label={purchaserLabels.search} value={query} onChange={e => setQuery(e.target.value)} />
      <OverviewRecentOrdersTable rows={filtered} labels={purchaserLabels} title={purchaserLabels.title}
        emptyText={purchaserLabels.empty} onOrderClick={setSelected} />
    </> : null}
    {!preview && <p className="od-sample">{l.sample}</p>}
    {selected && Modal && <Modal onClose={() => setSelected(null)}>
      <div className="wz-h"><h2 id="mdl-t">#{selected.reference}</h2><button className="wz-x" onClick={() => setSelected(null)} aria-label={l.close}>×</button></div>
      <div className="overview-form"><p>{selected.customer} · {selected.phone}</p><p>{selected.event} · {selected.ticketName} × {selected.quantity}</p><p>{selected.status} · {selected.amount}</p><p>{selected.purchaseDate} · {selected.purchaseTime}</p>
        <button className="overview-create" onClick={() => setSelected(null)}>{l.close}</button></div>
    </Modal>}

  </section>;
}
export default ActiveDashboard;
