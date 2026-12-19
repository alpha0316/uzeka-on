import React from 'react';
import ticketTrendArrow from './assets/ticket-sales/trend-arrow.svg';
import ticketTrendArea from './assets/ticket-sales/area.svg';
import ticketTrendLine from './assets/ticket-sales/line.svg';

function TicketSalesCard({ title, value, delta, averageLabel, averageValue }) {
  return <article className="od-card ticket-sales-card">
    <h2>{title}</h2>
    <div className="ticket-sales-head">
      <strong className="od-value">{value}</strong>
      {delta !== null && <span className={delta < 0 ? 'ticket-trend-down' : 'ticket-trend-up'}>
        <img src={ticketTrendArrow} alt="" />({delta > 0 ? '+' : ''}{delta.toFixed(0)}%)
      </span>}
    </div>
    <div className="ticket-sales-plot" role="img" aria-label={title + ' · ' + value}>
      <img className="ticket-sales-area" src={ticketTrendArea} alt="" />
      <img className="ticket-sales-line" src={ticketTrendLine} alt="" />
    </div>
    <div className="ticket-sales-foot"><span>{averageLabel}</span><b>{averageValue}</b></div>
  </article>;
}
export default TicketSalesCard;
