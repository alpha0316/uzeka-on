import React from 'react';
import purchaserNote from './assets/purchasers/note.svg';
import purchaserStatus from './assets/purchasers/status.svg';
import purchaserClock from './assets/purchasers/clock.svg';
import purchaserAvatar from './assets/purchasers/avatar.svg';

function OverviewRecentOrdersTable({
  rows, onOrderClick, title, headerAction, emptyText, limit, labels
}) {
  const icons = [purchaserNote, purchaserClock, null, null, null, purchaserStatus, null, null];
  const headings = [labels.customer, labels.purchased, labels.event, labels.tickets, labels.qty, labels.status, labels.amount, labels.actions];
  const visible = limit ? rows.slice(0, limit) : rows;
  const initials = name => name.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase();
  return <section className="overview-orders purchaser-table">
    <header className="orders-heading"><h2>{title}</h2>{headerAction}</header>
    <div className="orders-scroll">
      <table>
        <thead><tr>{headings.map((label, i) => <th scope="col" key={label}>
          {icons[i] && <img className="purchaser-heading-icon" src={icons[i]} alt="" />}{label}
        </th>)}</tr></thead>
        <tbody>{visible.length === 0 ? <tr><td colSpan={8} className="orders-empty">{emptyText}</td></tr> : visible.map(order =>
          <tr key={order.id}>
            <td><div className="purchaser-identity">
              <span className={'purchaser-avatar avatar-' + order.avatarTone} aria-hidden="true">
                <img src={purchaserAvatar} alt="" />{initials(order.customer)}
              </span>
              <div className="purchaser-cell"><strong>{order.customer}</strong><small>{order.phone}</small></div>
            </div></td>
            <td><div className="purchaser-cell"><strong>{order.purchaseDate}</strong><small>{order.purchaseTime}</small></div></td>
            <td><div className="purchaser-cell"><strong>{order.event}</strong><small>#{order.reference}</small></div></td>
            <td><div className="purchaser-cell"><strong>{order.ticketName}</strong></div></td>
            <td>{order.quantity}</td>
            <td><span className={'purchaser-chip chip-' + order.statusTone}>{order.status}</span></td>
            <td><strong>{order.amount}</strong></td>
            <td><button type="button" className="purchaser-action" onClick={() => onOrderClick(order)}>{labels.view}</button></td>
          </tr>
        )}</tbody>
      </table>
    </div>
  </section>;
}
export default OverviewRecentOrdersTable;
