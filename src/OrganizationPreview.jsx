import React from 'react';
import orgPatternA from './assets/org-pattern-a.svg';
import orgPatternB from './assets/org-pattern-b.svg';
import orgPatternC from './assets/org-pattern-c.svg';
import orgVerify from './assets/org-verify.svg';
import orgTag from './assets/org-tag.svg';
import orgCalendar from './assets/org-calendar.svg';
import orgSettings from './assets/org-settings.svg';
import { LiquidMetalBackground } from './LiquidMetalBackground';

export default function OrganizationPreview({ acct, t, lang, domain }) {
  const pt = lang === 'pt';
  const role = acct.role || 'agency';
  const roleName = t.roles.find(([id]) => id === role)?.[1] || t.roles[1][1];
  const name = acct.name.trim() || (pt ? 'O seu nome' : 'Your name');
  const email = acct.email || (acct.contact.includes('@') ? acct.contact : '') || (pt ? 'O seu email' : 'Your email');
  const page = acct.org.trim() || (pt ? 'A sua página' : 'Your page');
  const address = (acct.slug || ({ individual: pt ? 'o-seu-nome' : 'your-name',
    agency: pt ? 'nome-da-agencia' : 'agency-name',
    producer: pt ? 'nome-da-produtora' : 'production-name' }[role])) + domain;
  const fields = pt
    ? [['Endereço da página', address], ['Tipo', roleName], ['Moeda', 'Kwanza (AOA)'], ['Estado', 'Em configuração']]
    : [['Page address', address], ['Organizer type', roleName], ['Currency', 'Kwanza (AOA)'], ['Status', 'Setting up']];
  const pattern = [orgPatternA, orgPatternB, orgPatternB, orgPatternA, orgPatternA, orgPatternA];

  return (
    <aside className="panel shader-bg org-preview-panel">
      <LiquidMetalBackground />
      <div className="org-preview-card">
        <div className="org-preview-cover" aria-hidden="true">
          <div className="org-pattern">
            {Array.from({ length: 18 }, (_, i) => (
              <img key={i} src={i === 7 ? orgPatternC : pattern[i % 6]} alt="" />
            ))}
          </div>
        </div>
        <div className="org-preview-profile">
          <div className="org-avatar">{name[0].toUpperCase()}</div>
          <img className="org-settings" src={orgSettings} alt="" />
          <div className="org-person-name">{name} <img src={orgVerify} alt="" /></div>
          <div className="org-person-email">{email}</div>
          <div className="org-meta">
            <span><img src={orgTag} alt="" />{pt ? 'Admin' : 'Admin'}</span>
            <i />
            <span><img src={orgCalendar} alt="" />Uzeka ON</span>
            <i />
            <span>{pt ? 'Área de trabalho' : 'Workspace'}</span>
          </div>
        </div>
        <div className="org-preview-company">
          <div className="org-company-label">{pt ? 'Página' : 'Page'}</div>
          <div className="org-company-name"><b>{page[0].toUpperCase()}</b><span>{page}</span></div>
          <div className="org-preview-fields">
            {fields.map(([label, value]) => (
              <div key={label}><span>{label}</span><strong title={value}>{value}</strong></div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
