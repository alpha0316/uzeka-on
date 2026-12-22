import EventsPage, {EventLink} from './EventsPage';
import CreateEvent from './CreateEvent';
import { LiquidMetalBackground } from './LiquidMetalBackground';
import welcomeMobile from './assets/welcome/event-mobile.png';
import ActiveDashboard from './ActiveDashboard';
import React, { useState, useEffect, useRef } from 'react';
import wordmark from './assets/wordmark.svg';
import workspaceBoard from './assets/workspace/overview.png';
import setupPocket from './assets/setup-pocket.png';
import OverviewFolder from './OverviewFolder';
import RecentEventItem from './RecentEventItem';
import WorkspaceHero from './WorkspaceHero';
import overviewAssets from './overviewAssets';
import footerMark from './assets/footer-mark.svg';
import verifyCrowd from './assets/verify-phone-crowd.png';
import verifyPanelMark from './assets/verify-panel-mark.svg';
import verifyFooterMark from './assets/verify-footer-mark.svg';
import createPhone from './assets/create-phone.svg';
import createUser from './assets/create-user.svg';
import createTick from './assets/create-tick.svg';
import createBack from './assets/create-back.svg';
import roleIndividual from './assets/role-individual.svg';
import roleAgency from './assets/role-agency.svg';
import roleTicket from './assets/role-ticket.svg';
import CinematicGlobe from './CinematicGlobe';
import EventJourney from './EventJourney';
import OrganizationPreview from './OrganizationPreview';
import eventClock from './assets/recent-events/clock.svg';
import eventCheck from './assets/recent-events/check.svg';
import eventPlay from './assets/recent-events/play.svg';
import eventLuanda from './assets/recent-events/luanda.svg';
import eventAtlantic from './assets/recent-events/atlantic.svg';
import eventNamibe from './assets/recent-events/namibe.svg';
import orgUser from './assets/org-user.svg';
import orgFooterMark from './assets/org-mark.svg';

/* ═══════════════════════════════════════════════════════════
   1 · ICONS
   ═══════════════════════════════════════════════════════════ */

/* Uzeka "Icons Linear": 24 grid, 1.5 stroke, round caps and joins,
   generous radii, artwork kept inside ~20 of the 24 so weights match. */
const Ic = p => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"
  strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }} {...p} />;
const NavWallet = p => <Ic {...p}><rect x="3" y="6" width="18" height="13" rx="2.5" /><path d="M3 10.5h18" /><circle cx="16.8" cy="14.5" r="1.2" /></Ic>;
const NavTasks = p => <Ic {...p}><path d="M10 7h10M10 12h10M10 17h10" /><path d="m3.5 6.6 1.3 1.3 2.2-2.4M3.5 11.6l1.3 1.3 2.2-2.4M3.5 16.6l1.3 1.3 2.2-2.4" /></Ic>;
const NavTruck = p => <Ic {...p}><path d="M3 7h10v9.5H3z" /><path d="M13 11h4l3 3.2v2.3h-7z" /><circle cx="7" cy="18" r="1.7" /><circle cx="17" cy="18" r="1.7" /></Ic>;
const NavLayers = p => <Ic {...p}><path d="m12 3.5 8.5 4.5L12 12.5 3.5 8z" /><path d="m3.5 12.5 8.5 4.5 8.5-4.5" /></Ic>;
const NavStore = p => <Ic {...p}><path d="M4.5 9.5h15V19a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 19z" /><path d="M3.5 9.5 5 4.5h14l1.5 5" /><path d="M9.5 20.5v-6h5v6" /></Ic>;
const NavBag = p => <Ic {...p}><path d="M5.5 7.5h13l1 13h-15z" /><path d="M9 10.5V7a3 3 0 0 1 6 0v3.5" /></Ic>;
const NavReceipt = p => <Ic {...p}><path d="M6 3.5h12v17l-2-1.3-2 1.3-2-1.3-2 1.3-2-1.3z" /><path d="M9.5 8.5h5M9.5 12.5h5" /></Ic>;
const NavTag = p => <Ic {...p}><path d="M11.4 3.5H20.5v9.1l-8.8 8.8a1.5 1.5 0 0 1-2.1 0l-7-7a1.5 1.5 0 0 1 0-2.1z" /><circle cx="16.4" cy="7.6" r="1.3" /></Ic>;
const NavTicket = p => <Ic {...p}><path d="M3.5 8.5A1.5 1.5 0 0 1 5 7h14a1.5 1.5 0 0 1 1.5 1.5v1.6a2 2 0 0 0 0 3.8v1.6A1.5 1.5 0 0 1 19 17H5a1.5 1.5 0 0 1-1.5-1.5v-1.6a2 2 0 0 0 0-3.8z" /><path d="M14 7.5v9" /></Ic>;
const NavGift = p => <Ic {...p}><rect x="3.5" y="8.5" width="17" height="4.5" rx="1" /><path d="M5 13h14v6.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19.5z" /><path d="M12 8.5v12.5" /><path d="M12 8.5S9.6 3.8 7.6 5.1 10 8.5 12 8.5zM12 8.5s2.4-4.7 4.4-3.4S14 8.5 12 8.5z" /></Ic>;
const NavChevron = p => <Ic {...p} width="14" height="14"><path d="m9 6 6 6-6 6" /></Ic>;

const Mail = p => <Ic {...p}><rect x="2.5" y="5" width="19" height="14" rx="2.5" /><path d="m3.5 7 8.5 6 8.5-6" /></Ic>;
const Phone = p => <Ic {...p}><rect x="7" y="2.5" width="10" height="19" rx="2.5" /><path d="M11 18.5h2" /></Ic>;
const User = p => <Ic {...p}><circle cx="12" cy="8.5" r="3.6" /><path d="M4.8 20a7.2 7.2 0 0 1 14.4 0" /></Ic>;
const Check = p => <Ic {...p}><circle cx="12" cy="12" r="9" /><path d="m8.5 12.3 2.4 2.4 4.6-4.9" /></Ic>;
const Dots = p => <Ic {...p}><circle cx="12" cy="12" r="9" /><path d="M8.5 12h.01M12 12h.01M15.5 12h.01" strokeWidth="2.4" /></Ic>;
const Arrow = p => <Ic {...p} width="15" height="15"><path d="M14 6l-6 6 6 6" /></Ic>;
/* heavier than the 1.5 linear set on purpose — it's the one mark in a
   modal, carrying the whole message, not an inline affordance */
const XMark = p => <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="var(--danger)"
  strokeWidth="2.6" strokeLinecap="round" aria-hidden="true" {...p}><path d="M6.8 6.8l10.4 10.4M17.2 6.8L6.8 17.2" /></svg>;

/* user + magnifier: "we looked, and there's no account there" */
const UserFind = p => <Ic {...p} width="17" height="17">
  <circle cx="9.5" cy="7.5" r="3.4" /><path d="M3.2 19.5a6.4 6.4 0 0 1 10.3-5.1" />
  <circle cx="17" cy="16.5" r="3.5" /><path d="m19.6 19.1 1.9 1.9" />
</Ic>;
const Building = p => <Ic {...p} width="16" height="16"><rect x="4.5" y="3.5" width="15" height="17" rx="2" /><path d="M9 8h2M13 8h2M9 12h2M13 12h2M10 20.5v-4h4v4" /></Ic>;
const Solo = p => <Ic {...p} width="16" height="16"><circle cx="12" cy="7.5" r="3.5" /><path d="M5.5 20.5a6.5 6.5 0 0 1 13 0" /></Ic>;
const Case = p => <Ic {...p} width="16" height="16">
  <rect x="2.8" y="7" width="18.4" height="13" rx="2.3" />
  <path d="M8.6 7V5.4A1.9 1.9 0 0 1 10.5 3.5h3a1.9 1.9 0 0 1 1.9 1.9V7" />
  <path d="M2.8 12.6h18.4" />
</Ic>;
/* ── dashboard set, same 1.5 stroke on a 24 grid ── */
const Home = p => <Ic {...p}><path d="M3.6 10.4 12 3.8l8.4 6.6" /><path d="M5.6 9.4V20h12.8V9.4" />
  <path d="M9.8 20v-5.4h4.4V20" /></Ic>;
const Cal = p => <Ic {...p}><rect x="3.2" y="5" width="17.6" height="16" rx="2.6" />
  <path d="M3.2 9.8h17.6M8.2 3v4M15.8 3v4" /></Ic>;
const Team = p => <Ic {...p}><circle cx="9.4" cy="8.2" r="3.3" />
  <path d="M3.4 19.6a6 6 0 0 1 12 0" /><path d="M16.2 5.3a3.3 3.3 0 0 1 0 6.3" />
  <path d="M17.4 14.2a6 6 0 0 1 3.2 5.4" /></Ic>;
const Find = p => <Ic {...p}><circle cx="11" cy="11" r="6.6" /><path d="m15.8 15.8 4.2 4.2" /></Ic>;
const Gear = p => <Ic {...p}><circle cx="12" cy="12" r="3.1" />
  <path d="M19.5 14.3a1.6 1.6 0 0 0 .3 1.8l.1.1a1.9 1.9 0 1 1-2.7 2.7l-.1-.1a1.6 1.6 0 0 0-2.7 1.1v.3a1.9 1.9 0 1 1-3.8 0v-.2a1.6 1.6 0 0 0-2.8-1.1l-.1.1a1.9 1.9 0 1 1-2.7-2.7l.1-.1a1.6 1.6 0 0 0-1.1-2.7h-.3a1.9 1.9 0 1 1 0-3.8h.2a1.6 1.6 0 0 0 1.1-2.8l-.1-.1a1.9 1.9 0 1 1 2.7-2.7l.1.1a1.6 1.6 0 0 0 1.8.3h.1a1.6 1.6 0 0 0 1-1.5v-.3a1.9 1.9 0 1 1 3.8 0v.2a1.6 1.6 0 0 0 2.7 1.1l.1-.1a1.9 1.9 0 1 1 2.7 2.7l-.1.1a1.6 1.6 0 0 0-.3 1.8v.1a1.6 1.6 0 0 0 1.5 1h.3a1.9 1.9 0 1 1 0 3.8h-.2a1.6 1.6 0 0 0-1.5 1z" /></Ic>;
const Out = p => <Ic {...p} width="17" height="17"><path d="M14.2 16.4v2.2a2 2 0 0 1-2 2H5.4a2 2 0 0 1-2-2V5.4a2 2 0 0 1 2-2h6.8a2 2 0 0 1 2 2v2.2" />
  <path d="M17.6 8.6 21 12l-3.4 3.4M20.4 12H9.2" /></Ic>;
const UpDn = p => <Ic {...p} width="14" height="14" strokeWidth="1.8"><path d="m8 9.6 4-4 4 4M8 14.4l4 4 4-4" /></Ic>;
const Plus = p => <Ic {...p} width="16" height="16"><path d="M12 5.4v13.2M5.4 12h13.2" /></Ic>;
const Spark = p => <Ic {...p} width="16" height="16"><path d="M12 3.6 13.7 9 19 10.7 13.7 12.4 12 17.8 10.3 12.4 5 10.7 10.3 9z" />
  <path d="M18.6 16.2l.6 1.9 1.8.6-1.8.6-.6 1.9-.6-1.9-1.9-.6 1.9-.6z" /></Ic>;
const Side = p => <Ic {...p} width="16" height="16"><rect x="3.2" y="4.4" width="17.6" height="15.2" rx="2.4" />
  <path d="M9.6 4.4v15.2" /></Ic>;

/* ── Uzeka Bold set ──
   Read off your filled sheet, not invented: one solid body per glyph with
   the detail cut OUT of it rather than drawn on top, chunky round-capped
   knockouts, and hairline white gutters where two masses meet. The fill
   runs evenodd so an enclosed subpath punches a hole. Shapes sit on the
   same 24 grid as the Linear set but carry more of the box, the way the
   Bold sheet does. */
const Fi = p => <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" stroke="none"
  fillRule="evenodd" clipRule="evenodd" style={{ flexShrink: 0 }} {...p} />;

/* house as one mass; the doorway is a notch in the contour, with the same
   corner rounding the Bold rectangles carry */
const HomeF = p => <Fi {...p}>
  <path d="M10.96 2.74a1.72 1.72 0 0 1 2.08 0l7.9 6.03c.42.33.66.83.66 1.36v8.52a2.85 2.85 0 0 1-2.85 2.85h-3.4v-5.33c0-.78-.63-1.4-1.4-1.4h-3.9c-.77 0-1.4.62-1.4 1.4v5.33h-3.4A2.85 2.85 0 0 1 2.4 18.65v-8.52c0-.53.24-1.03.66-1.36z" />
</Fi>;

/* one solid card with two hangers; the header rule and the date marks are
   cut out of it, not laid over it */
const CalF = p => <Fi {...p}>
  <path d="M7.75 1.85c.66 0 1.2.54 1.2 1.2v1.2h6.1v-1.2a1.2 1.2 0 1 1 2.4 0v1.26a3.75 3.75 0 0 1 3.35 3.73v10.51a3.75 3.75 0 0 1-3.75 3.75H6.95a3.75 3.75 0 0 1-3.75-3.75V8.24a3.75 3.75 0 0 1 3.35-3.73V3.05c0-.66.54-1.2 1.2-1.2zM3.2 9.35v1.45h17.6V9.35zM7.6 13.6a1.05 1.05 0 1 0 0 2.1 1.05 1.05 0 0 0 0-2.1zm4.4 0a1.05 1.05 0 1 0 0 2.1 1.05 1.05 0 0 0 0-2.1zm4.4 0a1.05 1.05 0 1 0 0 2.1 1.05 1.05 0 0 0 0-2.1z" />
</Fi>;

/* two masses with a hairline gutter between them, as the Bold sheet keeps
   overlapping shapes legible */
const TeamF = p => <Fi {...p}>
  <path d="M9.15 3.6a4.05 4.05 0 1 1 0 8.1 4.05 4.05 0 0 1 0-8.1zm0 9.5c4.03 0 7.25 2.63 7.25 5.95 0 .97-.79 1.75-1.76 1.75H3.66c-.97 0-1.76-.78-1.76-1.75 0-3.32 3.22-5.95 7.25-5.95z" />
  <path d="M17.05 4.95a3.05 3.05 0 1 1 0 6.1 3.05 3.05 0 0 1 0-6.1zm.5 7.55c3.02 0 5.45 1.98 5.45 4.5 0 .9-.73 1.63-1.63 1.63h-3.5c-.23-2.3-1.5-4.3-3.4-5.56a8.6 8.6 0 0 1 3.08-.57z" />
</Fi>;

/* chunky teeth, a round hole punched clean through */
const GearF = p => <Fi {...p}>
  <path d="M13.52 1.9c.62 0 1.15.45 1.25 1.06l.26 1.6c.5.19.97.42 1.4.7l1.5-.57a1.27 1.27 0 0 1 1.54.56l1.47 2.55c.31.53.2 1.21-.27 1.62l-1.23 1.07a7.6 7.6 0 0 1 0 1.82l1.23 1.07c.47.41.58 1.09.27 1.62l-1.47 2.55c-.31.54-.96.77-1.54.56l-1.5-.57c-.43.28-.9.51-1.4.7l-.26 1.6a1.27 1.27 0 0 1-1.25 1.06h-2.94c-.62 0-1.15-.45-1.25-1.06l-.26-1.6c-.5-.19-.97-.42-1.4-.7l-1.5.57a1.27 1.27 0 0 1-1.54-.56l-1.47-2.55a1.27 1.27 0 0 1 .27-1.62l1.23-1.07a7.6 7.6 0 0 1 0-1.82L3.26 9.42a1.27 1.27 0 0 1-.27-1.62l1.47-2.55c.31-.54.96-.77 1.54-.56l1.5.57c.43-.28.9-.51 1.4-.7l.26-1.6A1.27 1.27 0 0 1 10.41 1.9zM12 8.55a3.45 3.45 0 1 0 0 6.9 3.45 3.45 0 0 0 0-6.9z" />
</Fi>;

const Bell = p => <Ic {...p} width="17" height="17">
  <path d="M18 9.2a6 6 0 1 0-12 0c0 5-2.1 6.4-2.1 6.4h16.2S18 14.2 18 9.2z" />
  <path d="M13.6 19.4a1.9 1.9 0 0 1-3.2 0" />
</Ic>;

const Www = p => <Ic {...p} width="16" height="16">
  <circle cx="12" cy="12" r="8.6" /><path d="M3.4 12h17.2" />
  <path d="M12 3.4a13 13 0 0 1 0 17.2a13 13 0 0 1 0-17.2z" />
</Ic>;
const Venue = p => <Ic {...p} width="16" height="16"><path d="M3.5 10 12 4l8.5 6" /><path d="M5.5 10v10h13V10" /><path d="M10 20.5V14h4v6.5" /></Ic>;
/* Wallet with a corner badge — the host outline stops short so the
   badge sits in clear air, the way the Money / Linear sheet does it. */
const Wallet = p => (
  <Ic {...p}>
    <path d="M19 10.1V8.1A2.1 2.1 0 0 0 16.9 6H4.1A2.1 2.1 0 0 0 2 8.1v8A2.1 2.1 0 0 0 4.1 18.2h7" />
    <path d="M2.4 8 14.6 4.4a1.5 1.5 0 0 1 1.9 1l.3 .9" />
    <path d="M19 10.9v3.5h-2.4a1.75 1.75 0 0 1 0-3.5z" />
    <circle cx="17.9" cy="18.1" r="4" />
    <path d="M17.9 16.2v3.8M16 18.1h3.8" />
  </Ic>
);
/* Ticket with its waist notches and a perforation run */
const Ticket = p => (
  <Ic {...p}>
    <path d="M4 10V8a1.6 1.6 0 0 1 1.6-1.6h12.8A1.6 1.6 0 0 1 20 8v2a2.4 2.4 0 0 0 0 4.8V17a1.6 1.6 0 0 1-1.6 1.6H5.6A1.6 1.6 0 0 1 4 17v-2.2a2.4 2.4 0 0 0 0-4.8z" />
    <path d="M9.6 6.9v1.7M9.6 11.3v1.7M9.6 15.7v1.7" />
  </Ic>
);
/* Receipt with the torn bottom edge */
const Receipt = p => (
  <Ic {...p}>
    <path d="M5 4.6A1.6 1.6 0 0 1 6.6 3h10.8A1.6 1.6 0 0 1 19 4.6v16.1l-2.33-1.6-2.34 1.6-2.33-1.6-2.34 1.6L7.33 19.1 5 20.7z" />
    <path d="M8.6 8.2h6.8M8.6 11.7h6.8M8.6 15.2h3.6" />
  </Ic>
);
const Star = p => <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" {...p}>
  <path d="m12 2.5 2.9 6.1 6.6.9-4.8 4.7 1.2 6.6L12 17.7l-5.9 3.1 1.2-6.6L2.5 9.5l6.6-.9z" /></svg>;

/* ═══════════════════════════════════════════════════════════
   2 · COPY
   ═══════════════════════════════════════════════════════════ */

const T = {
  en: {
    on: 'ON', of: (n, t) => `Step ${n} of ${t}`,
    signinTitle: 'Get Started With Uzeka ON',
    signinSub: 'Sell tickets, run the door and settle after the event.', withEmail: 'Continue With Email', withPhone: 'Continue with phone',
    phone: 'Mobile phone', phoneLabel: 'Phone Number', email: 'Email', country: 'Country code', ci: 3,
    emailPh: 'you@company.ao', phonePh: '923 000 111',
    phoneHelp: 'Type it with or without the leading 0 — the code arrives by SMS.',
    emailHelp: 'The code arrives by email.',
    invalid: 'Enter a valid email address.',
    invalidP: 'That doesn’t look like a mobile number for this country.',
    cont: 'Continue', checking: 'Checking…',
    legal: ['By signing up you agree to the Uzeka ', 'Privacy Policy', ' and ', 'Terms of Use', '.'],
    or: 'or', haveAcct: 'Already have an account?', login: 'Login',
    ccSearch: 'Search country / region', cancel: 'Cancel', ccNone: 'No country matches that',
    loginTitle: 'Welcome Back', loginSub: 'Sign in to your Uzeka ON workspace.',
    loginCodeSub: 'Signing you in. We sent a code to ',
    noAcct: 'New to Uzeka ON?', signupLink: 'Create an account',

    nf: {
      titleE: 'No Uzeka account for this email',
      titleP: 'No Uzeka account for this number',
      body: ['Uzeka ON runs on your ', 'Uzeka account', '. Check it for a typo, or ', 'create one',
        ' — it takes a minute and brings you straight back here.'],
      didYou: 'Did you mean',
      edit: 'Edit', join: 'Create account'
    },

    confirmTitle: 'Confirm it’s you', confirmSub: 'We sent a code to ',
    confirmSubNew: 'Setting up your Uzeka account. We sent a code to ',
    codeBadT: 'Incorrect code entered',
    codeBadB: ['Please ', 'check the code', ' and try again.'],
    gotIt: 'Got it',
    code: 'Code', resend: 'Request new code', another: 'Use another contact',

    createTitle: 'Create your account', createSub: 'Your Uzeka account — the same one as the Uzeka app.',
    name: 'Name', fullName: 'Full Name', namePh: 'Your Full Name',
    nameHelp: 'This is the name guests see on invitations.',
    confirmed: 'Confirmed',
    emailWhy: 'Where tickets, receipts and settlement statements go.',
    phoneWhy: 'Used for door alerts and signing in to the scanner.',

    eyebrow: 'Create account',
    roleTitle: 'How will you use Uzeka ON?', roleSub: 'Choose the one that sounds most like you.',
    /* [id, title, description] — the id is what gets stored, so the
       choice survives a switch between EN and PT */
    roles: [
      ['individual', 'Individual',
       'You organise your own events, in your own name: a wedding, a birthday, a conference of yours. It starts with the invitations.'],
      ['agency', 'Agency',
       'You organise events for clients, companies or individuals, with your team: invitations, budget and the door of each event.'],
      ['producer', 'Event producer',
       'You produce and sell your own events — concerts, parties, festivals — with tickets on sale in the Uzeka app.']
    ],
    orgPageTitle: 'Your Page', agencyAddrPh: 'agency-name', producerAddrPh: 'production-name',
    orgSub: 'The name and address of your page. You can change the name and logo later.',
    /* their step 5 names the thing after the role picked in step 4 */
    orgFor: {
      individual: { title: 'Your page', label: 'Your Name', ph: 'Your Full Name' },
      agency:     { title: 'Your agency', label: 'Agency Name', ph: 'Your Agency Name' },
      producer:   { title: 'Your production company', label: 'Production Company Name', ph: 'Your Production Company Name' }
    },
    addr: 'Address', addrPh: 'your-name',
    addrFree: 'Available.', addrTaken: 'Already taken — try another.',
    addrChecking: 'Checking…', addrShort: 'At least 3 characters.',
    finish: 'Create organization and enter', back: 'Go back',
    done: 'All five steps complete — your organiser account is ready.',
    foot: 'Developed with love by Uzeka',

    /* panels */
    pProofE: 'Welcome To Uzeka 👋🏽', pProofH: n => `Live In Over ${n} Countries.`,
    pProofP: 'Organisers sign up from any of these, sell in Kwanza and settle to a local bank.',
    proofStats: [['4.9', 'average organiser rating'], ['56K+', 'tickets scanned at the door'],
      ['99.9%+', 'scanner uptime, Wi-Fi or not'], ['{n}', 'countries on the network']],
    pFeatE: 'WHAT YOU GET', pFeatH: 'Everything from the invitation to the door.',
    pFeatP: 'One account covers selling, scanning and getting paid.',
    feats: [
      ['Sell in Kwanza', 'Multicaixa Express, pay by reference or cash at the point.'],
      ['Scan at the door', 'The scanner keeps working when the venue Wi-Fi does not.'],
      ['Settle to your bank', 'Your share lands after the event, with the breakdown itemised.']
    ],
    pDashE: 'YOUR WORKSPACE', pDashH: 'Every event, one screen.',
    pDashP: 'Sales, guests and door traffic update live while the event runs.',
    pRevE: 'WHAT ORGANISERS SAY', pRevH: 'Built with the people running the door.',
    pRevP: 'Sample quotes — swap for real ones once you have sign-off.',
    reviews: [
      ['We stopped printing guest lists entirely. The door moves at twice the speed it used to.',
        'Dado Pereira', 'Event producer', 'Kalema Live', '#DB225C'],
      ['Settlement used to take a week of phone calls. Now it just arrives, itemised.',
        'Lúcia Fernandes', 'Agency', 'Casa Marítima', '#1791E5'],
      ['Pay by reference opened us up to people without cards. That turned out to be half the room.',
        'Edu Catumbela', 'Event producer', 'Sambizanga Nights', '#17A55C'],
      ['The scanner kept working when the venue Wi-Fi died. Nobody in the queue noticed.',
        'Rita Nunes', 'Agency', 'Festival do Namibe', '#7C4DDB']
    ],
    revStats: [['56K+', 'tickets scanned'], ['2.4K', 'events run'], ['99.9%', 'door uptime']],
    pAcctE: 'ALMOST THERE', pAcctH: 'Here’s your account so far.',
    pAcctP: 'This fills in as you type — nothing is saved until you finish.',
    close: 'Close',
    dash2: {
      home: 'Home', events: 'Events', team: 'Team', org: 'Organization',
      recent: 'Recent events', workspace: 'Workspace', settings: 'Settings',
      search: 'Search', alerts: 'Notifications', another: 'Create organization',
      switch: 'Switch organization', roles: { admin: 'Admin', member: 'Member' },
      none: 'No events yet. The first one you create will show up here.',
      admin: 'Administrator', signout: 'Sign out', collapse: 'Collapse sidebar',
      menu: 'Open menu', treatment: 'Sidebar treatment', skinA: 'Panel', skinB: 'Flush',
      welcome: 'Welcome, Prince',
      welcomeP: 'It all starts with an event: give it a name, a date and a place, then gather the guests, send the invitations and set up the door. Step by step.',
      first: 'Create the first event', assistant: 'Assistant'
    },
    wz: {
      title: 'New event',
      sub: 'It lives on Uzeka — on sale or by invitation — and here with the guests, the door and the budget.',
      step: (n, tot) => `Step ${n} of ${tot}`,
      steps: ['Type', 'Event', 'When', 'Where', 'Tickets', 'Page', 'Publish'],
      q: 'What kind of event is this?',
      types: [
        ['Gala, conference, dinner', 'By invitation', 'A private event: only the people you invite get in.'],
        ['Concert, party, festival', 'On sale on Uzeka', 'A public event: tickets sell in the Uzeka app and on the web.'],
        ['Launch, gala with ticket sales', 'Both', 'Invited guests and tickets on sale, in the same event.']
      ],
      hint: 'Your organisation usually picks “Both”. You can change this later.'
    },
    acctName: 'Your name', acctEmail: 'Email', acctPhone: 'Phone', acctRole: 'Working as', acctOrg: 'Organisation',
    pending: 'Not set yet',

    dash: { overview: 'Overview', sold: 'Tickets sold', rev: 'Revenue', gala: 'End of year gala',
      conf: '184 of 256 confirmed', recent: 'RECENT CHECK-INS', door: 'Door 2',
      nav: ['Overview', 'Events', 'Guests', 'Tickets', 'Finance'] }
  },
  pt: {
    on: 'ON', of: (n, t) => `Passo ${n} de ${t}`,
    signinTitle: 'Comece com o Uzeka ON',
    signinSub: 'Venda bilhetes, controle a porta e receba depois do evento — com a mesma conta da app Uzeka.', withEmail: 'Continuar com email', withPhone: 'Continuar com telemóvel',
    phone: 'Telemóvel', email: 'Email', country: 'Indicativo do país', ci: 2,
    emailPh: 'voce@empresa.ao', phonePh: '923 000 111',
    phoneHelp: 'Escreva com ou sem o 0 à frente — o código chega por SMS.',
    emailHelp: 'O código chega por email.',
    invalid: 'Introduza um email válido.',
    invalidP: 'Isto não parece um número de telemóvel deste país.',
    cont: 'Continuar', checking: 'A verificar…',
    legal: ['Ao criar conta, concorda com a ', 'Política de Privacidade', ' e os ', 'Termos de Uso', ' do Uzeka.'],
    or: 'ou', haveAcct: 'Já tem conta?', login: 'Entrar',
    ccSearch: 'Procurar país / região', cancel: 'Cancelar', ccNone: 'Nenhum país corresponde',
    loginTitle: 'Bem-vindo De Volta', loginSub: 'Entre no seu espaço Uzeka ON.',
    loginCodeSub: 'A entrar na sua conta. Enviámos um código para ',
    noAcct: 'Novo no Uzeka ON?', signupLink: 'Criar conta',

    nf: {
      titleE: 'Nenhuma conta Uzeka com este email',
      titleP: 'Nenhuma conta Uzeka com este número',
      body: ['O Uzeka ON funciona com a sua ', 'conta Uzeka', '. Verifique se há um erro de escrita, ou ',
        'crie uma', ' — demora um minuto e volta logo para aqui.'],
      didYou: 'Queria dizer',
      edit: 'Corrigir', join: 'Criar conta'
    },

    confirmTitle: 'Confirme que é você', confirmSub: 'Enviámos um código para ',
    confirmSubNew: 'A criar a sua conta Uzeka. Enviámos um código para ',
    codeBadT: 'Código incorreto',
    codeBadB: ['', 'Verifique o código', ' e tente novamente.'],
    gotIt: 'Entendi',
    code: 'Código', resend: 'Pedir novo código', another: 'Usar outro contacto',

    createTitle: 'Crie a sua conta', createSub: 'A sua conta Uzeka — a mesma da app Uzeka.',
    name: 'Nome', fullName: 'Nome completo', namePh: 'O seu nome completo',
    nameHelp: 'É este o nome que os convidados veem nos convites.',
    confirmed: 'Confirmado',
    emailWhy: 'Para onde vão os bilhetes, recibos e extratos de liquidação.',
    phoneWhy: 'Usado para alertas na porta e para entrar no scanner.',

    eyebrow: 'Criar conta',
    roleTitle: 'Como vai usar o Uzeka ON?', roleSub: 'Escolha o que mais se parece consigo.',
    roles: [
      ['individual', 'Individual',
       'Organiza os seus próprios eventos, em seu nome: um casamento, um aniversário, uma conferência sua. Começa pelos convites.'],
      ['agency', 'Agência',
       'Organiza eventos para clientes, empresas ou particulares, com a sua equipa: convites, orçamento e porta de cada evento.'],
      ['producer', 'Produtor de eventos',
       'Produz e vende os seus eventos — concertos, festas, festivais — com bilhetes à venda na app Uzeka.']
    ],
    orgPageTitle: 'A sua página', agencyAddrPh: 'nome-da-agencia', producerAddrPh: 'nome-da-produtora',
    orgSub: 'O nome e o endereço da sua página. Pode mudar o nome e o logótipo mais tarde.',
    orgFor: {
      individual: { title: 'A sua página', label: 'O seu nome', ph: 'O seu nome completo' },
      agency:     { title: 'A sua agência', label: 'Nome da agência', ph: 'ex. ALPHA Eventos' },
      producer:   { title: 'A sua produtora', label: 'Nome da produtora', ph: 'ex. Luanda Live' }
    },
    addr: 'Endereço', addrPh: 'o-seu-nome',
    addrFree: 'Disponível.', addrTaken: 'Já está em uso — tente outro.',
    addrChecking: 'A verificar…', addrShort: 'Pelo menos 3 caracteres.',
    finish: 'Criar organização e entrar', back: 'Voltar',
    done: 'Os cinco passos estão completos — a sua conta de organizador está pronta.',
    foot: 'Desenvolvido com amor pelo Uzeka',

    pProofE: 'ONDE O UZEKA FUNCIONA', pProofH: n => `Presente em ${n} países.`,
    pProofP: 'Os organizadores registam-se a partir de qualquer um destes, vendem em Kwanza e recebem num banco local.',
    proofStats: [['4,9', 'avaliação média dos organizadores'], ['56 mil+', 'bilhetes validados na porta'],
      ['99,9%', 'scanner disponível, com ou sem Wi-Fi'], ['{n}', 'países na rede']],
    pFeatE: 'O QUE RECEBE', pFeatH: 'Tudo, do convite à porta.',
    pFeatP: 'Uma conta cobre vender, validar e receber.',
    feats: [
      ['Venda em Kwanza', 'Multicaixa Express, pagamento por referência ou dinheiro no ponto.'],
      ['Valide na porta', 'O scanner continua a funcionar quando o Wi-Fi do espaço falha.'],
      ['Receba no seu banco', 'A sua parte chega depois do evento, com a discriminação toda.']
    ],
    pDashE: 'O SEU ESPAÇO', pDashH: 'Cada evento, num só ecrã.',
    pDashP: 'Vendas, convidados e entradas atualizam ao vivo durante o evento.',
    pRevE: 'O QUE DIZEM OS ORGANIZADORES', pRevH: 'Feito com quem está na porta.',
    pRevP: 'Citações de exemplo — substitua pelas reais depois da aprovação.',
    reviews: [
      ['Deixámos de imprimir listas de convidados. A porta anda ao dobro da velocidade de antes.',
        'Dado Pereira', 'Produtor de eventos', 'Kalema Live', '#DB225C'],
      ['A liquidação levava uma semana de telefonemas. Agora chega sozinha, toda discriminada.',
        'Lúcia Fernandes', 'Agência', 'Casa Marítima', '#1791E5'],
      ['O pagamento por referência abriu-nos a quem não tem cartão. Era metade da sala.',
        'Edu Catumbela', 'Produtor de eventos', 'Sambizanga Nights', '#17A55C'],
      ['O scanner continuou a funcionar quando o Wi-Fi do espaço caiu. Ninguém na fila deu por isso.',
        'Rita Nunes', 'Agência', 'Festival do Namibe', '#7C4DDB']
    ],
    revStats: [['56 mil+', 'bilhetes validados'], ['2,4 mil', 'eventos realizados'], ['99,9%', 'porta disponível']],
    pAcctE: 'QUASE LÁ', pAcctH: 'A sua conta até agora.',
    pAcctP: 'Isto preenche-se enquanto escreve — nada é guardado até concluir.',
    close: 'Fechar',
    dash2: {
      home: 'Início', events: 'Eventos', team: 'Equipa', org: 'Organização',
      recent: 'Eventos recentes', workspace: 'Espaço', settings: 'Definições',
      search: 'Procurar', alerts: 'Notificações', another: 'Criar organização',
      switch: 'Mudar de organização', roles: { admin: 'Admin', member: 'Membro' },
      none: 'Ainda não há eventos. O primeiro que criar aparece aqui.',
      admin: 'Administrador', signout: 'Sair', collapse: 'Recolher barra lateral',
      menu: 'Abrir menu', treatment: 'Estilo da barra lateral', skinA: 'Painel', skinB: 'Encostada',
      welcome: 'Bem-vindo, Prince',
      welcomeP: 'Tudo começa com um evento: dê-lhe um nome, uma data e um lugar, depois reúna os convidados, envie os convites e prepare a porta. Passo a passo.',
      first: 'Criar o primeiro evento', assistant: 'Assistente'
    },
    wz: {
      title: 'Novo evento',
      sub: 'Fica no Uzeka — à venda ou por convite — e aqui com os convidados, a porta e o orçamento.',
      step: (n, tot) => `Passo ${n} de ${tot}`,
      steps: ['Tipo', 'Evento', 'Quando', 'Onde', 'Bilhetes', 'Página', 'Publicar'],
      q: 'Como é este evento?',
      types: [
        ['Gala, conferência, jantar', 'Por convite', 'Um evento privado: só entra quem convidar.'],
        ['Concerto, festa, festival', 'À venda no Uzeka', 'Um evento público: os bilhetes vendem-se na app e na web Uzeka.'],
        ['Lançamento, gala com venda', 'Os dois', 'Convidados por convite e bilhetes à venda, no mesmo evento.']
      ],
      hint: 'A sua organização costuma escolher «Os dois». Pode mudar mais tarde.'
    },
    acctName: 'O seu nome', acctEmail: 'Email', acctPhone: 'Telemóvel', acctRole: 'Trabalha como', acctOrg: 'Organização',
    pending: 'Por definir',

    dash: { overview: 'Resumo', sold: 'Bilhetes vendidos', rev: 'Receita', gala: 'Gala de fim de ano',
      conf: '184 de 256 confirmados', recent: 'ENTRADAS RECENTES', door: 'Porta 2',
      nav: ['Resumo', 'Eventos', 'Convidados', 'Bilhetes', 'Finanças'] }
  }
};

/* ═══════════════════════════════════════════════════════════
   3 · PANEL — one scene per step
   ═══════════════════════════════════════════════════════════ */

const GUESTS = [
  ['AM', '#7C4DDB', 'Ana Miguel', 'Mesa 4'],
  ['JS', '#D2AA19', 'João Silva', 'Geral'],
  ['BC', '#1791E5', 'Bruna Costa', 'VIP']
];
const FEAT_ICONS = [Wallet, Ticket, Receipt];

/**
 * Generative canvas backgrounds, in the spirit of Stripe's section art.
 *  burst  — rays fanning from a point below the fold, blue into amber
 *  ribbon — stacked sine curves reading as one iridescent sheet
 * Both honour prefers-reduced-motion by painting a single frame and stopping.
 */
function MotionBg({ kind }) {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    let w = 0, h = 0, t = 0, raf = 0, stopped = false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const size = () => {
      const r = cv.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, Math.round(r.width));
      h = Math.max(1, Math.round(r.height));
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    /* deterministic rays, so the picture is stable across resizes */
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const RAYS = Array.from({ length: 190 }, () => ({
      a: -Math.PI / 2 + (rnd() - 0.5) * Math.PI * 0.98,
      len: 0.34 + rnd() * 0.66,
      ph: rnd() * Math.PI * 2,
      sp: 0.35 + rnd() * 0.75,
      warm: rnd(),
      lw: 0.55 + rnd() * 1.05
    }));

    const burst = () => {
      ctx.clearRect(0, 0, w, h);
      const ox = w * 0.5, oy = h * 1.03;
      const R = Math.hypot(w * 0.62, h);
      /* Primary #1791E5 and Warning #D2AA19 — the system's own
         "blue for an event, gold for a standalone point" pairing. */
      const g = ctx.createRadialGradient(ox, oy, 0, ox, oy, R * 0.92);
      g.addColorStop(0, 'rgba(210,170,25,0.6)');
      g.addColorStop(0.22, 'rgba(23,145,229,0.2)');
      g.addColorStop(0.62, 'rgba(23,145,229,0.12)');
      g.addColorStop(1, 'rgba(244,244,244,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      for (const r of RAYS) {
        const L = R * r.len * (0.87 + 0.13 * Math.sin(t * r.sp + r.ph));
        const x = ox + Math.cos(r.a) * L, y = oy + Math.sin(r.a) * L;
        const col = r.warm < 0.42
          ? `rgba(23,145,229,${0.18 + 0.42 * (1 - r.warm)})`
          : `rgba(210,170,25,${0.2 + 0.45 * (1 - r.warm)})`;
        ctx.strokeStyle = col;
        ctx.lineWidth = r.lw;
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(x, y); ctx.stroke();
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.arc(x, y, r.lw * 0.85, 0, 6.2832); ctx.fill();
      }
    };

    const ribbon = () => {
      ctx.clearRect(0, 0, w, h);
      const N = 64, step = Math.max(5, Math.round(w / 110));
      for (let i = 0; i < N; i++) {
        const p = i / (N - 1);
        const a = 0.07 + 0.3 * Math.sin(Math.PI * p);
        /* Secondary → Advance → Primary */
        const grad = ctx.createLinearGradient(0, 0, w, 0);
        grad.addColorStop(0, `rgba(219,34,92,${a})`);
        grad.addColorStop(0.48, `rgba(124,77,219,${a * 1.15})`);
        grad.addColorStop(1, `rgba(23,145,229,${a})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = 0; x <= w; x += step) {
          const u = x / w;
          const env = Math.pow(Math.sin(Math.PI * u), 1.25);
          const y = h * 0.56
            + Math.sin(u * 3.1 + t * 0.42 + p * 1.5) * h * 0.15 * env
            + (p - 0.5) * h * 0.46 * env * (0.55 + 0.45 * Math.sin(u * 2.1 + t * 0.26));
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    };

    const paint = kind === 'ribbon' ? ribbon : burst;
    const frame = () => {
      if (stopped) return;
      t += 0.011;
      paint();
      raf = requestAnimationFrame(frame);
    };

    size();
    if (reduced) { t = 1.2; paint(); } else frame();

    const ro = new ResizeObserver(() => { size(); paint(); });
    ro.observe(cv);
    return () => { stopped = true; cancelAnimationFrame(raf); ro.disconnect(); };
  }, [kind]);

  return <canvas ref={ref} className="mbg" aria-hidden="true" />;
}

/* ═══════════════════════════════════════════════════════════
   GLOBE — the countries Uzeka takes sign-ups from
   Land comes from a 480×240 equirectangular bitmask packed into
   base64 below, rasterised offline from Natural Earth 50m, so the
   coastlines are real and the page carries no map dependency.
   ═══════════════════════════════════════════════════════════ */

const MW = 480, MH = 240;
const LAND_MASK = 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJ///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////gAAP/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////3PAAAAAAAAAAAAAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////////4AAAAAAAAAAAAAQ//8AAAAB74AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////AAAAAAA98AAAB////8AAHAAP+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADv/////4///////////wAAAAAP///h4AAP/fwAABwAAf/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIH+7////+P//////////+AAAAAAP///cAAAAAAAAAAgAAD//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH+D//f///7///////////6AAAAAAP//xgAAAAAAAAAAAAAAA//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/8Ofvzv//h////////////gAAAAAA/n8AAAAAAAAAAAAADAAz9AAAAAAAAAAAAAAAAAAAAAAAAAAAAA/+HHP////+Af///////////AAAAAAAfAAAAAAAAAAHwAAADAfP//gAAAAAABwAAAAAAAAAAAAAAAAAAD/////3///4AH///////////AAAAAAAAAAAAAAAAA//wAAAAH////wAAAA3/ABAAAAAAAAAAAAAAAAAAAv////////wAAAB/////////gAAAAAAAAAAAAAAAP/wAAAwf/////wAAAA///8AAAAAAAAAAAAAAAAAAf7f/wBf3//4AAAAf///////+gAAAAAAAQAAAAAAAf4AAAAD//////wAAAAn+D4AAAAAAAAAAAAAAAAAAf/4AeP7/Pv+AAAAf///////8AAAAAAAAAAAAAAAB/gACDB////////4PwAw/AAAAAAAAAAAAAAAAAAAAf///+f/+///gAAAH///////4AAAAAAAAAAAAAAAD8AAPvv//////////+AA/AAAAAAAAAAAAAAAAAAAA////8f/8///4AAAH///////gAAAAAAAAAAAAAAAP4AAf3///////////+AB//wAAAAAA8AAAAwAAAAAA/3//+D/5////wAAH///////wAAAAAAAAAAAAAAAP4AB/////////////+f///+AAAAAD8AAAP/2AAAAEGD///mH4////+AAB///////wABwAAAAAB/+AAAAH+AD/v//////////////////+AAADAAAD////8AH/fB///+38f////gAD///////wAAAAAAAA///wAAAAB+B/v//////////////////8Ad/wAAAH/////7///+//////x////wAD//////+AAAAAAAAP////gADwg///v///////////////////////8AB/////////////////7/J//wAA//////wAAAAAAAA/////8Hz//////////////////////////////gA/////////////////7/L//+AA/////wAAAAAAAAB//////j//////3/////////////////////////AH//////////////////Bz//wA////8AAAAAAAAAA//////7//////f/////////////////////////x//////////////////+AP//4A////4AD/+AAAAAD///////////////////////////////////////3//////////////////8D//vgA////AAH//AAAAAH////+D///////////////////////////////h+B//////////////////+H///AAP//gAAH//AAAAAP/+P//////////////////////////////////AeAb//////////////////j//8AAP//gAAB/+AAAAB//+//////////////////////////////////+AD8P////////////////HznB/+AAH//AAAAPgAAAAH//////////////////////////////////////AAQf///////////////+AOf+f+AAD/+AAAAAAAMAAf//j///////////////////////////////////AAA////////////////4AM//j8AAB/8AAAAAAAMAA///D//////////////////////////////////gAAA////////////////gAAH/8EAAA/8AAAAAAAMCA///D/////////////////////////////+Gf/4AAGD////////////////gAAH//GAAAf4AAAAAAAAGA/////////////////////////////////8F//gAAAB3///xH//////////AAAz/8PAAAA4AAAAAAAAaA///w/////////////////////////////4H/DAAAAAB//4AA//////////wAAH//fgAAAAAAAAAAAF4A///h//////////////////////////+MP4P8AAAAAAAH/wAAH/////////4AAH///wAAAAAAAAAAAPwAfP+x//////////////////////////wAAB/wAAAAAwAD/wAAD//////////AAR///4AAAAAAAAAAAf8AB/+z//////////////////////////gAAD/wAAAAAYAPnAAAB//////////4Ad///4AAAAAAAAAAAf4AD7+j/////////////////////////+AAAH/wAAAAAAB+IAAAA///////////Af///8AAAAAAAAAAAH8AD/8D/////////////////////////8AAAH/wAAAAAAP8AAAAAf//////////+P////gAAAAAAAAAA/+AB/5v/////////////////////////+AAAH/hwAAAAB/AAAAAAP//////////+f////wAAAAAAAAAD//AB/////////////////////////////mAAH/A4AAAAHgAAAAAAP//////////+f////8AAAAAAAAAD9/g//////////////////////////////+AAH8AAAAAA8AAAAAAAG///////////v////8AAAAAAAAAD9/4///////////////////////////////AAD8AAcAP+AAAAAAAADP///////////////+AAAAAAAAAD//5///////////////////////////////AADwAAEPOAAAAAAAAAAH///////////////+AAAAAAAAADh/3///////////////////////////////AADgAAADAAAAAAAAAAAP///////////////eAAAAAAAAAAB////////////////////////////////3AAOAAAAAAAAAAAAAAAAH/////////////z8/gAAAAAAAAAD+///////////////////////////////3gAMAAAAAAAAAAAAAAAAB//////////////x/gAAAAAAAAAAf///////////////////////////////3gAYAAAAAAAAAAAAAAAAAf////////////+B/wAAAAAAAAAB////////////////////////////////mgAQAAAAAAAAAAAAAAAAAf////////////+b/wAAAAAAAAAA////////////////////////////////mABgAAAAAAAAAAAAAAAAAP/////////////cPwAAAAAAAAAAH//////////////////////////////+HADAAAAAAAAAAAAAAAAAAP/////////////+AAAAAAAAAAAAD////////P/////////////////////+FAYAAAAAAAAAAAAAAAAAAP/////////////8AAAAAAAAAAAAD//////8f//////////////////////8cDwAAAAAAAAAAAAAAAAAAP/////////////wAAAAAAAAAAAAD//+///8Pf/////////////////////4PfAAAAAAAAAAAAAAAAAAAP///////////+eGAAAAAAAAAAA/T//////4AD/////////////////////gP8AAAAAAAAAAAAAAAAAAAf///////////4AAAAAAAAAAAAB///8/n//wAB/////////////////////A/4AAAAAAAAAAAAAAAAAAAP///////////4AAAAAAAAAAAAB//+B/x//wKAf///////////////////kB/AAAAAAAAAAAAAAAAAAAAP///////////4AAAAAAAAAAAAA//+Bj8f/x/w////////////////////AA6AAAAAAAAAAAAAAAAAAAAP///////////oAAAAAAAAAAAAA//4Dx/////////////////////////+AA4AAAAAAAAAAAAAAAAAAAAP//////////8AAAAAAAAAAAAAB//nBwf////////////////////////+AA8AAAAAAAAAAAAAAAAAAAAP//////////8AAAAAAAAAgAAAB//eBgGPz////////////////////974AA8AAAAAAAAAAAAAAAAAAAAH//////////4AAAAAAAAAHAAAB//4BAOH7////////////////////xj8AD4AAAAAAAAAAAAAAAAAAAAH//////////wAAAAAAAAAAYAAA//AAD8H/////////////////////7j+gH4AAAAAAAAAAAAAAAAAAAAD//////////gAAAAAAAAAAIAAA/8H//4D//////////////////////w+gP4AAAAAAAAAAAAAAAAAAAAB//////////wAAAAAAAAAAAAAAH8//64Bt+////////////////////A+EfwAAAAAAAAAAAAAAAAAAAAA//////////wAAAAAAAAAAAAAADb//4QAfwf//////////////////+A+P/wAAAAAAAAAAAAAAAAAAAAA//////////wAAAAAAAAAAAAAAH///8AAfAd//////////////////8A+f/wAAAAAAAAAAAAAAAAAAAAAf////////+AAAAAAAAAAAAAAAP///4AAAAB//////////////////+Az/4AAAAAAAAAAAAAAAAAAAAAAP////////4AAAAAAAAAAAAAAA////8AAAAD///////////////////Az/wgAAAAAAAAAAAAAAAAAAAAAH////////wAAEAAAAAAAAAAQB/////4HgAD///////////////////AH8AAAAAAAAAAAAAAAAAAAAAAAA////////gAAAAAAAAAAAAAAB/////4P/Bn///////////////////gDwAAAAAAAAAAAAAAAAAAAAAAAA////////AAAAAAAAAAAAAAAD//////v//////////////////////gBwAAAAAAAAAAAAAAAAAAAAAAAAd///////AAAAAAAAAAAAAAAD/////////////////////////////wBgAAAAAAAAAAAAAAAAAAAAAAAAf/////x/AAAAAAAAAAAAAAAD////////////+////////////////wAAAAAAAAAAAAAAAAAAAAAAAAACH////DwHgAAAAAAAAAAAABpv////////////+f///////////////gCAAAAAAAAAAAAAAAAAAAAAAAAAPf//8AAHgAAAAAAAAAAAAB///////////////P///////////////gGAAAAAAAAAAAAAAAAAAAAAAAAAPv//4AAHwAAAAAAAAAAAABk//////////9///n//////////////+AEAAAAAAAAAAAAAAAAAAAAAAAAAD3//4AAD/AAAAAAAAAAAAAD//////////8///h//////////////+AMAAEAAAAAAAAAAAAAAAAAAAAAAAz//4AADzAAAAAAAAAAAAAD//////////+///4P/////////////8AIAAAAAAAAAAAAAAAAAAAAAAAAAA7//4AABngAAAAAAAAAAAAD//////////+f//48/////////////9hAAAAAAAAAAAAAAAAAAAAAAAAAAA9//wAADm4AAAAAAAAAAAAH///////////f///8AB///////////7tAAAAAAAAAAAAAAAAAAAAAAAAAAAOf/wAAAC4AAAAAAAAAAAAP///////////H////gA///////////jgAAAAAAAAAAAAAAAAAAAAAAAAAAAGP/wAAf8cAAAAAAAAAAAAP///////////n////wAf//////////DAAAAAAAAAAAAAAAAAMAAAAAAAAAAAH/wAA/+PgAAAAAAAAAAAf///////////3////wAf/////////4DAAAAAAAAAAAAAAAAADwAAAAAAAAAAX/4B+Ef2AAAAAAAAAAAAf///////////z////wAP////P////gAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAH/4B+AH+AAAAAAAAAAAAf///////////z////gAHf//wP///MAAgAAAAAAAAAAAAAAAAAcAAAAAAAAAAH/8B8AD/4AAAAAAAAAAAP///////////x////gAA///wH//8eAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAYH/+H8BAD+AAAAAAAAAAAf///////////4////AAAf//AD//88ABgAAAAIAAAAAAAAAAAAAAAAAAAAAAIB///8AHv+/gAAAAAAAAAP///////////8///8AAAf/+AD//88ADwAAAAIAAAAAAAAAAAAAAAAAAAAAAAAf//4ADgg8wAAAAAAAAAP///////////8f//8AAAf/8AB//+AADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//5AAAAA4AAAAAAANAP///////////+f//wAAAf/wAB///AADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///wAAAAYAAAAAAAFAf////////////H/+AAAAf/wAB///gAHgAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAMf/8AAAAIAAAAAAAHAf////////////P/8AAAAP/AAAT//wAHgAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAP/8AAAAIAAAAAAAGA/////////////n/wAAAAP+AAAD//wADwAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAH/4AAAAIAAAAAAAAAf//////////////AAAAAH/AACD//wAD8AAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAA/4AAAAKAAAAAAAAAf/////////////4AAAAAH/AAGB//wAD8AAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AB/AQAAAAAAAAAf/////////////ABgAAAH+AAGD//wAH/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AH+AEAAAAAAAAAP////////////8D4AAAAT+AAGDz/wAG/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4Af//4AAAAAAAAAP////////////+/4AAAAR+AAEDh/gAG/AAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAB8Af//4AAAAAAAAAD//////////////4AAAAB/AAADw/AAM/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/+///8AAAAAAAAAB//////////////wAAAAB/AAEBweAA4fgACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////+AAAAAAAAAA//////////////wAAAAQ7gACDwaAAwfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////AAAAAAAAAA//////////////gAAAAATgACBwAABg/gBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADz////gAAAAAAAAAf/////////////gAAAAADwADA8AABg/gBAAACAwAMwAAAAAAAAAAAAAAAAAAAAAAAD////wAAAAAAAAAP/////////////AAAAAADwABA+AADx3gAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAD/////wAAAAAAAAB//w/////////+AAAAAABAAA8fAAH/DAAAAAAAAQCAAAAAAAAAAAAAAAAAAAAAAAAD/////4AAAAAAAAB/+Af////////+AAAAAAAAAAefAAf+AQAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAD/////8AAAAAAAAAYAAd////////8AAAAAYAAAAfPAgf4AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////+AAAAAAAAAAAAB////////4AAAAAQAAAAHvMg/wBAgAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAH/////+AAAAAAAAAAAAAf///////wAAAAAAAAAAf/sT/wBMAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAP//////AAAAAAAAAAAAE////////AAAAAAAAAAAH/gf/wCMAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAf//////AAAAAAAAAAAAA////////AAAAAAAAAAAH/wf/7+cAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAGAAf//////gAAAAAAAAAAAI///////8AAAAAAAAAAAD/wf/n+eAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgA///////8AAAAAAAAAAAB///////4AAAAAAAAAAAB/4f/m4f+wAAAAAAgCAAAAAAAAAAAAAAAAAAAADgA////////gAAAAAAAAAAB///////4AAAAAAAAAAAB/wf/n4d/0AAQAAACDAAAAAAAAAAAAAAAAAAAAAAA////////gAAAAAAAAAAA///////wAAAAAAAAAAABv8f/P/7f/AHQAAAAAAABAAAAAAAAAAAAAAAAAAAA/////////gAAAAAAAAAA///////gAAAAAAAAAAAA//v/Pxvff8DeAAAAAAABAAAAAAAAAAAAAAAAAAAA/////////4AAAAAAAAAAf//////AAAAAAAAAAAAAX/n/Pw/v//AHAAAAAAADAAAEAAAAAAAAAAAAAAAB/////////8AAAAAAAAAAP//////AAAAAAAAAAAAAD8APH44n//wDgAAAAAASAAAAAAAAAAAAAAAAAAAB//////////gAAAAAAAAAH//////AAAYAAAAAAAAAB8AAH4AAf/6PoAAAAAAAAAAIAAAAAAAAAAAAAAAB//////////wAAAAAAAAAD//////AAAAAAAAAAAAAC/AgG8APH//+MAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////wAAAAAAAAAD/////+AAAAAAAAAAAAAAPmACEADD//8OAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////////wAAAAAAAAAB/////+AAAAAAAgAAAAAAP/+DAETD/+AHgAAACAAAAAAAAAAAAAAAAAAAAAAP/////////wAAACAAAAAB//////AAAAAAAAAAAAAAB//6f7wH//AD4AAAEACAAAAAADAAAAAAAAAAAAAP/////////wAAAAAAAAAB/////+AAAAAAAAAAAAAAAD///4gH/PlB+AAACABAAAAAABgAAAAAAAAAAAAH/////////gAAAAAAAAAB/////+AAAAAAAAAAAAAAAABuPgAAeH9APAAAAAAAAAAAAAwAAAAAAAAAAAAH/////////gAAAAAAAAAB//////AAAAAAAAAAAAAAIAAHuAAAED8AHgAAAAAAAAAAAAQAAAAAAAAAAAAD/////////AAAAAAAAAAA//////gAAAAAAAAAAAAAIAAA4B4IGAcABhAAAAAAAAAQAAAAAAAAAAAAAAAD////////+AAAAAAAAAAA//////kAAAAAAAAAAAAAAAAAAB/4GAAwGAgAAAAAAAAAAAAAAAAAAAAAAAAB////////8AAAAAAAAAAB//////jhgAAAAAAAAAAAAAAAAB/4PAAAAAAAIBGAAAAAAAAAAAAAAAAAAAAB////////8AAAAAAAAAAD//////gjgAAAAAAAAAAAAAAAAB/4PAAAAAAAAIHAAAAAAAAAAAAAAAAAAAAA////////4AAAAAAAAAAD//////gHgAAAAAAAAAAAAAAAA7/4PgAAAAQAAIAgAAAAAAAAAAAAAAAAAAAA////////wAAAAAAAAAAD//////gHwAAAAAAAAAAAAAAAD//oPwAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAf///////4AAAAAAAAAAH//////gfwAAAAAAAAAAAAAAAH//4PwAAAA4AAgAAAAAAGYAAAAAAAAAAAAAAP///////4AAAAAACAAAH//////B/wAAAAAAAAAAAAAAAf//9vwAAAA4ADwAAAAAYAgAAAAAAAAAAAAAAD///////wAAAAAAAAAAH/////+B/gAAAAAAAAAAAAAAAf////4AAAAYAPYAAAAADACAAAAAAAAAAAAAAA///////wAAAAAAAAAAH/////4D/AAAAAAAAAAAAAAAA/////4AAAAIAPQYAAAAAACGAAAAAAAAAAAAAAf//////wAAAAAAAAAAH/////wD/AAAAAAAAAAAAAAAA/////8AAAAEAPwAQAAAAAAAAAAAAAAAAAAAAAP//////wAAAAAAAAAAD/////gD/AAAAAAAAAAAAAAAB/////+AAEAEAEAAAAAAAAAAAAAAAAAAAAAAAAP//////gAAAAAAAAAAB////+AB/ADAAAAAAAAAAAAAP//////gAAIGAAQAAAAAAAAQAAAAAAAAAAAAAAP//////gAAAAAAAAAAB////+AD+AbAAAAAAAAAAAAF///////gAAPwAAAgAAMAAAAAAAAAAAAAAAAAAAP//////AAAAAAAAAAAA/////AH+AYAAAAAAAAAAAAH///////wAAH4CAAAAAAAAAAAAAAAAAAAAAAAAAP//////AAAAAAAAAAAA/////AH+AAAAAAAAAAAAAAf///////4AADgAAAAAAAAAAAAAAAAAAAAAAAAAAf/////+AAAAAAAAAAAAf////AH8AAAAAAAAAAAAAAf///////8AAAQAAAAAAAAAAAAAAAAAAAAAAAAAAf/////gAAAAAAAAAAAAf////AD8AAAAAAAAAAAAAAf///////8AAAAAAAAAAAAAAAAAIAAAAAAAAAAAAf////8AAAAAAAAAAAAAf////AD8AAAAAAAAAAAAAAf////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////4AAAAAAAAAAAAAf///+AD4AAAAAAAAAAAAAAf////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////wAAAAAAAAAAAAAf///wAAgAAAAAAAAAAAAAA/////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////wAAAAAAAAAAAAAf///wAAAAAAAAAAAAAAAAAf////////gAAAAAAAAAAAAAAAAAAAACAAAAAAAAf////wAAAAAAAAAAAAAP///wAAAAAAAAAAAAAAAAAP////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////wAAAAAAAAAAAAAP///wAAAAAAAAAAAAAAAAAP////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////gAAAAAAAAAAAAAH///wAAAAAAAAAAAAAAAAAP////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////AAAAAAAAAAAAAAD///AAAAAAAAAAAAAAAAAAH////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAD///AAAAAAAAAAAAAAAAAAH////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAB//+AAAAAAAAAAAAAAAAAAH////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////8AAAAAAAAAAAAAAA//8AAAAAAAAAAAAAAAAAAD////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////4AAAAAAAAAAAAAAB//4AAAAAAAAAAAAAAAAAAD//wD////AAAAAAAAAAAAAAAAAAAAAAAAAAAAIA////wAAAAAAAAAAAAAAB//wAAAAAAAAAAAAAAAAAAH/8AB///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////gAAAAAAAAAAAAAAA//AAAAAAAAAAAAAAAAAAAH/4AA///8AAAAIAAAAAAAAAAAAAAAAAAAAAAAAB////AAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAAAAD4AAA///8AAAAOAAAAAAAAAAAAAAAAAAAAAAAAD///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//4AAAAOAAAAAAAAAAAAAAAAAAAAAAAAD///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAN//4AAAAHgAAAAAAAAAAAAAAAAAAAAAAAH///4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//wAAAADgAAAAAAAAAAAAAAAAAAAAAAAH///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//wAAAAD+AAAAAAAAAAAAAAAAAAAAAAAH///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8AAAAAD8AAAAAAAAAAAAAAAAAAAAAAAD//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABlAAAAAH8AAAAAAAAAAAAAAAAAAAAAAAH//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABxAAAAALwAAAAAAAAAAAAAAAAAAAAAAAH//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/AAAAAfwAAAAAAAAAAAAAAAAAAAAAAAH/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfAAAAA/gAAAAAAAAAAAAAAAAAAAAAAAH//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAP//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfAAAAD8ADAAAAAAAAAAAAAAAAAAAAAAP/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAP4ABAAAAAAAAAAAAAAAAAAAAAAf/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/gAAAAAAAAAAAAAAAAAAAAAAAAP/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/gAAAAAAAAAAAAAAAAAAAAAAAAf/gAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAB/AAAAAAAAAAAAAAAAAAAAAAAAAf/4AAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAeAAAAAAAAAAAAAAAAAAAAAAAAAf/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAf/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAf+AHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf+APgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAH/AAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/+AAAAAHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAA/+AAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAvIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAt+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf8AAAAAAAAAAAAAAAAAAAAAAAAHwAAAAAAAMAfgDwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/8AAAAAAAAAAAAAAAAAAAAAAAD/+AAAAABw////n8APj//gAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAH+AAAAAAAAAAAAAAAAAAAAAAAAf//8AAAAH/////////////gAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAH8AAAAAAAAAAAAAAAAAAAAAAAH/////4AH//////////////8AAAEAAAAAAAAAAAAAAAAAAAAAAAAAAA4/sAAAAAAAAAAAAAAAAAAAAcB//////8AP////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAb//wAAAAAAAAAAAAAAAAGAAAf7//////4J//////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAA4//4AAAAAAAAAAAGYTnz+zbH////////5///////////////////+gAAAAAAAAAAAAAAAAAAAAAAAAAB///8AAAAAAAAAADecf//////////////5/////////////////////4AAAAAAAAAAAAAAAAAAAf8AAAAf//4AAAAAAAAAAf////////////////////////////////////////AAAAAAAAAAAAAAAAAAA//mQAAP+/8AAAAAAAAAa/////////////////////////////////////////AAAAAAAAAAAAADgAAAG////h7///+AAAAAAAAAP////////////////////////////////////////+AAAAAAAAAAAAAD/9+QA/////////4AAAAAAAA4f////////////////////////////////////////mAAAAAAAAAAAD/////8AP////////8AAAAAAAAJ////////////////////////////////////////+AAAAAAAAAAH//////////////////AAAAAAAAB/////////////////////////////////////////wAAAAAAAAAD//////////////////8AAAAAAAH//////////////////////////////////////////wAAAAAAAB+P/////////////////4AAAAAAAD///////////////////////////////////////////wgAAAAAAD//////////////////+AAAAAPgAf///////////////////////////////////////////98AAAAADB/////////////////+8HwAAD/wB/////////////////////////////////////////////wAAAAAP8H/////////////////g/gAAD/4B////////////////////////////////////////////4AAAAAAD+OH////////////////g94eA//4AD//////////////////////////////////////////+AAAAAAAAAAH/////////////////+/+B/gAP///////////////////////////////////////////+AAAAAAAH4/////////////////////wAAAH/////////////////////////////////////////////AAAAAAAADH////////////////////8H////////////////////////////////////////////////8AAAAf/3h/////////////////////4//////////////////////////////////////////////////4AAAB/////////////////////////////////////////////////////////////////////////////g////////////////////////////////////////////////////////////////////////////////AAD//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA';
let MASK = null;
function landAt(lat, lon) {
  if (!MASK) {
    const bin = atob(LAND_MASK);
    MASK = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) MASK[i] = bin.charCodeAt(i);
  }
  const x = Math.floor((lon + 180) / 360 * MW);
  const y = Math.floor((90 - lat) / 180 * MH);
  if (x < 0 || x >= MW || y < 0 || y >= MH) return false;
  const i = y * MW + x;
  return (MASK[i >> 3] >> (7 - (i & 7))) & 1;
}

const COUNTRIES = [
  ['AO','🇦🇴','Angola','Angola','+244',-12.3,17.6,true],
  ['GH','🇬🇭','Gana','Ghana','+233',7.9,-1.0],
  ['PT','🇵🇹','Portugal','Portugal','+351',39.6,-8.0],
  ['BR','🇧🇷','Brasil','Brazil','+55',-10.8,-52.9],
  ['MZ','🇲🇿','Moçambique','Mozambique','+258',-18.7,35.5],
  ['CV','🇨🇻','Cabo Verde','Cape Verde','+238',15.1,-23.6],
  ['ST','🇸🇹','São Tomé e Príncipe','São Tomé & Príncipe','+239',0.23,6.6],
  ['GW','🇬🇼','Guiné-Bissau','Guinea-Bissau','+245',12.0,-15.0],
  ['CD','🇨🇩','R. D. Congo','DR Congo','+243',-2.9,23.6],
  ['CG','🇨🇬','Congo','Congo','+242',-0.7,15.8],
  ['NA','🇳🇦','Namíbia','Namibia','+264',-22.1,17.2],
  ['ZM','🇿🇲','Zâmbia','Zambia','+260',-13.5,27.8],
  ['ZA','🇿🇦','África do Sul','South Africa','+27',-29.0,25.1],
  ['NG','🇳🇬','Nigéria','Nigeria','+234',9.6,8.1],
  ['AE','🇦🇪','Emirados Árabes Unidos','United Arab Emirates','+971',23.9,54.3],
  ['CN','🇨🇳','China','China','+86',35.9,104.2],
  ['FR','🇫🇷','França','France','+33',46.6,2.5],
  ['ES','🇪🇸','Espanha','Spain','+34',40.3,-3.7],
  ['GB','🇬🇧','Reino Unido','United Kingdom','+44',54.0,-2.5],
  ['DE','🇩🇪','Alemanha','Germany','+49',51.2,10.4],
  ['US','🇺🇸','Estados Unidos','United States','+1',39.8,-98.6],
  ['CA','🇨🇦','Canadá','Canada','+1',56.1,-106.3]
];

function Flag({ iso, size = 18 }) {
  const emoji = COUNTRIES.find(country => country[0] === iso)?.[1] || '';
  return <span className="flag" aria-hidden="true" style={{ width: size, height: size,
    alignItems: 'center', justifyContent: 'center', fontSize: size * 1.25, lineHeight: 1 }}>
    {emoji}
  </span>;
}

function Stars({ n = 5 }) {
  return <div className="stars">{Array.from({ length: n }, (_, i) => <Star key={i} />)}</div>;
}

function Dashboard({ d }) {
  return (
    <div className="app">
      <div className="app-s">
        <div className="app-b">Uzeka.</div>
        <div className="org"><i>AE</i><div><b>ALPHA Eventos</b><em>Luanda</em></div></div>
        {d.nav.map((n, i) => <div className={'nav-i' + (i === 0 ? ' on' : '')} key={n}><i />{n}</div>)}
      </div>
      <div className="app-m">
        <div className="app-h">{d.overview}</div>
        <div className="kpis">
          <div className="kpi"><span>{d.sold}</span><b>256</b><em>+12%</em></div>
          <div className="kpi"><span>{d.rev}</span><b>3.4M</b><em>Kz</em></div>
        </div>
        <div className="prog">
          <div className="prog-t"><b>{d.gala}</b><span>72%</span></div>
          <div className="prog-b"><i style={{ width: '72%' }} /></div>
        </div>
        <div className="lst">{d.recent}</div>
        {GUESTS.map(([ini, bg, nm, tier]) => (
          <div className="row" key={nm}>
            <i style={{ background: bg }}>{ini}</i>
            <div><b>{nm}</b><em>{tier}</em></div>
            <u>✓ {d.door}</u>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Dark section: iridescent ribbon behind a testimonial that rotates
 *  on a 6s timer, with the organiser row below doubling as the
 *  progress indicator — click a name to jump to its quote. */
function ReviewPanel({ t, head }) {
  const [i, setI] = useState(0);
  const n = t.reviews.length;

  useEffect(() => {
    const id = setTimeout(() => setI(k => (k + 1) % n), 6000);
    return () => clearTimeout(id);
  }, [i, n]);

  const [quote, who, role, org, bg] = t.reviews[i];
  return (
    <aside className="panel flush dark">
      <MotionBg kind="ribbon" />
      <div className="panel-in">
        {head(t.pRevE, t.pRevH, t.pRevP)}

        <div className="quote">
          <span className="q-av" style={{ background: bg }}>
            {who.split(' ').map(w => w[0]).join('')}
          </span>
          <p className="q-t">“{quote}”</p>
          <p className="q-w"><b>{who}</b>, {role} · {org}</p>
        </div>

        <div className="logos">
          {t.reviews.map(([, , , o], k) => (
            <button type="button" key={o} className={'logo-b' + (k === i ? ' on' : '')}
              aria-current={k === i} onClick={() => setI(k)}>
              {k === i && <i key={'bar' + i} />}
              {o}
            </button>
          ))}
        </div>

        <div className="gstats">
          {t.revStats.map(([v, l]) => <div key={l}><b>{v}</b><span>{l}</span></div>)}
        </div>
      </div>
    </aside>
  );
}

/** The panel's job changes at every step: proof → features → the
 *  product → other people's words → the account they're building. */
function ProofAtmosphere() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const panel = canvas.closest('.proof-panel');
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0, height = 0, frame = 0, phase = 0, strength = 0, speed = 0;
    let pointer = null, pull = 0, lastScroll = window.scrollY;

    /* The cursor displaces the field rather than lighting it: a dot
       inside the radius slides radially outward, hardest under the
       cursor and easing to nothing at the rim, so the grid opens
       around the pointer and closes behind it. `pull` ramps the whole
       effect in and out so the dots never snap back on leaving. */
    const PUSH_R = 150, PUSH_MAX = 24;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const base = new Path2D();
      const spacing = 7;
      const reach = PUSH_MAX * pull;
      for (let y = 3; y < height + spacing; y += spacing) {
        for (let x = 3; x < width + spacing; x += spacing) {
          let dx = x + strength * Math.sin(y * 0.022 + phase);
          let dy = y + strength * 0.6 * Math.cos(x * 0.018 + phase);
          if (pointer && reach > 0.05) {
            const ox = dx - pointer.x, oy = dy - pointer.y;
            const d = Math.hypot(ox, oy);
            if (d < PUSH_R && d > 0.0001) {
              const k = 1 - d / PUSH_R;
              const amt = k * k * reach;
              dx += (ox / d) * amt;
              dy += (oy / d) * amt;
            }
          }
          base.moveTo(dx + 0.7, dy);
          base.arc(dx, dy, 0.7, 0, Math.PI * 2);
        }
      }
      ctx.fillStyle = 'rgba(4, 22, 42, 0.38)';
      ctx.fill(base);
    };

    const animate = () => {
      frame = 0;
      if (!reduced.matches) {
        phase += speed;
        speed *= 0.92;
        strength *= 0.94;
      } else {
        strength = 0;
        speed = 0;
      }
      if (strength < 0.03) strength = 0;
      if (reduced.matches) pull = 0;
      else if (pointer) pull = Math.min(1, pull + .22);
      else pull = Math.max(0, pull - .1);
      draw();
      const easing = pointer ? pull < 1 : pull > 0;
      if (strength || Math.abs(speed) > 0.001 || easing) frame = requestAnimationFrame(animate);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(animate); };
    const resize = () => {
      const rect = panel.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };
    const move = e => {
      if (e.pointerType === 'touch') return;
      const rect = panel.getBoundingClientRect();
      pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      schedule();
    };
    const leave = () => {
      pointer = null;
      schedule();
    };
    const ripple = delta => {
      if (reduced.matches || !delta) return;
      strength = Math.min(7, Math.max(strength, Math.abs(delta) * 0.06));
      speed = Math.max(-0.35, Math.min(0.35, speed + delta * 0.003));
      schedule();
    };
    const scroll = () => {
      const current = window.scrollY;
      ripple(current - lastScroll);
      lastScroll = current;
    };
    const wheel = e => ripple(e.deltaY * (e.deltaMode === 1 ? 16 : 1));

    const observer = new ResizeObserver(resize);
    observer.observe(panel);
    panel.addEventListener('pointerenter', move);
    panel.addEventListener('pointermove', move);
    panel.addEventListener('pointerleave', leave);
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('wheel', wheel, { passive: true });
    resize();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      panel.removeEventListener('pointerenter', move);
      panel.removeEventListener('pointermove', move);
      panel.removeEventListener('pointerleave', leave);
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('wheel', wheel);
    };
  }, []);

  return (
    <div className="proof-atmosphere" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}

function Panel({ kind, t, acct, lang }) {
  const head = (e, h, p) => (
    <>
      <div className="p-eyebrow">{e}</div>
      <h2 className="p-h">{h}</h2>
      <p className="p-p">{p}</p>
    </>
  );

  if (kind === 'proof') return (
    <aside className="panel flush art dark proof-panel">
      <ProofAtmosphere />
      <div className="panel-in">
        <div className="proof-intro">{head(t.pProofE, t.pProofH(COUNTRIES.length), t.pProofP)}</div>
        <div className="band">
          {t.proofStats.map(([v, l]) => (
            <div key={l}><b>{v === '{n}' ? COUNTRIES.length : v}</b><span>{l}</span></div>
          ))}
        </div>
      </div>
      <div className="art-area globe-area"><CinematicGlobe countries={COUNTRIES} landAt={landAt} lang={lang} /></div>
    </aside>
  );

  if (kind === 'verifyPhoto') return (
    <aside className="panel verify-photo">
      <img className="verify-photo-image" src={verifyCrowd} alt="" />
      <div className="verify-photo-shade" aria-hidden="true" />
      <img className="verify-photo-mark" src={verifyPanelMark} alt="" width="46" height="46" />
      <div className="verify-photo-copy">
        <div>{t.pFeatE}</div>
        <h2>{t.pFeatH}</h2>
        <p>{t.pFeatP}</p>
      </div>
    </aside>
  );

  if (kind === 'workspacePlaceholder') return <WorkspaceHero eyebrow={t.pDashE} title={t.pDashH}
    description={t.pDashP} image={workspaceBoard} />;

  if (kind === 'features') return (
    <aside className="panel"><div className="panel-in">
      {head(t.pFeatE, t.pFeatH, t.pFeatP)}
      <div className="feat">
        {t.feats.map(([ti, de], i) => {
          const I = FEAT_ICONS[i];
          return (
            <div className="feat-r" key={ti}>
              <span className="feat-i"><I width="20" height="20" /></span>
              <div><div className="feat-t">{ti}</div><div className="feat-d">{de}</div></div>
            </div>
          );
        })}
      </div>
    </div></aside>
  );

  if (kind === 'dashboard') return (
    <aside className="panel"><div className="panel-in">
      {head(t.pDashE, t.pDashH, t.pDashP)}
      <Dashboard d={t.dash} />
    </div></aside>
  );

  if (kind === 'reviews') return <EventJourney lang={lang} stats={t.revStats} reviews={t.reviews} />;

  return <OrganizationPreview acct={acct} t={t} lang={lang} domain={DOMAIN} />;
}

/* ═══════════════════════════════════════════════════════════
   4 · FORM PIECES
   ═══════════════════════════════════════════════════════════ */

const TOTAL = 5;

function Mark({ t, style, brand = false }) {
  return (
    <div className="mark" style={style}>
      {brand ? <img src={wordmark} alt="Uzeka" width="117" height="15" /> :
        <><span className="mark-g"><i /></span><b>Uzeka</b></>}
      <span className="on-tag">{t.on}</span>
    </div>
  );
}

function Steps({ n, t }) {
  return (
    <div className="steps">
      <div className="steps-b">
        {Array.from({ length: TOTAL }, (_, i) => <i key={i} className={i < n ? 'on' : ''} />)}
      </div>
      <div className="steps-l">{t.of(n, TOTAL)}</div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   Phone input — takes it however they type it

   An organiser in Luanda types 923 000 111, one in Kumasi types
   0559488201, and someone pasting from a contact card brings
   +244 923 000 111 or 00244923000111. All four are the same shape of
   fact, so the field accepts all four: the leading 0 is the trunk
   prefix people use at home and is dropped, a pasted +code or 00code
   is lifted out of the field and into the country selector, and what
   gets stored is always E.164.
   ═══════════════════════════════════════════════════════════ */

/* longest dial code first, so +1 can never shadow a longer one */
const DIALS = COUNTRIES.map(c => ({ iso: c[0], flag: c[1], dial: c[4] }))
  .sort((a, b) => b.dial.length - a.dial.length);
const byIso = iso => DIALS.find(d => d.iso === iso) || DIALS[0];
const DEFAULT_CC = 'AO';

/* national-number length and opening digit, for the markets that matter;
   everything else falls back to a permissive 6–14 digits */
const PHONE_RULES = {
  AO: [[9], /^9/],        GH: [[9], /^[2345]/],   PT: [[9], /^9/],
  BR: [[10, 11], /^[1-9]/], ZA: [[9], /^[6-8]/],  NG: [[10], /^[789]/],
  GB: [[10], /^7/],       US: [[10], /^[2-9]/],   CA: [[10], /^[2-9]/]
};

function parsePhone(raw, cc) {
  let v = String(raw).replace(/[^\d+]/g, '');
  /* 000… is the reserved not-on-Uzeka range: its zeros are significant, so it
     is neither an 00 international prefix nor a national trunk 0 to strip */
  const trunk = n => /^000/.test(n) ? n : n.replace(/^0+/, '');
  if (/^000/.test(v)) return { cc, nat: v, coded: false };
  if (v.startsWith('00')) v = '+' + v.slice(2);
  if (v.startsWith('+')) {
    const hit = DIALS.find(d => v.startsWith(d.dial));
    if (hit) return { cc: hit.iso, nat: trunk(v.slice(hit.dial.length)), coded: true };
    return { cc, nat: v.replace(/\+/g, ''), coded: true };
  }
  return { cc, nat: trunk(v), coded: false };
}

function phoneOk(cc, nat) {
  if (!/^\d+$/.test(nat)) return false;
  const r = PHONE_RULES[cc];
  /* the reserved 111…/000… range has to read as well-formed, or the number
     is refused for its shape and the not-on-Uzeka fork is never reached */
  if (NOT_ON_UZEKA.test(nat)) return r ? r[0].includes(nat.length) : nat.length >= 6 && nat.length <= 14;
  return r ? r[0].includes(nat.length) && r[1].test(nat) : nat.length >= 6 && nat.length <= 14;
}
const e164 = (cc, nat) => byIso(cc).dial + nat;
const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

/* ═══════════════════════════════════════════════════════════
   Is this contact already on Uzeka?

   ON signs in with the Uzeka app account, so a contact that has never
   been on Uzeka can't simply be waved through to a code — the code
   would go nowhere. Live, this is a lookup against the Uzeka user
   table, debounced on blur or run on Continue. Here any well-formed
   contact is treated as found, with a reserved 111…/000… range left
   for walking the sign-up fork; the rule is printed in Notes.
   ═══════════════════════════════════════════════════════════ */

/* dots are noise in a phone number and meaning in an email —
   verd.ao and verd.com are not the same account */
const norm = v => {
  const s = v.trim().toLowerCase();
  return s.includes('@') ? s.replace(/\s/g, '') : s.replace(/[\s()\-.]/g, '');
};
const BAD_CODE = '000000';
const DOMAIN = '.on.uzeka.app';
/* prototype: the handful an address check would really refuse */
const RESERVED = ['uzeka', 'uzekaon', 'app', 'admin', 'api', 'on', 'www',
  'suporte', 'support', 'eventos', 'bilhetes', 'conta'];
/* accents are stripped rather than dropped, so Produções → producoes */
const slugify = v => v.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 32);
/* A well-formed contact on a supported country code is treated as an existing
   Uzeka account, so the ordinary path never meets the fork. 111… and 000… are
   the reserved not-on-Uzeka range that keeps the sign-up fork walkable. */
const NOT_ON_UZEKA = /^(111|000)/;
const onUzeka = (value, nat) =>
  !NOT_ON_UZEKA.test(nat != null ? nat : norm(value).split('@')[0]);

/* The live build already shows a p•••@gmail.con in this exact spot, so
   the near-misses are worth catching before anyone is sent to sign up
   for an account they already have. */
const DOMAIN_FIX = {
  'gmial.com': 'gmail.com', 'gmai.com': 'gmail.com', 'gmil.com': 'gmail.com',
  'gamil.com': 'gmail.com', 'gnail.com': 'gmail.com',
  'hotmial.com': 'hotmail.com', 'hotmai.com': 'hotmail.com', 'hotmal.com': 'hotmail.com',
  'yahooo.com': 'yahoo.com', 'yaho.com': 'yahoo.com',
  'outlok.com': 'outlook.com', 'outloook.com': 'outlook.com',
  'iclould.com': 'icloud.com', 'icoud.com': 'icloud.com'
};
function suggestFix(v) {
  const s = v.trim().toLowerCase();
  if (!s.includes('@')) return null;
  const at = s.lastIndexOf('@');
  const user = s.slice(0, at), dom = s.slice(at + 1);
  /* a trailing .con / .cm / .co / .om is nearly always a slipped .com */
  const tldFixed = dom.replace(/\.(con|cno|cm|cmo|com\.|comm|om|co)$/, '.com');
  const fixed = DOMAIN_FIX[tldFixed] || (DOMAIN_FIX[dom] || tldFixed);
  return fixed && fixed !== dom ? user + '@' + fixed : null;
}

/* ═══════════════════════════════════════════════════════════
   PhoneField — the country selector plus the number

   Lives in two places now (sign-in, and step 3 when they signed in by
   email), so the paste-detection, the outside-click and the keyboard
   behaviour are written once.
   ═══════════════════════════════════════════════════════════ */

function PhoneField({ t, id, cc, setCc, val, setVal, bad, autoFocus, inputRef, onBlur }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef(null);
  const own = useRef(null);
  const inp = inputRef || own;
  const sel = byIso(cc);
  const [q, setQ] = useState('');
  const sq = useRef(null);

  useEffect(() => {
    if (!open) return;
    setQ('');
    /* if the entrance is still running overhead, end it now: a filling
       animation would make that ancestor the sheet's containing block */
    for (let n = wrap.current; n; n = n.parentElement) n.classList.remove('uz-rise');
    const id = setTimeout(() => sq.current && sq.current.focus(), 40);
    /* the phone sheet covers the page, so the page behind it must not scroll */
    const sheet = window.matchMedia('(max-width:767px)').matches;
    const prev = document.body.style.overflow;
    if (sheet) document.body.style.overflow = 'hidden';
    return () => { clearTimeout(id); if (sheet) document.body.style.overflow = prev; };
  }, [open]);

  /* match either language's name, or the dial code with or without its + */
  const plain = x => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const key = plain(q.trim().replace(/^\+/, ''));
  const hits = !key ? COUNTRIES : COUNTRIES.filter(c =>
    plain(c[2]).includes(key) || plain(c[3]).includes(key) || c[4].slice(1).startsWith(key));

  useEffect(() => {
    if (!open) return;
    const away = e => { if (wrap.current && !wrap.current.contains(e.target)) setOpen(false); };
    const esc = e => { if (e.key === 'Escape') { e.stopPropagation(); setOpen(false); } };
    document.addEventListener('mousedown', away);
    document.addEventListener('keydown', esc, true);
    return () => {
      document.removeEventListener('mousedown', away);
      document.removeEventListener('keydown', esc, true);
    };
  }, [open]);

  /* a pasted +244… or 00244… is lifted out of the field into the selector;
     anything else is left exactly as typed, so the leading 0 doesn't
     vanish from under the cursor mid-number */
  const onType = raw => {
    const q = parsePhone(raw, cc);
    if (q.coded) { if (q.cc !== cc) setCc(q.cc); setVal(q.nat); return; }
    setVal(raw);
  };

  return (
    <div ref={wrap} style={{ position: 'relative' }}>
      <div className={'fld' + (bad ? ' bad' : '')}>
        <button type="button" className="cc" onClick={() => setOpen(o => !o)}
          aria-expanded={open} aria-haspopup="listbox" aria-label={t.country}>
          <Flag iso={cc} size={18} />
          <span className="cc-d">{sel.dial}</span>
          <span className="cc-c" />
        </button>
        <input id={id} value={val} ref={inp} autoFocus={autoFocus} inputMode="tel" enterKeyHint="go" autoComplete="tel"
          placeholder={t.phonePh} aria-invalid={bad} aria-label={t.phone}
          onBlur={onBlur} onChange={e => onType(e.target.value)} />
      </div>

      {open && (
        <div className="cc-pop" role="dialog" aria-label={t.country}>
          <div className="cc-search">
            <div className="cc-pill">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.6" />
                <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
              <input ref={sq} value={q} inputMode="search" enterKeyHint="search"
                placeholder={t.ccSearch} aria-label={t.ccSearch}
                onChange={e => setQ(e.target.value)} />
              {q && <button type="button" className="cc-clear" aria-label={t.cancel}
                onClick={() => { setQ(''); sq.current && sq.current.focus(); }}>×</button>}
            </div>
            <button type="button" className="cc-cancel" onClick={() => setOpen(false)}>{t.cancel}</button>
          </div>
          <ul className="cc-list" role="listbox" aria-label={t.country}>
            {hits.map(c => (
              <li key={c[0] + c[4]}>
                <button type="button" role="option" aria-selected={c[0] === cc}
                  className={'cc-item' + (c[0] === cc ? ' on' : '')}
                  onClick={() => {
                    setCc(c[0]); setOpen(false);
                    setTimeout(() => inp.current && inp.current.focus(), 0);
                  }}>
                  <Flag iso={c[0]} size={18} /><b>{c[t.ci]}</b><span>{c[4]}</span>
                </button>
              </li>
            ))}
            {!hits.length && <li className="cc-none">{t.ccNone}</li>}
          </ul>
        </div>
      )}
    </div>
  );
}

function SignIn({ t, onNext, onLogin }) {
  const [mode, setMode] = useState('phone');   /* phone first; the OR row alternates */
  const [val, setVal] = useState('');
  const [cc, setCc] = useState(DEFAULT_CC);
  const [err, setErr] = useState(false);
  const [stage, setStage] = useState('idle');  /* idle · checking · none */
  const inp = useRef(null);
  const timer = useRef(null);

  const p = mode === 'phone' ? parsePhone(val, cc) : null;
  /* what gets stored and looked up: E.164 for a phone, the address for email */
  const value = mode === 'phone' ? e164(p.cc, p.nat) : val.trim();
  const ok = mode === 'phone' ? phoneOk(p.cc, p.nat) : isEmail(val);
  const fix = stage === 'none' && mode === 'email' ? suggestFix(val) : null;

  useEffect(() => () => clearTimeout(timer.current), []);

  const edit = v => { setVal(v); setErr(false); setStage('idle'); clearTimeout(timer.current); };

  const look = (v, nat) => {
    setStage('checking');
    timer.current = setTimeout(() => {
      if (onUzeka(v, nat)) onNext(v, false); else setStage('none');
    }, 700);
  };

  const submit = e => {
    e.preventDefault();
    if (!mode || stage === 'checking') return;
    if (!ok) { setErr(true); return; }
    look(value, mode === 'phone' ? p.nat : null);
  };

  const takeFix = () => { const v = fix; edit(v); look(v); };
  const backToField = () => {
    setStage('idle');
    setTimeout(() => inp.current && (inp.current.focus(), inp.current.select()), 0);
  };

  return (
    <form className="form" onSubmit={submit} noValidate>
      <Mark t={t} brand />
      <h1 className="h1">{t.signinTitle}</h1>
      <p className="sub">{t.signinSub}</p>
      <Steps n={1} t={t} />

      {(
        <>
          <div className="group">
            <label className="lab" htmlFor="contact">{mode === 'phone' ? t.phoneLabel || t.phone : t.email}</label>
            {mode === 'phone' ? (
              <PhoneField t={t} id="contact" cc={cc} setCc={c => { setCc(c); edit(val); }}
                val={val} setVal={edit} bad={err} inputRef={inp} />
            ) : (
              <div className={'fld' + (err ? ' bad' : '')}>
                <Mail />
                <input id="contact" value={val} autoFocus ref={inp} inputMode="email" enterKeyHint="go" autoComplete="email"
                  placeholder={t.emailPh} aria-invalid={err} aria-label={t.email}
                  onChange={e => edit(e.target.value)} />
              </div>
            )}

            <div className="help">{mode === 'phone' ? t.phoneHelp : t.emailHelp}</div>
            {err && <div className="err" role="alert">{mode === 'phone' ? t.invalidP : t.invalid}</div>}
          </div>

          <button className="btn" type="submit" disabled={!val || stage === 'checking'}>
            {stage === 'checking' ? <><i className="spin" />{t.checking}</> : t.cont}
          </button>

          <div className="or">{t.or}</div>

          <button className="btn-2" type="button" style={{ marginTop: 0 }}
            onClick={() => { setMode(mode === 'phone' ? 'email' : 'phone'); edit(''); }}>
            {mode === 'phone' ? <Mail /> : <Phone />}
            {mode === 'phone' ? t.withEmail : t.withPhone}
          </button>
        </>
      )}

      {stage === 'none' && (
        <Modal
          mark={<UserFind width="24" height="24" style={{ color: 'var(--ink-2)' }} />}
          title={mode === 'phone' ? t.nf.titleP : t.nf.titleE}
          body={t.nf.body}
          extra={fix && (
            <button className="nf-fix" type="button" onClick={takeFix}>
              <span>{t.nf.didYou} <b>{fix}</b></span>
              <Arrow style={{ transform: 'rotate(180deg)' }} />
            </button>
          )}
          actions={
            <div className="nf-a">
              {/* Edit takes the focus, not Create account — Enter on a sheet
                  you have just been shown shouldn't open an account */}
              <button className="nf-edit" type="button" data-auto onClick={backToField}>{t.nf.edit}</button>
              {/* live, this hands off to Uzeka's own sign-up and returns here;
                  either road ends at a code, so the prototype goes to step 2 */}
              <button className="nf-join" type="button" onClick={() => onNext(value, true)}>{t.nf.join}</button>
            </div>
          }
          onClose={backToField} />
      )}

      <p className="legal">
        {t.legal[0]}<a href="#privacy" onClick={e => e.preventDefault()}>{t.legal[1]}</a>
        {t.legal[2]}<a href="#terms" onClick={e => e.preventDefault()}>{t.legal[3]}</a>{t.legal[4]}
      </p>
      <p className="tail">{t.haveAcct} <a href="#login" onClick={e => { e.preventDefault(); onLogin && onLogin(); }}>{t.login}</a></p>
    </form>
  );
}

/* ═══════════════════════════════════════════════════════════
   Modal — one component, any message

   <Modal title=… body=… cta=… onClose=…/>, or pass `actions` for a
   two-button fork and `extra` for a row above them. Everything that
   makes it an error lives in the props, so a success or a confirm
   reuses the same sheet with a different mark.
   ═══════════════════════════════════════════════════════════ */

/* copy written as [plain, bold, plain…]; the odd pieces are the part that
   carries the message, and they render in full black */
const rich = v => Array.isArray(v)
  ? v.map((part, i) => i % 2 ? <b key={i}>{part}</b> : <React.Fragment key={i}>{part}</React.Fragment>)
  : v;

function Modal({ title, body, cta, mark, extra, actions, size, children, onClose }) {
  const btn = useRef(null);
  const sheet = useRef(null);

  useEffect(() => {
    const prev = document.activeElement;
    const can = () => Array.from(sheet.current.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])'));
    const mobileWelcome = size === 'welcome-on' && window.matchMedia('(max-width:600px)').matches;
    const first = (mobileWelcome && sheet.current.querySelector('.welcome-on-close')) || sheet.current.querySelector('[data-auto]') || can()[0];
    first && first.focus();
    const key = e => {
      if (e.key === 'Escape') { onClose(); return; }
      /* keep Tab inside the sheet rather than letting focus
         wander the page behind it */
      if (e.key === 'Tab') {
        const f = can(); if (!f.length) return;
        e.preventDefault();
        const i = f.indexOf(document.activeElement);
        f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    };
    document.addEventListener('keydown', key);
    const lock = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', key);
      document.body.style.overflow = lock;
      prev && prev.focus && prev.focus();
    };
  }, []);

  return (
    /* mousedown, not click: a drag that starts inside and ends on the
       backdrop shouldn't count as dismissing it */
    <div className="ov" onMouseDown={e => { if (!sheet.current.contains(e.target)) onClose(); }}>
      <div className={'mdl' + (size ? ' ' + size : '')} ref={sheet}
        role={children ? 'dialog' : 'alertdialog'} aria-modal="true" aria-labelledby="mdl-t">
        {children || (
          <>
            <span className="mdl-mark">{mark || <XMark />}</span>
            <h2 className="mdl-t" id="mdl-t">{title}</h2>
            <p className="mdl-b" id="mdl-b">{rich(body)}</p>
            {extra}
            {actions || <button className="mdl-btn" type="button" ref={btn} onClick={onClose}>{cta}</button>}
          </>
        )}
      </div>
    </div>
  );
}

function Confirm({ t, contact, isNew, onNext, onBack, login }) {
  const [digits, setDigits] = useState(['', '', '', '', '', '']);
  const [left, setLeft] = useState(0);
  const [bad, setBad] = useState(false);
  const refs = useRef([]);

  useEffect(() => {
    if (left <= 0) return;
    const id = setTimeout(() => setLeft(s => s - 1), 1000);
    return () => clearTimeout(id);
  }, [left]);

  const filled = digits.every(d => d !== '');
  const put = (i, raw) => {
    const only = raw.replace(/\D/g, '');
    if (!only) { setDigits(d => { const n = [...d]; n[i] = ''; return n; }); return; }
    setDigits(d => {
      const n = [...d];
      only.split('').forEach((ch, k) => { if (i + k < 6) n[i + k] = ch; });
      return n;
    });
    const land = Math.min(i + only.length, 5);
    refs.current[land] && refs.current[land].focus();
  };
  const key = (i, e) => {
    if (e.key === 'Backspace' && !digits[i] && i > 0) refs.current[i - 1].focus();
    if (e.key === 'ArrowLeft' && i > 0) refs.current[i - 1].focus();
    if (e.key === 'ArrowRight' && i < 5) refs.current[i + 1].focus();
  };
  const mask = c => {
    if (!c) return '+244 •••••••04';
    if (c.includes('@')) {
      const [u, d] = c.split('@');
      return u.slice(0, 1) + '•'.repeat(Math.max(u.length - 1, 3)) + '@' + d;
    }
    /* keep the dial code readable — it's how they tell which number it went to */
    const hit = DIALS.find(d => c.startsWith(d.dial));
    const nat = hit ? c.slice(hit.dial.length) : c;
    return (hit ? hit.dial + ' ' : '') + '•'.repeat(Math.max(nat.length - 2, 3)) + nat.slice(-2);
  };

  return (
    <form className="form" onSubmit={e => {
      e.preventDefault();
      if (!filled) return;
      /* prototype rule: any six digits pass except 000000, so the flow
         stays walkable and the error is still reachable on purpose */
      if (digits.join('') === BAD_CODE) { setBad(true); return; }
      onNext();
    }}>
      <Mark t={t} brand />
      <h1 className="h1">{t.confirmTitle}</h1>
      <p className="sub">{login ? t.loginCodeSub : isNew || !contact ? t.confirmSubNew : t.confirmSub}<b>{mask(contact)}.</b></p>
      {!login && <Steps n={2} t={t} />}

      <div className="code">
        {digits.map((d, i) => (
          <input key={i} id={'code-' + i} ref={el => refs.current[i] = el}
            className={d ? 'filled' : ''} value={d} inputMode="numeric"
            autoComplete="one-time-code" maxLength={6} aria-label={`${t.code} ${i + 1}`}
            onChange={e => put(i, e.target.value)} onKeyDown={e => key(i, e)} />
        ))}
      </div>

      {bad && (
        <Modal t={t} title={t.codeBadT} body={t.codeBadB} cta={t.gotIt}
          onClose={() => {
            setBad(false);
            setDigits(['', '', '', '', '', '']);
            /* after the frame the modal's focus restore runs in */
            setTimeout(() => refs.current[0] && refs.current[0].focus(), 0);
          }} />
      )}

      <button className="btn" type="submit" disabled={!filled}>{t.cont}</button>
      <div className="resend">
        <span aria-live="polite">{left > 0
          ? <>{t.resend} · 0:{String(left).padStart(2, '0')}</>
          : <button type="button" onClick={() => setLeft(40)}>{t.resend} <span aria-hidden="true">↻</span></button>}</span>
        <button type="button" className="another-contact" onClick={onBack}>{t.another}</button>
      </div>
    </form>
  );
}

function CreateAccount({ t, acct, set, onNext, onBack }) {
  /* no password: the code in step 2 is what proves it's them. But they only
     proved ONE contact, so this is where the other one is asked for —
     Uzeka needs the email for receipts and settlement, and the number for
     the door. The confirmed one shows here settled, not as an empty field
     they have to retype. */
  const viaEmail = acct.contact.includes('@');
  const [cc, setCc] = useState(DEFAULT_CC);
  const [other, setOther] = useState('');
  const [touched, setTouched] = useState(false);

  const p = viaEmail ? parsePhone(other, cc) : null;
  const otherOk = viaEmail ? phoneOk(p.cc, p.nat) : isEmail(other);
  const nameOk = acct.name.trim().length > 1;
  const ok = nameOk && otherOk;
  const bad = touched && other.length > 0 && !otherOk;

  const submit = e => {
    e.preventDefault();
    setTouched(true);
    if (!ok) return;
    const value = viaEmail ? e164(p.cc, p.nat) : other.trim();
    set(viaEmail ? { email: acct.contact, phone: value } : { phone: acct.contact, email: value });
    onNext();
  };

  const confirmed = (
    <div className="group">
      <label className="lab">{viaEmail ? t.email : t.phone}<em>*</em></label>
      <div className="fld done">
        {viaEmail ? <Mail /> : <img src={createPhone} width="20" height="20" alt="" />}
        <input aria-label={viaEmail ? t.email : t.phone} value={acct.contact
          ? (viaEmail ? acct.contact : acct.contact.replace(/^(\+\d{3})(\d{3})(\d{3})(\d{3})$/, '$1 $2 $3 $4'))
          : '+244 925 351 904'} readOnly tabIndex={-1} aria-readonly="true" />
        <span className="done-t"><img src={createTick} width="16" height="16" alt="" />{t.confirmed}</span>
      </div>
    </div>
  );

  return (
    <form className="form" onSubmit={submit} noValidate>
      <Mark t={t} brand />
      <h1 className="h1">{t.createTitle}</h1>
      <p className="sub">{t.createSub}</p>
      <Steps n={3} t={t} />

      <div className="group">
        <label className="lab" htmlFor="nm">{t.fullName}<em>*</em></label>
        <div className="fld"><img src={createUser} width="20" height="20" alt="" /><input id="nm" value={acct.name} placeholder={t.namePh}
          autoComplete="name" onChange={e => set({ name: e.target.value })} /></div>
        <div className="help">{t.nameHelp}</div>
      </div>

      {confirmed}

      <div className="group">
        <label className="lab" htmlFor="other">{viaEmail ? t.phone : t.email}<em>*</em></label>
        {viaEmail ? (
          <PhoneField t={t} id="other" cc={cc} setCc={setCc} val={other}
            setVal={setOther} bad={bad} onBlur={() => setTouched(true)} />
        ) : (
          <div className={'fld' + (bad ? ' bad' : '')}>
            <Mail />
            <input id="other" value={other} inputMode="email" placeholder={t.emailPh}
              aria-invalid={bad} autoComplete="email" onBlur={() => setTouched(true)}
              onChange={e => setOther(e.target.value)} />
          </div>
        )}
        <div className="help">{viaEmail ? t.phoneWhy : t.emailWhy}</div>
        {bad && <div className="err" role="alert">{viaEmail ? t.invalidP : t.invalid}</div>}
      </div>

      <button className="btn" type="submit" disabled={!ok}>{t.cont}</button>
      <button type="button" className="back" onClick={onBack}><img src={createBack} width="16" height="16" alt="" />{t.back}</button>
    </form>
  );
}

const ROLE_ICONS = [roleIndividual, roleAgency, roleTicket];   /* person · briefcase · ticket, as in their build */

function Role({ t, acct, set, onNext, onBack }) {
  useEffect(() => { if (!acct.role) set({ role: t.roles[0][0] }); }, []);

  return (
    <form className="form" onSubmit={e => { e.preventDefault(); onNext(); }}>
      <Mark t={t} brand />
      <h1 className="h1">{t.roleTitle}</h1>
      <p className="sub">{t.roleSub}</p>
      <Steps n={4} t={t} />

      <div className="cards" role="radiogroup" aria-label={t.roleTitle}>
        {t.roles.map(([id, title, desc], i) => {
          const on = acct.role === id;
          return (
            <button type="button" key={id} role="radio" aria-checked={on} data-role={id}
              className={'card' + (on ? ' on' : '')} onClick={() => set({ role: id })}>
              <span className="chip"><img src={ROLE_ICONS[i]} alt="" /></span>
              <span className="card-txt">
                <span className="card-t">{title}</span>
                <span className="card-d">{desc}</span>
              </span>
              <span className="radio" />
            </button>
          );
        })}
      </div>

      <button className="btn" type="submit">{t.cont}</button>
      <button type="button" className="back" onClick={onBack}><img src={createBack} width="16" height="16" alt="" />{t.back}</button>
    </form>
  );
}

function Org({ t, acct, set, onDone, onBack, done }) {
  const F = t.orgFor[acct.role] || t.orgFor.agency;
  /* the slug follows the name until they edit it themselves, then it's theirs */
  const [touched, setTouched] = useState(Boolean(acct.slug && acct.slug !== slugify(acct.org)));
  const [state, setState] = useState(() => acct.slug.length >= 3 ? (RESERVED.includes(acct.slug) ? 'taken' : 'free') : '');     /* '' · short · checking · free · taken */
  const timer = useRef(null);

  const nameOk = acct.org.trim().length > 1;
  const ok = nameOk && state === 'free';

  /* one place decides the slug's status, whether it was typed or derived */
  const check = v => {
    clearTimeout(timer.current);
    if (!v) { setState(''); return; }
    if (v.length < 3) { setState('short'); return; }
    setState('checking');
    timer.current = setTimeout(() => setState(RESERVED.includes(v) ? 'taken' : 'free'), 550);
  };
  useEffect(() => () => clearTimeout(timer.current), []);

  const onName = v => {
    const patch = { org: v };
    if (!touched) { patch.slug = slugify(v); check(patch.slug); }
    set(patch);
  };
  const onSlug = v => {
    const sl = slugify(v);
    setTouched(true); set({ slug: sl }); check(sl);
  };

  const msg = { short: t.addrShort, checking: t.addrChecking, free: t.addrFree, taken: t.addrTaken }[state];

  return (
    <form className="form" onSubmit={e => { e.preventDefault(); if (ok) onDone(); }}>
      <Mark t={t} brand />
      <h1 className="h1">{t.orgPageTitle}</h1>
      <p className="sub">{t.orgSub}</p>
      <Steps n={5} t={t} />

      <div className="group">
        <label className="lab" htmlFor="og">{F.label}<em>*</em></label>
        <div className="fld"><img src={orgUser} width="20" height="20" alt="" />
          <input id="og" value={acct.org} placeholder={F.ph} onChange={e => onName(e.target.value)} /></div>
      </div>

      <div className="group">
        <label className="lab" htmlFor="sg">{t.addr}<em>*</em></label>
        <div className="addr">
          <div className={'fld' + (state === 'taken' ? ' bad' : '')}>
            <Www width="18" height="18" />
            <input id="sg" value={acct.slug} placeholder={({ individual: t.addrPh, agency: t.agencyAddrPh, producer: t.producerAddrPh }[acct.role || 'agency'] || t.agencyAddrPh)} spellCheck="false"
              autoCapitalize="none" autoCorrect="off" aria-describedby="sg-s"
              onChange={e => onSlug(e.target.value)} />
          </div>
          <span className="addr-sfx">{DOMAIN}</span>
        </div>
        <div id="sg-s" className={'addr-s ' + state} role="status">{msg}</div>
      </div>

      <button className="btn" type="submit" disabled={!ok}>{t.cont}</button>
      <button type="button" className="back" onClick={onBack}><img src={createBack} width="16" height="16" alt="" />{t.back}</button>
      {done && <p className="err" style={{ color: 'var(--green)', textAlign: 'center' }}>{t.done}</p>}
    </form>
  );
}

/* ═══════════════════════════════════════════════════════════
   6 · DASHBOARD
   ═══════════════════════════════════════════════════════════ */

const NEW_EVENT_LOOK = ['a', 'b', 'c'];

/* An organiser can hold more than one — their own agency and a festival
   they help run — so the chip is a switcher, not a label. */
const ORGS = [
  { id: 'alpha',  name: 'ALPHA',              role: 'admin',  color: 'var(--primary)' },
  { id: 'live',   name: 'Luanda Live',        role: 'admin',  color: 'var(--secondary)' },
  { id: 'namibe', name: 'Festival do Namibe', role: 'member', color: 'var(--advance)' }
];

function NewEvent({ t, onClose, onComplete, lang = 'en' }) {
  const pt = lang === 'pt';
  const [at, setAt] = useState(0);
  const [pick, setPick] = useState(2);
  const [f, setF] = useState({
    name: '', tagline: '', category: '', desc: '', client: false, clientName: '',
    date: '', start: '', end: '', doors: '',
    venue: '', city: '', address: '', cap: '',
    headline: '', sub: '', colour: '#0088ff', cover: false
  });
  const [tix, setTix] = useState([{ name: '', price: '', qty: '' }]);
  const set = (k, v) => setF(o => ({ ...o, [k]: v }));
  const setTx = (i, k, v) => setTix(l => l.map((r, j) => j === i ? { ...r, [k]: v } : r));

  /* type 0 is invitation-only, so it has nothing to sell */
  const ticketed = pick !== 0;
  const ids = ['type', 'event', 'when', 'where'].concat(ticketed ? ['tickets'] : [], ['page', 'publish']);
  const id = ids[Math.min(at, ids.length - 1)];
  const L = { type: t.wz.steps[0], event: t.wz.steps[1], when: t.wz.steps[2], where: t.wz.steps[3],
    tickets: t.wz.steps[4], page: t.wz.steps[5], publish: t.wz.steps[6] };

  const hasTicket = tix.some(x => x.name.trim() && x.price !== '' && x.qty !== '');
  const done = {
    type: true,
    event: !!f.name.trim(),
    when: !!f.date && !!f.start,
    where: !!f.venue.trim() && !!f.city.trim(),
    tickets: !ticketed || hasTicket,
    page: !!(f.cover || f.colour),
    publish: true
  };
  /* what stops it going live, as opposed to what stops it being saved */
  const gates = [
    [pt ? 'Nome, data e local' : 'Name, date and venue', done.event && done.when && done.where],
    [pt ? 'Pelo menos um tipo de bilhete' : 'At least one ticket type', !ticketed || hasTicket],
    [pt ? 'Capa ou cor de marca' : 'Cover or brand colour', done.page],
    [pt ? 'Conta de recebimento' : 'Payout account', false],
    ...(f.client ? [[pt ? 'Aprovação do cliente' : 'Client approval', false]] : [])
  ];
  const canDraft = !!f.name.trim();
  const finish = () => onComplete
    ? onComplete({ name: f.name.trim(), date: f.date, venue: f.venue.trim(), type: pick })
    : onClose();

  const Opt = () => <em className="wz-opt">{pt ? 'opcional' : 'optional'}</em>;

  return (
    <Modal size="wide" onClose={onClose}>
      <div className="wz-h">
        <h2 id="mdl-t">{t.wz.title}</h2>
        <button className="wz-x" type="button" onClick={onClose} aria-label={t.close}>
          <Ic width="20" height="20"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" /></Ic>
        </button>
      </div>

      <div className="wz-n">{t.wz.step(at + 1, ids.length)} · {L[id]}</div>
      <div className="wz-steps">
        {ids.map((k, i) => <div key={k} className={'wz-st' + (i === at ? ' on' : i < at ? ' ok' : '')}>
          <i>{i + 1}</i>{L[k]}</div>)}
      </div>

      {id === 'type' && <>
        <div className="wz-q">{t.wz.q}</div>
        <div className="wz-cards" role="radiogroup" aria-label={t.wz.q}>
          {t.wz.types.map(([pv, name, desc], i) => (
            <button type="button" key={name} role="radio" aria-checked={pick === i}
              className={'wz-c' + (pick === i ? ' on' : '')} onClick={() => setPick(i)}>
              <span className={'wz-pv ' + NEW_EVENT_LOOK[i]}>{pv}</span>
              <span className="wz-r"><i />{name}</span>
              <span className="wz-d">{desc}</span>
            </button>
          ))}
        </div>
        <div className="wz-sub">{pt ? 'Começar a partir de' : 'Start from'} <Opt /></div>
        <div className="wz-sw">
          {[pt ? 'Em branco' : 'Blank', pt ? 'Evento anterior' : 'A past event',
            pt ? 'Modelo' : 'Template', 'Excel'].map((x, i) =>
            <button key={x} type="button" className={'wz-pill' + (i === 0 ? ' on' : '')}>{x}</button>)}
        </div>
        <div className="wz-hint">{t.wz.hint}</div>
      </>}

      {id === 'event' && <div className="wz-grid">
        <label className="wz-full">{pt ? 'Nome do evento' : 'Event name'} <b className="wz-req">*</b>
          <input autoFocus value={f.name} onChange={e => set('name', e.target.value)} /></label>
        <label>{pt ? 'Slogan' : 'Tagline'} <Opt />
          <input value={f.tagline} onChange={e => set('tagline', e.target.value)} /></label>
        <label>{pt ? 'Categoria' : 'Category'} <Opt />
          <input value={f.category} onChange={e => set('category', e.target.value)} /></label>
        <label className="wz-full">{pt ? 'Descrição' : 'Description'} <Opt />
          <textarea rows="3" value={f.desc} onChange={e => set('desc', e.target.value)} /></label>
        <label className="wz-full wz-chk">
          <input type="checkbox" checked={f.client} onChange={e => set('client', e.target.checked)} />
          <span>{pt ? 'Estou a produzir este evento para um cliente' : 'I am producing this event for a client'} <Opt /></span>
        </label>
        {f.client && <label className="wz-full">{pt ? 'Cliente' : 'Client'} <Opt />
          <input value={f.clientName} onChange={e => set('clientName', e.target.value)} /></label>}
      </div>}

      {id === 'when' && <div className="wz-grid">
        <label>{pt ? 'Data' : 'Date'} <b className="wz-req">*</b>
          <input type="date" value={f.date} onChange={e => set('date', e.target.value)} /></label>
        <label>{pt ? 'Hora de início' : 'Start time'} <b className="wz-req">*</b>
          <input type="time" value={f.start} onChange={e => set('start', e.target.value)} /></label>
        <label>{pt ? 'Fim' : 'Ends'} <Opt />
          <input type="time" value={f.end} onChange={e => set('end', e.target.value)} /></label>
        <label>{pt ? 'Abertura de portas' : 'Doors open'} <Opt />
          <input type="time" value={f.doors} onChange={e => set('doors', e.target.value)} /></label>
      </div>}

      {id === 'where' && <div className="wz-grid">
        <label>{pt ? 'Local' : 'Venue'} <b className="wz-req">*</b>
          <input value={f.venue} onChange={e => set('venue', e.target.value)} /></label>
        <label>{pt ? 'Cidade' : 'City'} <b className="wz-req">*</b>
          <input value={f.city} onChange={e => set('city', e.target.value)} /></label>
        <label className="wz-full">{pt ? 'Morada' : 'Address'} <Opt />
          <input value={f.address} onChange={e => set('address', e.target.value)} /></label>
        <label>{pt ? 'Lotação' : 'Capacity'} <Opt />
          <input type="number" min="0" value={f.cap} onChange={e => set('cap', e.target.value)} /></label>
      </div>}

      {id === 'tickets' && <>
        <div className="wz-sub">{pt ? 'Tipos de bilhete' : 'Ticket types'} <b className="wz-req">*</b></div>
        {tix.map((r, i) => <div className="wz-tix" key={i}>
          <label>{pt ? 'Nome' : 'Name'}<input value={r.name} onChange={e => setTx(i, 'name', e.target.value)} /></label>
          <label>{pt ? 'Preço' : 'Price'}<input type="number" min="0" value={r.price} onChange={e => setTx(i, 'price', e.target.value)} /></label>
          <label>{pt ? 'Qtd.' : 'Qty'}<input type="number" min="0" value={r.qty} onChange={e => setTx(i, 'qty', e.target.value)} /></label>
          <button type="button" className="wz-del" aria-label={pt ? 'Remover' : 'Remove'}
            disabled={tix.length === 1} onClick={() => setTix(l => l.filter((_, j) => j !== i))}>×</button>
        </div>)}
        <button type="button" className="wz-pill" onClick={() => setTix(l => l.concat({ name: '', price: '', qty: '' }))}>
          + {pt ? 'Outro tipo' : 'Another type'}</button>
        {f.cap && tix.reduce((n, r) => n + (+r.qty || 0), 0) > +f.cap &&
          <div className="wz-warn">{pt ? 'Os bilhetes excedem a lotação do local.' : 'Tickets exceed the venue capacity.'}</div>}
        <div className="wz-hint">{pt ? 'Níveis, códigos promocionais e janelas de venda ficam para o separador Bilhetes.'
          : 'Tiers, promo codes and sale windows live on the Tickets tab.'}</div>
      </>}

      {id === 'page' && <div className="wz-grid">
        <label className="wz-full wz-chk">
          <input type="checkbox" checked={f.cover} onChange={e => set('cover', e.target.checked)} />
          <span>{pt ? 'Imagem de capa carregada' : 'Cover image uploaded'} <Opt /></span>
        </label>
        <label>{pt ? 'Cor de marca' : 'Brand colour'}
          <input type="color" value={f.colour} onChange={e => set('colour', e.target.value)} /></label>
        <label>{pt ? 'Título da capa' : 'Cover headline'} <Opt />
          <input value={f.headline} onChange={e => set('headline', e.target.value)} /></label>
        <label className="wz-full">{pt ? 'Subtítulo' : 'Cover subtext'} <Opt />
          <input value={f.sub} onChange={e => set('sub', e.target.value)} /></label>
        <div className="wz-hint wz-full">{pt ? 'Galeria, alinhamento e FAQ ficam para o separador Página.'
          : 'Gallery, line-up and FAQ live on the Page tab.'}</div>
      </div>}

      {id === 'publish' && <>
        <div className="wz-sub">{pt ? 'Antes de publicar' : 'Before it can go live'}</div>
        {gates.map(([label, ok2]) => <div className={'wz-gate' + (ok2 ? ' ok' : '')} key={label}>
          <i />{label}</div>)}
        <div className="wz-hint">{pt
          ? 'Pode guardar o rascunho agora e tratar do resto nos separadores do evento — orçamento, fornecedores, serviços, equipa.'
          : 'You can save the draft now and do the rest on the event’s own tabs — budget, suppliers, services, team.'}</div>
      </>}

      <div className="wz-f">
        {at > 0 && <button className="btn-2" type="button" onClick={() => setAt(at - 1)}>{pt ? 'Voltar' : 'Back'}</button>}
        {canDraft && id !== 'publish' &&
          <button className="btn-2" type="button" onClick={finish}>{pt ? 'Guardar rascunho' : 'Save draft'}</button>}
        <button className="btn" type="button" disabled={!done[id]}
          onClick={() => id === 'publish' ? finish() : setAt(at + 1)}>
          {id === 'publish' ? (pt ? 'Guardar rascunho' : 'Save draft') : t.cont}
        </button>
      </div>
    </Modal>
  );
}

function OverviewWelcome({ pt, onClose, onStart }) {
  /* one view with the three steps and a single CTA, as it was before the
     six-step carousel; the copy is kept from those steps */
  const steps = pt ? [
    ['Crie o seu evento', 'Adicione o nome, a data e o local para criar o primeiro rascunho.'],
    ['Configure os bilhetes', 'Escolha os tipos de bilhete, preços e quantidades disponíveis.'],
    ['Valide à porta', 'Valide os bilhetes dos convidados à chegada com o scanner.']
  ] : [
    ['Create your event', 'Add a name, date and venue to create your first event draft.'],
    ['Set up tickets', 'Choose ticket types, prices and available quantities.'],
    ['Scan at the door', 'Validate guests’ tickets as they arrive with the scanner.']
  ];
  return <Modal size="welcome-on" onClose={onClose}>
    <div className="welcome-on-copy">
      <div className="welcome-on-eyebrow"><span>UZEKA</span> ON</div>
      <h2 id="mdl-t">{pt ? 'O seu primeiro evento começa aqui' : 'Your first event starts here'}</h2>
      <p className="welcome-on-sub">{pt ? 'Três passos do rascunho à porta aberta.' : 'Three steps from draft to doors open.'}</p>
      <div className="welcome-on-features">
        {steps.map(([title, detail], i) => <div key={title}>
          <i>{i + 1}</i><div><strong>{title}</strong><p>{detail}</p></div>
        </div>)}
      </div>
      <button className="welcome-on-start" disabled={!EVENT_CREATION_ENABLED} data-auto onClick={onStart}>
        {pt ? 'Criar o primeiro evento' : 'Create your first event'}
      </button>
    </div>
    <div className="welcome-on-art" aria-hidden="true">
      <div className="welcome-shader"><LiquidMetalBackground /></div>
      <img className="welcome-mobile-image" src={welcomeMobile} alt="" />
    </div>
    <button className="welcome-on-close" onClick={onClose} aria-label={pt ? 'Fechar' : 'Close welcome'}>×</button>
  </Modal>;
}

function OverviewSetupForm({ step, pt, event, payment, onClose, onSave, onCreate }) {
  const [value, setValue] = useState(step === 3 ? payment || '' : '');
  const [amount, setAmount] = useState('');
  const [quantity, setQuantity] = useState('');
  const titles = pt ? ['Criar evento', 'Configurar bilhetes', 'Convidar membro', 'Configurar pagamento'] :
    ['Create event', 'Set up tickets', 'Invite team member', 'Set up payment method'];
  return <Modal onClose={onClose}>
    <div className="wz-h"><h2 id="mdl-t">{titles[step]}</h2><button className="wz-x" onClick={onClose} aria-label={pt ? 'Fechar' : 'Close'}>×</button></div>
    {step === 1 && !event ? <div className="overview-form">
      <p>{pt ? 'Crie primeiro um evento para continuar.' : 'Create an event first to continue.'}</p>
      <button className="overview-create" disabled={!EVENT_CREATION_ENABLED} onClick={onCreate}>{pt ? 'Criar evento' : 'Create event'}</button>
    </div> : <form className="overview-form" onSubmit={e => { e.preventDefault(); onSave({ value: value.trim(), amount, quantity }); }}>
      {step === 1 && <>
        <p>{event.name}</p>
        <label>{pt ? 'Tipo de bilhete' : 'Ticket type'}<input data-auto required placeholder={pt ? 'Ex. Geral' : 'e.g. General admission'} value={value} onChange={e => setValue(e.target.value)} /></label>
        <label>{pt ? 'Preço (Kz)' : 'Price (Kz)'}<input required type="number" min="0" step="0.01" value={amount} onChange={e => setAmount(e.target.value)} /></label>
        <label>{pt ? 'Quantidade' : 'Quantity'}<input required type="number" min="1" step="1" value={quantity} onChange={e => setQuantity(e.target.value)} /></label>
      </>}
      {step === 2 && <label>{pt ? 'Email do membro' : 'Team member email'}<input data-auto required type="email" value={value} onChange={e => setValue(e.target.value)} placeholder="name@example.com" /></label>}
      {step === 3 && <>
        <p>{pt ? 'Escolha um método para receber os pagamentos. Esta seleção é apenas uma prévia.' : 'Choose how to receive settlements. This selection is a prototype preview.'}</p>
        {(pt ? [['bank', 'Transferência bancária'], ['mobile', 'Carteira móvel']] : [['bank', 'Bank transfer'], ['mobile', 'Mobile money']]).map(([id, label]) =>
          <label className="payment-option" key={id}><input type="radio" name="payment" required value={id} checked={value === id} onChange={() => setValue(id)} />{label}</label>)}
      </>}
      <div className="overview-form-actions"><button type="button" onClick={onClose}>{pt ? 'Cancelar' : 'Cancel'}</button>
        <button className="overview-create" type="submit">{step === 1 ? (pt ? 'Guardar bilhetes' : 'Save tickets') : step === 2 ? (pt ? 'Adicionar convite' : 'Add invitation') : (pt ? 'Guardar método' : 'Save method')}</button></div>
    </form>}
  </Modal>;
}

function OverviewIcon({ name }) {
  return <span className="overview-icon" aria-hidden="true"><img src={overviewAssets[name]} alt="" /></span>;
}

function OverviewBrand({ t }) {
  return <div className="overview-brand" aria-label="Uzeka ON">
    <span className="overview-brand-letters">{['imgGroup6977','imgGroup6981','imgGroup6980','imgGroup6979','imgGroup6978'].map(name =>
      <img key={name} src={overviewAssets[name]} alt="" />)}</span>
    <span className="on-tag">{t.on}</span>
  </div>;
}

const ACTIVE_EVENTS = [
  { id: 'luanda', name: 'Luanda Sessions', days: 5, sold: 624, capacity: 1000, checked: 310, price: 6500, status: 'On sale', color: '#7454d9' },
  { id: 'atlantic', name: 'Atlantic Food Fest', days: 0, sold: 382, capacity: 500, checked: 240, price: 7000, status: 'Live', color: '#e17942' },
  { id: 'namibe', name: 'Namibe Culture Night', days: -8, sold: 242, capacity: 250, checked: 184, price: 7200, status: 'Completed', color: '#258c99' }
];
function EventState({ state, pt }) {
  const label = (pt ? { soon: 'Pendente', live: 'Em curso', done: 'Concluído' }
                    : { soon: 'Pending', live: 'Happening now', done: 'Completed' })[state];
  const icon = { soon: eventClock, done: eventCheck, live: eventPlay }[state];
  return <i className={'re-st re-' + state} role="img" aria-label={label} data-tooltip={label}>
    <img src={icon} alt="" />
  </i>;
}

const eventThumbnails = { luanda: eventLuanda, atlantic: eventAtlantic, namibe: eventNamibe };

const eventDate = days => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
};

function ActiveOverview({ pt, mode, draft, onCreate, initialSelection, onClearSelection }) {
  const [period, setPeriod] = useState(30);
  const [selected, setSelected] = useState(initialSelection || null);
  const closeSelection = () => { setSelected(null); onClearSelection(); };
  const events = draft ? [{ id: 'draft', name: draft.name, sold: 0, checked: 0, price: 0, status: 'Draft', color: '#6798ca', date: draft.date }, ...ACTIVE_EVENTS] : ACTIVE_EVENTS;
  const labels = pt ? {
    welcome: 'Bem-vindo de volta, Prince 👋', intro: 'Acompanhe os seus eventos e a atividade no Uzeka.',
    sold: 'Bilhetes vendidos', sales: 'Vendas brutas', checked: 'Entradas validadas', upcoming: 'Eventos futuros',
    trend: 'Atividade de bilhetes', recent: 'Eventos recentes', event: 'Evento', date: 'Data', status: 'Estado',
    sale: 'À venda', done: 'Concluído', draft: 'Rascunho', create: 'Criar evento', days: 'dias', close: 'Fechar',
    sample: 'Dados de exemplo', tickets: 'Bilhetes', checkins: 'Entradas'
  } : {
    welcome: 'Welcome back, Prince 👋', intro: 'Track your events and activity on Uzeka.',
    sold: 'Tickets sold', sales: 'Gross sales', checked: 'Checked in', upcoming: 'Upcoming events',
    trend: 'Ticket activity', recent: 'Recent events', event: 'Event', date: 'Date', status: 'Status',
    sale: 'On sale', done: 'Completed', draft: 'Draft', create: 'Create event', days: 'days', close: 'Close',
    sample: 'Sample data', tickets: 'Tickets', checkins: 'Check-ins'
  };
  const number = n => n.toLocaleString(pt ? 'pt-AO' : 'en-GB');
  const money = n => 'Kz ' + number(n);
  const total = events.reduce((a, e) => ({ sold: a.sold + e.sold, checked: a.checked + e.checked, sales: a.sales + e.sold * e.price, upcoming: a.upcoming + (e.days > 0 ? 1 : 0) }), { sold: 0, checked: 0, sales: 0, upcoming: 0 });
  const raw = [12, 19, 15, 25, 22, 32, 29, 36, 30, 43, 38, 47, 42, 52, 46, 57, 49, 62, 55, 68, 61, 73, 66, 79, 70, 84, 76, 91, 82, 96];
  const values = period === 7 ? raw.slice(-7) : period === 90 ? raw.map((v, i) => Math.max(5, v * .75 + 12 * Math.sin(i * .8))) : raw;
  const points = values.map((v, i) => [12 + i * 716 / (values.length - 1), 180 - v * 1.55]);
  const line = points.map(([x, y], i) => i ? `L${x.toFixed(1)} ${y.toFixed(1)}` : `M${x} ${y.toFixed(1)}`).join(' ');
  const status = value => value === 'Live' ? (pt ? 'Em curso' : 'Happening now') : value === 'On sale' ? labels.sale : value === 'Completed' ? labels.done : labels.draft;
  return <section className="active-overview">
    {mode === 'home' && <>
      <div className="active-intro"><div><h1>{labels.welcome}</h1><p>{labels.intro}</p></div><span className="sample-label">{labels.sample}</span></div>
      <div className="active-metrics">{[
        [labels.sold, number(total.sold)], [labels.sales, money(total.sales)], [labels.checked, number(total.checked)], [labels.upcoming, number(total.upcoming)]
      ].map(([label, value]) => <div className="active-metric" key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>
      <div className="active-chart">
        <div className="active-chart-head"><h2>{labels.trend}</h2><div className="active-period" aria-label={pt ? 'Período' : 'Period'}>
          {[7, 30, 90].map(n => <button key={n} aria-pressed={period === n} onClick={() => setPeriod(n)}>{n} {labels.days}</button>)}
        </div></div>
        <svg viewBox="0 0 740 200" preserveAspectRatio="none" role="img" aria-label={labels.trend}>
          <defs><linearGradient id="active-area" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#1791e5" stopOpacity=".24" /><stop offset="1" stopColor="#1791e5" stopOpacity=".015" /></linearGradient></defs>
          {[30, 75, 120, 165].map(y => <line key={y} x1="0" x2="740" y1={y} y2={y} stroke="#e9edf1" strokeDasharray="4 4" />)}
          <path d={line + ' L728 185 L12 185 Z'} fill="url(#active-area)" />
          <path d={line} fill="none" stroke="#1791e5" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
        </svg>
        <div className="active-chart-axis"><span>{period} {labels.days}</span><span>{pt ? 'Hoje' : 'Today'}</span></div>
      </div>
    </>}
    <div className="active-events">
      <div className="active-events-head"><h2>{labels.recent}</h2>{mode !== 'home' && <button className="overview-create" disabled={!EVENT_CREATION_ENABLED} onClick={onCreate}>{labels.create}</button>}</div>
      <div className="active-table-wrap"><table><thead><tr><th>{labels.event}</th><th>{labels.date}</th><th>{labels.sold}</th><th>{labels.status}</th></tr></thead>
      <tbody>{events.map(e => <tr key={e.id}>
        <td><button className="active-event-link" onClick={() => setSelected(e)}><i style={{ background: e.color }}>{e.name[0]}</i>{e.name}</button></td>
        <td>{e.date || eventDate(e.days)}</td><td>{number(e.sold)}</td>
        <td><span className={'event-status ' + (e.status === 'On sale' ? 'sale' : '')}>{status(e.status)}</span></td>
      </tr>)}</tbody></table></div>
    </div>
    {selected && <Modal onClose={closeSelection}>
      <div className="wz-h"><h2 id="mdl-t">{selected.name}</h2><button className="wz-x" onClick={closeSelection} aria-label={labels.close}>×</button></div>
      <div className="overview-form"><p>{selected.date || eventDate(selected.days)} · {status(selected.status)}</p>
        <p>{labels.tickets} · {number(selected.sold)}</p><p>{labels.checkins} · {number(selected.checked)}</p>
        <button className="overview-create" onClick={closeSelection}>{labels.close}</button></div>
    </Modal>}
  </section>;
}

const EVENT_CREATION_ENABLED = true;   /* the create-event wizard is wired up now */

function WorkspaceEvent({event,pt,onClick}){
  const now=Date.now();
  const stamp=(date,time)=>Date.parse(date+'T'+time+':00+01:00');
  const start=stamp(event.date,event.start);
  const last=event.extraDates?.at(-1)?.date || event.date;
  const end=stamp(event.endDate||last,event.end||'23:59');
  const days=now>end?-1:now<start?1:0;
  const capacity=Number(event.capacity)||event.tickets.reduce((total,t)=>total+Number(t.qty||0)*Number(t.participants||1),0);
  return <RecentEventItem event={{name:event.name,date:event.date,days,capacity,sold:0}}
    thumbnail={event.cover||event.gallery?.[0]||overviewAssets.imgCalendarDotsDuotone}
    statusIcon={<EventState state={days<0?'done':days?'soon':'live'} pt={pt}/>} pt={pt} onClick={onClick}/>;
}

function Workspace({ t, lang, variant = 'new', guideRequest, onGuideScreen }) {
  const isActive = variant === 'active';
  const [nav, setNav] = useState('home');
  const [active, setActive] = useState(0);
  const [wiz, setWiz] = useState(false);
  const startEvent = () => { if (EVENT_CREATION_ENABLED) setWiz(true); };
  const [dialog, setDialog] = useState('');
  const [setupStep, setSetupStep] = useState(null);
  const [welcomeOpen, setWelcomeOpen] = useState(false);
  const welcomeSeen = useRef(new Set());
  const [progress, setProgress] = useState({});
  const [orgId, setOrgId] = useState(ORGS[0].id);
  const [orgOpen, setOrgOpen] = useState(false);
  const [show, setShow] = useState(false);
  const orgWrap = useRef(null);
  const orgBtn = useRef(null);
  const org = ORGS.find(o => o.id === orgId) || ORGS[0];
  const work = progress[orgId] || { event: null, tickets: [], invites: [], published: false, payment: '' };
  const updateWork = patch => setProgress(prev => ({ ...prev, [orgId]: { ...work, ...patch } }));
  const completed = [!!work.event, !!work.tickets.length, !!work.invites.length, !!work.payment];
  useEffect(() => {
    const key = 'uzeka-overview-welcome-' + orgId;
    let seen = welcomeSeen.current.has(key);
    try { seen = seen || sessionStorage.getItem(key) === 'seen'; } catch {}
    if (isActive || seen || work.event || nav !== 'home' || wiz || dialog || setupStep !== null || welcomeOpen) return;
    const timer = window.setTimeout(() => {
      welcomeSeen.current.add(key);
      try { sessionStorage.setItem(key, 'seen'); } catch {}
      setWelcomeOpen(true);
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [isActive, orgId, work.event, nav, wiz, dialog, setupStep, welcomeOpen]);
  const d = t.dash2;
  const pt = lang === 'pt';
  const copy = pt ? {
    overview: 'Visão geral', welcome: 'Bem-vindo, Prince 👋',
    intro: 'Prepare o seu primeiro evento no Uzeka. Crie o evento, configure bilhetes e organize a sua equipa.',
    explore: 'Explore', steps: ['Criar um Evento', 'Configurar Bilhetes', 'Convidar a Equipa', 'Configurar Método de Pagamento'],
    desc: ['Defina o nome, a data e o local do seu evento.', 'Crie tipos de bilhete e defina o preço e a quantidade disponível.', 'Convide membros da equipa para ajudar a gerir o evento.', 'Publique o evento para o disponibilizar no Uzeka.'],
    actions: ['Criar Evento', 'Configurar Bilhetes', 'Convidar Membro', 'Configurar Pagamento'],
    empty: 'Ainda não criou eventos.', first: 'Criar o Primeiro Evento', org: 'ORGANIZAÇÃO', recent: 'EVENTOS RECENTES', workspace: 'ESPAÇO',
    gPlan: 'PLANEAMENTO', gMarket: 'MERCADO', gFinance: 'FINANÇAS', gTickets: 'BILHETES',
    budgets: 'Orçamentos', tasks: 'Tarefas', suppliers: 'Fornecedores', templates: 'Modelos',
    services: 'Serviços', purchases: 'Compras', expenses: 'Despesas', charges: 'Encargos',
    holders: 'Clientes', offers: 'Ofertas'
  } : {
    overview: 'Overview', welcome: 'Welcome, Prince 👋',
    intro: 'Get your first event ready on Uzeka. Create the event, set up tickets and bring your team on board.',
    explore: 'Explore', steps: ['Create an Event', 'Set Up Tickets', 'Invite Your Team', 'Set Up Payment Method'],
    desc: ['Add your event name, date and venue to create a draft.', 'Set ticket types, prices and quantities for your event.', 'Invite team members to help manage your event.', 'Choose how you want to receive your Uzeka settlements.'],
    actions: ['Create Event', 'Set Up Tickets', 'Invite Team Member', 'Set Up Payment Method'],
    empty: 'You have not created any events yet.', first: 'Create Your First Event', org: 'ORGANIZATION', recent: 'RECENT EVENTS', workspace: 'WORKSPACE',
    gPlan: 'PLANNING', gMarket: 'MARKETPLACE', gFinance: 'FINANCE', gTickets: 'TICKETS',
    budgets: 'Budgets', tasks: 'Tasks', suppliers: 'Suppliers', templates: 'Templates',
    services: 'Services', purchases: 'Purchases', expenses: 'Expenses', charges: 'Charges',
    holders: 'Customers', offers: 'Offers'
  };
  const items = [['home', 'imgVuesaxBoldHome', copy.overview], ['events', 'imgCalendarDotsDuotone', d.events], ['team', 'imgUsersThreeDuotone', d.team]];

  /* The feature set is too long for one flat list, so everything past the
     top three sits in collapsible groups. */
  const groups = [
    ['plan', copy.gPlan, [['budgets', 'navimgNotebookDuotone', copy.budgets], ['tasks', 'navimgListChecksDuotone', copy.tasks],
      ['suppliers', 'navimgUsersFourDuotone', copy.suppliers], ['templates', 'navimgFilesDuotone', copy.templates]]],
    ['market', copy.gMarket, [['services', 'navimgFolderOpenDuotone', copy.services], ['purchases', 'navimgChecksDuotone', copy.purchases]]],
    ['finance', copy.gFinance, [['expenses', 'navimgChartDonutDuotone', copy.expenses], ['charges', 'navimgTableDuotone', copy.charges]]],
    ['tickets', copy.gTickets, [['holders', 'navimgUsersDuotone', copy.holders], ['offers', 'navimgGiftDuotone', copy.offers]]]
  ];
  /* every id the nav can reach, so the page title always resolves */
  const allItems = items.concat(groups.flatMap(g => g[2].map(i => [i[0], null, i[2]])));
  const groupOf = id => (groups.find(g => g[2].some(i => i[0] === id)) || [])[0];
  const [openG, setOpenG] = useState(['organization']);
  const toggleG = g => setOpenG(o => o.includes(g) ? [] : [g]);
  const openAction = i => { if (i === 0) startEvent(); else setSetupStep(i); };
  const saveSetup = data => {
    if (setupStep === 1) updateWork({ tickets: [...work.tickets, data], published: false });
    if (setupStep === 2) updateWork({ invites: [...work.invites, data.value] });
    if (setupStep === 3) updateWork({ payment: data.value });
    setSetupStep(null);
    setActive(Math.min(setupStep + 1, 3));
  };
  const [eventId, setEventId] = useState(null);
  const [guideView, setGuideView] = useState(null);
  const go = (id, selected = null) => {
    setGuideView(null);
    onGuideScreen?.(id === 'events' ? (selected ? 'event-overview' : 'events-list') : id === 'home' ? 'active' : '');
    setEventId(selected);
    setNav(id);
    setShow(false);
    window.scrollTo(0,0);
  };
  useEffect(() => {
    if (!guideRequest) return;
    const { item } = guideRequest;
    setShow(false);
    setNav(item.view ? 'events' : 'home');
    setEventId(item.view && item.view !== 'list' ? 'festival' : null);
    setGuideView(item.view ? guideRequest : null);
    setWiz(item.create || false);
    window.scrollTo(0,0);
  }, [guideRequest]);
  const menuButton = <button className="dmenu" onClick={() => setShow(true)} aria-expanded={show} aria-label={d.menu}><Ic width="20" height="20"><path d="M4 7h16M4 12h16M4 17h16" /></Ic></button>;
  const eventList = nav === 'events' && (isActive || work.event || work.created?.length);
  useEffect(() => {
    if (!orgOpen && !show) return;
    const away = e => { if (orgWrap.current && !orgWrap.current.contains(e.target)) setOrgOpen(false); };
    const esc = e => { if (e.key === 'Escape') { setOrgOpen(false); setShow(false); orgBtn.current?.focus(); } };
    document.addEventListener('mousedown', away);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', away); document.removeEventListener('keydown', esc); };
  }, [orgOpen, show]);
  return (
    <div className="dash new-overview">
      <div className={'sb-scrim' + (show ? ' on' : '')} onClick={() => setShow(false)} />
      <aside className={'sb overview-sidebar' + (show ? ' show' : '')}>
        <div className="sb-top">
          <OverviewBrand t={t} />
          <div className="sb-acts">
            <button className="sb-act" type="button" aria-label={d.menu} onClick={() => setShow(false)}>
              <Ic width="17" height="17"><path d="M5.5 4.5h4v15h-4A2.5 2.5 0 0 1 3 17V7a2.5 2.5 0 0 1 2.5-2.5z" fill="currentColor" opacity=".3" stroke="none" /><rect x="3" y="4.5" width="18" height="15" rx="2.5" /><path d="M9.5 4.5v15" /></Ic>
            </button>
          </div>
        </div>
        <div className="osw-wrap" ref={orgWrap}>
          <div className="osw-anchor">
            <button className="osw" type="button" ref={orgBtn} aria-haspopup="listbox" aria-expanded={orgOpen} onClick={() => setOrgOpen(o => !o)}>
              <span className="osw-av" style={{ background: '#0088ff' }}>{org.name[0]}</span>
              <span className="osw-t"><span className="osw-n">{org.name}</span><span className="osw-s">{d.roles[org.role]}</span></span><span className="overview-switch-arrows"><OverviewIcon name="imgVuesaxLinearArrowUp" /><OverviewIcon name="imgVuesaxLinearArrowDown" /></span>
            </button>
            {orgOpen && <ul className="osw-menu" role="listbox" aria-label={d.switch}>
              {ORGS.map(o => <li key={o.id}><button className={'osw-row' + (o.id === orgId ? ' on' : '')} role="option" aria-selected={o.id === orgId}
                onClick={() => { setEventId(null); setOrgId(o.id); setOrgOpen(false); orgBtn.current?.focus(); }}>
                <span className="osw-av" style={{ background: o.color }}>{o.name[0]}</span>
                <span className="osw-t"><span className="osw-n">{o.name}</span><span className="osw-s">{d.roles[o.role]}</span></span><span className="osw-radio" />
              </button></li>)}
            </ul>}
          </div>
        </div>
        <div className="sb-scroll">
          <div className="sb-grp">
            <button className="sb-gx" aria-controls="nav-organization" aria-expanded={openG.includes('organization')} onClick={() => toggleG('organization')}>
              <span>{copy.org}</span><img className="nav-chevron" src={overviewAssets.navimgVuesaxLinearArrowDown} alt="" />
            </button>
            <div id="nav-organization" className={'nav-section-collapse' + (openG.includes('organization') ? ' is-open' : '')} inert={openG.includes('organization') ? undefined : ''} aria-hidden={!openG.includes('organization')}><div className="nav-section-items">{items.map(([id, Icon, label]) => <button key={id} type="button" className={'sb-i' + (nav === id ? ' on' : '')}
              onClick={() => go(id)} aria-current={nav === id ? 'page' : undefined}><OverviewIcon name={Icon} /><b>{label}</b></button>)}</div></div>
          </div>
          {groups.map(([gid, label, list]) => {
            const open = openG.includes(gid);
            return <div className="sb-grp" key={gid}>
              <button type="button" className={'sb-gx' + (open ? ' on' : '')} aria-controls={'nav-' + gid} aria-expanded={open}
                onClick={() => toggleG(gid)}><span>{label}</span><img className="nav-chevron" src={overviewAssets.navimgVuesaxLinearArrowDown} alt="" /></button>
              <div id={'nav-' + gid} className={'nav-section-collapse' + (open ? ' is-open' : '')} inert={open ? undefined : ''} aria-hidden={!open}><div className="nav-section-items">{list.map(([id, Icon, label2]) =>
                <button key={id} type="button" className={'sb-i' + (nav === id ? ' on' : '')}
                  onClick={() => go(id)} aria-current={nav === id ? 'page' : undefined}>
                  <OverviewIcon name={Icon} /><b>{label2}</b></button>)}</div></div>
            </div>;
          })}
          <div className="sb-g">{copy.recent}</div>
          {isActive || work.event ? <div className="active-sidebar-events">
            {work.event?.status==='draft' && <button type="button" className="recent-event" onClick={startEvent}>
              <img className="re-thumbnail" src={work.event.cover||overviewAssets.imgCalendarDotsDuotone} alt=""/>
              <span>{work.event.name|| (pt?'Evento sem título':'Untitled event')}</span>
              <small>{pt?'Rascunho':'Draft'}</small>
            </button>}
            {(work.created||[]).slice(0,3).map(e=><WorkspaceEvent key={e.id} event={e} pt={pt} onClick={()=>go('events',e.id)}/>)}
            {isActive && [ACTIVE_EVENTS[0], ACTIVE_EVENTS[2], ACTIVE_EVENTS[1]].map(e =>
              <RecentEventItem key={e.id} event={e} thumbnail={eventThumbnails[e.id]} pt={pt} onClick={() => go('events',e.id)}
               statusIcon={<EventState state={e.days < 0 ? 'done' : e.days === 0 ? 'live' : 'soon'} pt={pt} />} />)}
          </div> : <>
            <OverviewFolder />
            <div className="recent-empty">{copy.empty}{!pt && ' Click To'}</div>
            <button className="recent-create" disabled={!EVENT_CREATION_ENABLED} onClick={startEvent}><span className="recent-create-icon"><OverviewIcon name="imgVuesaxLinearAdd1" /></span> {copy.first}</button>
          </>}
          <div className="sb-g workspace-label">{copy.workspace}</div>
          <button type="button" className={'sb-i' + (nav === 'settings' ? ' on' : '')} onClick={() => go('settings')}><OverviewIcon name="imgVuesaxBoldSetting2" /><b>{d.settings}</b></button>
        </div>
        <div className="sb-foot"><div className="sb-me">
          <span className="sb-me-av">EP<img className="sb-status" src={overviewAssets.imgEllipse1} alt="" /></span><span className="osw-t"><span className="sb-me-n">Essandoh Prince</span>
          <span className="sb-me-r">princeessandoh316@gmail.com</span></span>
        </div></div>
      </aside>
      <main className="dmain">
        {!(eventList && eventId) && <header className="dbar">
          {menuButton}
          {isActive && (nav === 'home' || nav === 'events') ? <div className="active-breadcrumb"><strong>{nav === 'events' ? d.events : copy.overview}</strong><span>·</span><time>{new Date().toLocaleDateString(pt ? 'pt-AO' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' })}</time></div> : <h2>{nav === 'settings' ? d.settings : allItems.find(i => i[0] === nav)?.[2]}</h2>}
          <div className="dbar-tools">
            <button className="dsearch" type="button" aria-label={d.search} onClick={() => setDialog(d.search)}>
              <OverviewIcon name="imgVuesaxLinearSearchNormal" /><span>{d.search}</span><kbd>⌘K</kbd>
            </button>
            <button className="overview-help" aria-label={pt ? 'Ajuda' : 'Help'} onClick={() => setDialog(pt ? 'Ajuda' : 'Help')}>?</button>
            <button className="overview-help dbell" type="button" aria-label={d.alerts} onClick={() => setDialog(d.alerts)}><OverviewIcon name="imgVuesaxLinearNotificationBing" /></button>
            {nav !== 'team' && <button className="overview-create" disabled={!EVENT_CREATION_ENABLED} onClick={startEvent}><OverviewIcon name="imgVuesaxLinearAdd" />{copy.actions[0]}</button>}
          </div>
        </header>}
        {eventList ? <EventsPage menuButton={menuButton} setupPayment={()=>setSetupStep(3)} key={orgId + "-" + (guideView?.version || 0)} initialView={guideView?.item.view} onGuideScreen={onGuideScreen} pt={pt} active={isActive} work={work} update={updateWork}
          selected={eventId} open={id=>go('events',id)} resume={startEvent} organization={org.name}/> :
        isActive && ['home', 'orders'].includes(nav) ? <ActiveDashboard pt={pt} mode={nav} onNavigate={go} Modal={Modal} /> :
        nav === 'team' ? null :
        nav === 'home' || nav === 'events' ? <section className="setup-content">
          <div className="setup-intro"><h1>{copy.welcome}</h1><p>{copy.intro}</p></div>
          <div className="setup-caption"><span>{copy.explore} <strong>Uzeka ON</strong></span><span>{active + 1} / 4</span></div>
          <div className="setup-card">
            <div className="setup-steps">
              {copy.steps.map((label, i) => <div key={label} className={'setup-step' + (active === i ? ' active' : '')}>
                <button className="setup-step-toggle" aria-expanded={active === i} onClick={() => setActive(i)}>
                  <span className="step-indicator"><img src={overviewAssets[active === i || completed[i] ? 'imgVuesaxBoldTickCircle' : 'imgProperty1Default']} alt="" /></span><span>{label}</span>
                </button>
                {active === i && <div className="step-detail"><p>{copy.desc[i]}</p>
                  <button className="overview-create" disabled={i === 0 && !EVENT_CREATION_ENABLED} onClick={() => openAction(i)}><Plus />{copy.actions[i]}</button>
                </div>}
              </div>)}
            </div>
            <div className="setup-photo"><img src={setupPocket} alt={pt ? 'Telemóvel com Uzeka num bolso rosa' : 'Uzeka on a phone in a pink pocket'} /></div>
          </div>
        </section> : <section className="setup-content secondary-view">
          <div className="setup-intro"><h1>{nav === 'settings' ? d.settings : allItems.find(i => i[0] === nav)?.[2]}</h1>
          <p>{nav === 'events' ? (work.event ? work.event.name : copy.empty) : nav === 'team' ? copy.desc[2] : org.name}</p></div>
          {nav === 'events' && <button className="overview-create" disabled={!EVENT_CREATION_ENABLED} onClick={startEvent}><OverviewIcon name="imgVuesaxLinearAdd" />{copy.actions[0]}</button>}
          {nav === 'team' && <button className="overview-create" onClick={() => setSetupStep(2)}><Plus />{copy.actions[2]}</button>}
        </section>}
      </main>
      {welcomeOpen && <OverviewWelcome pt={pt} onClose={() => setWelcomeOpen(false)}
        onStart={() => { setWelcomeOpen(false); startEvent(); }} />}
      {wiz && <CreateEvent guide={wiz === true ? null : wiz} lang={lang} organization={org.name} organizationId={orgId} onClose={() => {setWiz(false); if (wiz !== true) onGuideScreen?.("active");}}
        onSaveDraft={wiz !== true ? undefined : event => updateWork({ event, tickets: event.tickets || [], published: false })}
        onCreated={wiz !== true ? undefined : event => {
          const created=[{...event,id:Date.now()},...(work.created||[])];
          updateWork({event,created,tickets:event.tickets,published:false});
        }}
        onComplete={event => {
          if (wiz !== true) {
            setWiz(false);
            if (wiz.step === 6) { go('events', 'festival'); return; }
            const createdEvent = {...event, id: Date.now()};
            updateWork({created: [createdEvent, ...(work.created || [])]});
            go('events', createdEvent.id);
            return;
          }
          updateWork({event,created:work.created?.map((item,i)=>i===0?{...item,...event}:item)});
          setWiz(false);setActive(1);
        }} />}
      {setupStep !== null && <OverviewSetupForm key={setupStep} step={setupStep} pt={pt} event={work.event}
        tickets={work.tickets} payment={work.payment} onClose={() => setSetupStep(null)} onSave={saveSetup}
        onCreate={() => { setSetupStep(null); startEvent(); }} />}
      {dialog && <Modal title={dialog} body={dialog === copy.actions[1] ? copy.desc[1] : dialog === copy.actions[2] ? copy.desc[2] : dialog === copy.actions[3] ? copy.desc[3] : undefined}
        cta={t.close} onClose={() => setDialog('')} />}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   5 · FLOW — step ↔ panel mapping
   ═══════════════════════════════════════════════════════════ */

/* Returning organiser: identifier -> code -> straight into the workspace.
   No step bar — signing in isn't onboarding. */
function Login({ t, onNext, onSignup }) {
  const [mode, setMode] = useState('phone');
  const [val, setVal] = useState('');
  const [cc, setCc] = useState(DEFAULT_CC);
  const [err, setErr] = useState(false);
  const [stage, setStage] = useState('idle');
  const inp = useRef(null);
  const timer = useRef(null);

  const p = mode === 'phone' ? parsePhone(val, cc) : null;
  const value = mode === 'phone' ? e164(p.cc, p.nat) : val.trim();
  const ok = mode === 'phone' ? phoneOk(p.cc, p.nat) : isEmail(val);

  useEffect(() => () => clearTimeout(timer.current), []);
  const edit = v => { setVal(v); setErr(false); setStage('idle'); clearTimeout(timer.current); };

  const submit = e => {
    e.preventDefault();
    if (stage === 'checking') return;
    if (!ok) { setErr(true); return; }
    setStage('checking');
    timer.current = setTimeout(() => onNext(value), 700);
  };

  return (
    <form className="form" onSubmit={submit} noValidate>
      <Mark t={t} brand />
      <h1 className="h1">{t.loginTitle}</h1>
      <p className="sub">{t.loginSub}</p>

      <div className="group" style={{ marginTop: 24 }}>
        <label className="lab" htmlFor="loginid">{mode === 'phone' ? t.phoneLabel || t.phone : t.email}</label>
        {mode === 'phone' ? (
          <PhoneField t={t} id="loginid" cc={cc} setCc={c => { setCc(c); edit(val); }}
            val={val} setVal={edit} bad={err} inputRef={inp} />
        ) : (
          <div className={'fld' + (err ? ' bad' : '')}>
            <Mail />
            <input id="loginid" value={val} autoFocus ref={inp} inputMode="email" enterKeyHint="go"
              autoComplete="email" placeholder={t.emailPh} aria-invalid={err} aria-label={t.email}
              onChange={e => edit(e.target.value)} />
          </div>
        )}
        <div className="help">{mode === 'phone' ? t.phoneHelp : t.emailHelp}</div>
        {err && <div className="err" role="alert">{mode === 'phone' ? t.invalidP : t.invalid}</div>}
      </div>

      <button className="btn" type="submit" disabled={!val || stage === 'checking'}>
        {stage === 'checking' ? <><i className="spin" />{t.checking}</> : t.cont}
      </button>

      <div className="or">{t.or}</div>

      <button className="btn-2" type="button" style={{ marginTop: 0 }}
        onClick={() => { setMode(mode === 'phone' ? 'email' : 'phone'); edit(''); }}>
        {mode === 'phone' ? <Mail /> : <Phone />}
        {mode === 'phone' ? t.withEmail : t.withPhone}
      </button>

      <p className="tail">{t.noAcct} <a href="#signup" onClick={e => { e.preventDefault(); onSignup(); }}>{t.signupLink}</a></p>
    </form>
  );
}

const LOGIN_STEPS = [
  { id: 'login',     label: 'Login',      panel: 'proof' },
  { id: 'loginCode', label: 'Login code', panel: 'verifyPhoto' }
];

const STEPS = [
  { id: 'signin',  label: 'Sign in',        panel: 'proof' },
  { id: 'confirm', label: 'Confirm code',   panel: 'verifyPhoto' },
  { id: 'create',  label: 'Create account', panel: 'workspacePlaceholder' },
  { id: 'role',    label: 'How you work',   panel: 'reviews' },
  { id: 'org',     label: 'Organisation',   panel: 'account' }
];

function Flow({ lang, screen, setScreen, onEnter }) {
  const t = T[lang];
  const [acct, setAcct] = useState({ name: '', contact: '', email: '', phone: '', role: '', org: '', slug: '', isNew: false });
  const [done, setDone] = useState(false);
  const set = patch => setAcct(a => ({ ...a, ...patch }));
  useEffect(() => { setDone(false); }, [screen]);

  /* account ready — hold the confirmation long enough to read, then open the
     new organiser's workspace (the empty dashboard, not the active one) */
  useEffect(() => {
    if (!done) return;
    const id = setTimeout(() => onEnter && onEnter('dash'), 1100);
    return () => clearTimeout(id);
  }, [done]);

  const step = STEPS.concat(LOGIN_STEPS).find(s => s.id === screen) || STEPS[0];
  /* login reuses the sign-in ramp and loginCode the confirm ramp, so the
     type and spacing stay identical to the frames */
  const skin = screen === 'login' ? 'signin' : screen === 'loginCode' ? 'confirm' : screen;

  return (
    <div className="split" data-screen={skin}>
      <div className="side">
        {screen === 'signin' && <SignIn t={t} onLogin={() => setScreen('login')}
          onNext={(v, isNew) => { set({ contact: v, isNew: !!isNew }); setScreen('confirm'); }} />}
        {screen === 'login' && <Login t={t} onSignup={() => setScreen('signin')}
          onNext={v => { set({ contact: v }); setScreen('loginCode'); }} />}
        {screen === 'loginCode' && <Confirm t={t} login contact={acct.contact}
          onNext={() => onEnter && onEnter('active')} onBack={() => setScreen('login')} />}
        {screen === 'confirm' && <Confirm t={t} contact={acct.contact} isNew={acct.isNew}
          onNext={() => setScreen('create')} onBack={() => setScreen('signin')} />}
        {screen === 'create' && <CreateAccount t={t} acct={acct} set={set}
          onNext={() => setScreen('role')} onBack={() => setScreen('confirm')} />}
        {screen === 'role' && <Role t={t} acct={acct} set={set}
          onNext={() => setScreen('org')} onBack={() => setScreen('create')} />}
        {screen === 'org' && <Org t={t} acct={acct} set={set} done={done}
          onDone={() => setDone(true)} onBack={() => setScreen('role')} />}
        {screen === 'confirm' || screen === 'create' || screen === 'role' || screen === 'org' || screen === 'loginCode' ? <div className="foot verify-foot">Powered by <span><img src={screen === 'org' ? orgFooterMark : verifyFooterMark} alt="" width="16" height="16" /> <u>Uzeka</u></span></div> :
          screen === 'signin' || screen === 'login' ? <div className="foot signin-foot">Powered by <img src={footerMark} alt="" width="16" height="16" /> <span>Uzeka</span></div> :
          <div className="foot">{t.foot}</div>}
      </div>
      <Panel kind={step.panel} t={t} acct={acct} lang={lang} />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   6 · NOTES
   ═══════════════════════════════════════════════════════════ */

/* straight off the Colour board, names and all */
const PAL = [
  ['#1791E5', 'Primary', 'Buttons, progress'], ['#DB225C', 'Secondary', 'Ribbon, accents'],
  ['#D2AA19', 'Warning', 'Standalone point'], ['#17A55C', 'Success', 'Met, confirmed'],
  ['#E03131', 'Danger', 'Errors, required'], ['#7C4DDB', 'Advance', 'Ribbon mid'],
  ['#5DE08C', 'Scanner', 'Door check-ins'], ['#F4F4F4', 'White/Background', 'Panel'],
  ['#FAFAFA', 'White/Card', 'Cards, headers'], ['#FFFFFF', 'White/Primary', 'Form side']
];

function Notes() {
  return (
    <div className="doc">
      <section className="organizer-project-notes">
        <h2>Event organizer project notes</h2>
        <h3>Event setup complete</h3>
        <p>Confirm that event setup is complete. Offer a starter budget in Orçamento for ~N estimated guests, a task checklist based on the event date, and a teammate invitation. ~N is the estimated guest count.</p>
        <h3>Organizer control</h3>
        <p>Organizers control event planning, budgets, projects, suppliers, charges, and team assignments. Changes in this workspace must propagate across all Uzeka platforms. Platform synchronization is a product requirement awaiting backend integration.</p>
        <h3>Budgets, finance, and sourcing</h3>
        <p>Add services and planned payments directly while budgeting. Track expenses in Finance. Share client-event budgets with suppliers. Purchase services, wristbands, and merchandise from marketplace listings with a simple checkout.</p>
        <p>Reuse previous events, templates, and modules. Import Excel and other sources. Recommend a starter budget and audience-appropriate supplies when the organizer needs guidance.</p>
        <h3>Tickets and teams</h3>
        <p>Show the tickets each customer holds and support ticket offers. Manage invitations, team membership, task ownership, and assignments.</p>
        <h3>Term to clarify</h3>
        <p>The original “chargers” is represented as Charges in navigation. Confirm whether this means fees, invoices, or payment collection before implementing the finance workflow.</p>
      </section>
      <h2>A different panel at every step</h2>
      <p className="lede">
        Restyled to the folk / Sana reference — white form side, warm cream panel, pill buttons, plenty
        of air — and the panel now carries a different job at each of the five steps rather than one
        static graphic.
      </p>

      <div className="map">
        {[['01', 'Sign in', 'Social proof', 'Rating, tickets scanned, cities — the reason to start at all.'],
          ['02', 'Confirm code', 'Features', 'Dead time while they fetch a code, so it sells the product.'],
          ['03', 'Create account', 'Dashboard', 'Shows what they are about to get access to.'],
          ['04', 'How you work', 'Reviews', 'Other organisers, right where they pick their own role.'],
          ['05', 'Organisation', 'Account preview', 'Fills in live from what they typed.']
        ].map(([n, s, p, d]) => (
          <div className="mp" key={n}>
            <div className="mp-n">{n} · {s}</div>
            <div className="mp-t">{p}</div>
            <div className="mp-d">{d}</div>
          </div>
        ))}
      </div>

      <div className="sw-row">
        {PAL.map(([hex, n, use]) => (
          <div className="sw" key={hex}><i style={{ background: hex }} /><b>{n}</b><span>{hex}</span><span>{use}</span></div>
        ))}
      </div>

      <div className="nrow">
        <div className="nt"><span className="bg bg-b">Dashboard</span>The sidebar, in both families</div>
        <p className="nb">
          Your three references split into two families, so rather than pick for you the Dashboard tab
          carries <b>one sidebar with two frames</b> — flip them with the toggle top right. <b>Panel</b> is
          Uwata and the Uzeka vendor app: a white card floating on grey, inset on all sides, roomy rows,
          a bordered org chip. <b>Flush</b> is Notion: welded to the window edge, one hairline border,
          tighter, with search carrying more weight. The contents are identical; only the frame and the
          density change, so you're comparing the thing itself and not two different builds.
        </p>
        <p className="nb">
          Surfaces follow Uwata: <b>white main, #FAFAFA sidebar</b>, divided by a hairline rather than
          a shadow. That flip changed a few things that had been tuned the other way round — the row
          hovers now use a 4% ink tint instead of the grey that had become the sidebar itself, the org
          chip and the search field take a white fill so they read as objects sitting on the panel, and
          the welcome block swapped its shadow for an edge, since a white card on a white field has
          nothing to cast against. The drawer keeps a shadow, because on a phone it genuinely does
          float over the page.
        </p>
        <p className="nb">
          Every nav glyph is <b>filled, at rest as well as selected</b> — your zoom settled that; I had
          the outline solidify on selection, but in your sidebar they are all solid and colour plus the
          pill does the work. They are drawn to your <b>Bold sheet</b>, read off it rather than guessed:
          one solid mass per glyph with the detail cut <i>out</i> of it instead of laid on top, chunky
          round-capped knockouts, hairline white gutters where two masses meet, and more of the 24 box
          filled than the Linear set takes. So the calendar's header rule and its three date marks are
          holes in one shape, not a second shape stacked on a first — which is what I had, and it read
          as two objects with a gap. The chip matches the zoom too: grey fill, no border, round avatar.
          The bell, search and collapse stay <b>Linear</b>, since they are chrome rather than
          navigation — say if you would rather they went Bold as well.
        </p>
        <p className="nb">
          <b>Search and alerts moved into the top row as icons</b>, the way Codex does it — a
          full-width search field was spending a whole row on something reached by ⌘K anyway. The bell
          carries an unread dot, and collapse sits alongside them.
        </p>
        <p className="nb">
          The <b>switcher</b> follows your vendor app: the chip carries the organisation and the role,
          and opening it floats a card of every organisation this account holds, each with a radio and
          the current one marked. <b>Create organization</b> sits below a rule as an action rather than
          a fourth option — it isn't something you can be <i>in</i>. That moved the create link out of
          the chip's second line, where it had been standing in for the role.
        </p>
        <p className="nb">
          Escape and an outside click both close it, focus returns to the chip that opened it, and on a
          phone the first Escape closes the menu while leaving the drawer open — one layer at a time.
          The menu hangs off the chip rather than the block around it; anchored to the wrapper it opened
          55px low, below the search field instead of over it.
        </p>
        <p className="nb">
          What's in it comes from all three: the <b>org chip with the switcher</b> and the{' '}
          <b>user block pinned to the bottom</b> are in every one of them, so they're not up for debate.
          The <b>⌘K search</b> is Notion's, and it earns its place the moment an organiser has more than
          a few events. The <b>recent-events list with coloured dots</b> is the Uwata / vendor-app
          pattern, shown here as an empty shelf rather than hidden — a new organisation should see where
          its events will land. It collapses to a 66px icon rail, and under 860px it becomes a drawer
          that Escape or the scrim closes.
        </p>
        <p className="nb">
          <b>My recommendation is Panel.</b> It matches Uwata, which is the reference for this whole
          project, and the floating card reads as a tool rather than a document — Notion's flush edge
          suits a page you write in, which this isn't. But Flush buys about 28px of content width and
          scales better if the nav grows past a dozen items, so if Events, Guests, Tickets, Finance and
          Settings are all coming, it's the safer frame.
        </p>
      </div>

      <div className="nrow">
        <div className="nt"><span className="bg bg-w">Dashboard</span>New event, step 1 of 9</div>
        <p className="nb">
          Built from your screenshot: the 9-chip stepper, the three type cards with the preview block
          previewing the look of each kind of event, the hint band, and “Os dois” selected on open. It
          reuses the same Modal as the error sheet with a <code>wide</code> size — one component, two
          very different jobs. <b>The other eight steps are blank</b>, and so are seven of the nine step
          labels: your screenshot truncates them to <i>Eve…, Qu…, Bil…, Pa…, Orç…, Cai…, Rev…</i>, so
          Event, When, Tickets, Page, Budget, Cash and Review are my reading. Send the real ones and the
          steps themselves and I'll build them out.
        </p>
      </div>

      <div className="nrow">
        <div className="nt"><span className="bg bg-r">Step 1</span>Google is gone; phone leads</div>
        <p className="nb">
          Sign-in opens on the phone field with the country selector, and a single <i>or</i> rule
          underneath alternates to email and back. No third way in, no stacked buttons — one field, one
          Continue, one alternative.
        </p>
      </div>

      <div className="nrow">
        <div className="nt"><span className="bg bg-g">Steps 4–5</span>Your fields, not my guesses</div>
        <p className="nb">
          Step 4 is now your question and your three roles — <b>Individual</b>, <b>Agency</b>,{' '}
          <b>Event producer</b> — with your descriptions, translated properly rather than left as the
          machine English in the screenshot. The role is stored as an id, not as its label, so the
          choice survives a switch between EN and PT; it didn't before. Icons follow your tiles:
          person, briefcase, ticket.
        </p>
        <p className="nb">
          Step 5 names itself after that choice, as yours does — pick Agency and it reads{' '}
          <b>Your agency / Name of agency</b>. Two fields, the pair from your screenshot: name, and the
          address with <code>.on.uzeka.app</code> sitting outside the field. <b>City is gone</b>, since
          your build doesn't ask for it. The address derives from the name as you type —{' '}
          <code>Produções Luanda</code> → <code>producoes-luanda</code>, accents folded rather than
          dropped — and stops following the moment you edit it by hand. It checks on a short debounce
          and the button stays disabled until it comes back free. <b>Two things I inferred</b>, because
          the screenshot only shows the Agency variant: the Individual and Event producer headings
          (<b>Your page</b>, <b>Your production company</b>), and the reserved-address list. Both are
          one line each to change.
        </p>
      </div>

      <div className="nrow">
        <div className="nt"><span className="bg bg-r">Step 3</span>No password, both contacts</div>
        <p className="nb">
          Your screenshots ask for no password, and they are right not to: the code in step 2 is what
          proves it is them, so one here would be a second credential doing no work and one more thing
          to lose. The strength meter, the three rules and the reveal toggle went with it.
        </p>
        <p className="nb">
          But the code only proves <b>one</b> contact, so step 3 is where the other is asked for —
          Uzeka needs the address for receipts and settlement, and the number for the door. The proved
          one shows <b>settled and read-only with a confirmed tick</b> rather than as an empty field to
          retype, and the field below asks for whichever they did not use. The phone side is the same
          component as sign-in, so <code>0923000111</code> and a pasted <code>+351…</code> behave
          identically in both places. It validates <b>on leaving the field</b>, not on submit: a bad
          address disables the button, and with submit-only validation that would have been a dead
          button and nothing said.
        </p>
      </div>

      <div className="nrow">
        <div className="nt"><span className="bg bg-w">Step 2</span>One modal component, not one error screen</div>
        <p className="nb">
          The Revolut sheet, inverted to light: red mark, title, one line of help, one button.
          <b> Centred on desktop, bottom on mobile</b> — and floating there, inset 12px on all four
          sides rather than welded to the bottom edge. Title, body, button label and the mark are all
          props, so a success or a confirm reuses the same sheet; nothing about it is specific to a
          wrong code. Escape and a backdrop click both dismiss, a click on the sheet itself doesn't,
          focus lands on the button and returns to the code boxes after, the page behind is scroll-locked,
          and dismissing clears the six boxes so retyping starts clean. Under reduced motion it paints
          in place rather than sliding.
        </p>
        <p className="nb">
          Measured against your reference rather than guessed: padding up to <code>38 / 30 / 26</code>,
          radius 26, and the mark down from 30px to <b>24px</b> — at 30 it was shouting over the sentence
          it belongs to, when it should sit just above the title's size. The one phrase that carries the
          message goes <b>bold in #000</b> inside the grey line, so the eye lands on{' '}
          <i>check the code</i> or <i>Uzeka account</i> without reading the whole sentence first. Body
          copy is written as alternating plain and bold pieces, so that emphasis is part of the copy and
          survives translation rather than being hardcoded markup.
        </p>
        <p className="nb">
          The button is near-black, not Primary blue. <b>Got it</b> dismisses, it doesn't advance —
          giving it the same blue as Continue would read as a second way forward. Black is also what
          the dark sheet's white button inverts to. <b>In the prototype</b> any six digits pass except{' '}
          <code>000000</code>, which raises the error; that keeps the flow walkable while leaving the
          state reachable on purpose.
        </p>
      </div>

      <div className="nrow">
        <div className="nt"><span className="bg bg-b">Step 1</span>The number field takes it however they type it</div>
        <p className="nb">
          An organiser in Luanda types <code>923 000 111</code>, one in Kumasi types{' '}
          <code>0559488201</code>, and anyone pasting from a contact card brings{' '}
          <code>+244 923 000 111</code> or <code>00244923000111</code>. <b>All four are accepted.</b>{' '}
          The leading 0 is the trunk prefix people use at home and is dropped; a pasted <code>+code</code>{' '}
          or <code>00code</code> is lifted out of the field and into the country selector beside it, so
          the code never ends up counted twice. What gets stored is always E.164.
        </p>
        <p className="nb">
          The selector carries the whole dial list with flags, defaulting to Angola, and validation is
          per country — Angola wants 9 digits starting 9, Ghana 9 starting 2–5, with a permissive 6–14
          fallback everywhere else. That's what makes the old rule's failure visible: it only ever
          accepted <code>+244 9…</code>, so a Ghanaian number could not be entered at all.
        </p>
      </div>

      <div className="nrow">
        <div className="nt"><span className="bg bg-b">Step 1</span>Contacts that aren't on Uzeka yet</div>
        <p className="nb">
          ON signs in with the Uzeka app account, so Continue now runs a lookup before it sends a
          code — otherwise a mistyped address gets a code that goes nowhere and the organiser waits
          on it. If the contact isn't found, the step forks instead of failing: <b>Edit</b> puts the
          cursor back in the field with the text selected, <b>Create account</b> hands off to Uzeka
          sign-up. Common near-misses get a one-tap repair line above the buttons — <code>.con</code>,{' '}
          <code>gmial</code>, <code>hotmial</code> and the rest — which is worth having, since the
          live build is showing a <code>p•••@gmail.con</code> in this exact spot today.
        </p>
        <p className="nb">
          It's in the modal now, with the two roads as its two buttons. The mark is the
          looked-and-found-nothing glyph in plain ink rather than the red ✕ — red would tell them they
          did something wrong when they probably didn't, and gold is a money state on your board, so
          spending it here would blunt it where it carries meaning. <b>Edit takes the focus</b>, not
          Create account: pressing Enter on a sheet you've only just been shown shouldn't open an
          account. Escape, the backdrop and Edit all do the same thing — back to the field with the
          text selected. <b>In the prototype</b> any
          well-formed contact on a supported country code signs straight in, so the ordinary path
          never meets the fork. The fork sits on a reserved range: a number whose national part
          starts <code>111</code> or <code>000</code> — <code>+244 111 234 567</code>, or{' '}
          <code>0111234567</code>, the same number — and likewise an address beginning{' '}
          <code>111</code> or <code>000</code>. Try <code>ana@gmail.con</code> to see the repair line
          catch it and sign straight in.
        </p>
      </div>

      <div className="nrow">
        <div className="nt"><span className="bg bg-g">Colour</span>Now on the real tokens, read off your Colour board</div>
        <p className="nb">
          Every value above is from the Uzeka file, not sampled or guessed. The seven accents are{' '}
          <code>Primary #1791E5</code>, <code>Secondary #DB225C</code>, <code>Warning #D2AA19</code>,{' '}
          <code>Success #17A55C</code>, <code>Danger #E03131</code>, <code>Advance #7C4DDB</code> and{' '}
          <code>Scanner #5DE08C</code>. Text is pure black at falling opacity exactly as the board
          defines it — 100 / 80 / 70 / 60 / 50 — with borders at 10% and 5%, and surfaces{' '}
          <code>#FFFFFF</code>, <code>#FAFAFA</code>, <code>#F4F4F4</code>. They're declared once in{' '}
          <code>:root</code> under their own names, with the page's older names kept as aliases, so
          there is a single place to change.
        </p>
      </div>

      <div className="nrow">
        <div className="nt"><span className="bg bg-g">Globe</span>Built from your dial-code list</div>
        <p className="nb">
          Step 1 is a rotating globe carrying every entry from the country-code dropdown — Angola
          through to Estados Unidos e Canadá, which I split into two pins since they share +1. Angola
          is the hub, ringed in gold, with a great-circle arc out to every other country. It starts
          with Angola facing you and turns once every ~65 seconds. Every count on this panel now reads
          off that one list, so adding a country can't leave a stale number behind.
        </p>
      </div>

      <div className="nrow">
        <div className="nt"><span className="bg bg-b">Globe</span>The coastlines are real</div>
        <p className="nb">
          Land comes from <b>Natural Earth 50m</b>, which I rasterised offline into a 480×240
          equirectangular bitmask and packed into ~19KB of base64 in the page. At runtime a Fibonacci
          sphere of 7,000 points is tested against it and the ones over land become dots, so the page
          carries no mapping library and nothing is fetched. Antarctica is dropped below −58° — as a
          solid cap it just reads as a smear at this size.
        </p>
      </div>

      <div className="nrow">
        <div className="nt"><span className="bg bg-w">Globe</span>Two things I had to solve</div>
        <p className="nb">
          Five European countries land within a few pixels of each other, so there's a declutter pass:
          pins sort by height and anything overlapping one already placed slides down until it clears —
          measured at <b>zero overlaps</b>. And the flags used to be emoji, which Windows has none of —
          the page was pulling a subsetted colour-emoji webfont to paper over it. <b>They're drawn
          now</b>: 24-grid SVGs clipped to a circle in CSS, so nothing is fetched, they render the same
          on every platform, and they can be sized and ringed like any other element. Emblems are
          simplified to what survives at 18px.
        </p>
      </div>

      <div className="nrow">
        <div className="nt"><span className="bg bg-r">Check</span>Ghana was missing from your dial list</div>
        <p className="nb">
          Your dropdown has 21 entries and <b>Ghana isn't one of them</b> — which is why{' '}
          <code>0559488201</code> bounced. Uzeka is an Angola <i>and</i> Ghana product, so I've added it;
          the globe, the stat band and the phone field all read off the same list, so it's 22 now. Worth
          checking against the live build: if the omission is deliberate, take it out and the counts
          follow on their own. The broader question still stands — I read the dropdown as “countries we
          accept sign-ups from”, but if it's only phone-number validation and organisers can trade in a
          couple of markets, the headline overstates it and should say something narrower.
        </p>
      </div>

      <div className="nrow">
        <div className="nt"><span className="bg bg-g">Icons</span>Matched to your Icons Linear sheet</div>
        <p className="nb">
          Stroke dropped from 1.8 to <b>1.5 on a 24 grid</b>, round caps and joins, artwork kept inside
          about 20 of the 24 so everything carries the same weight. The three feature icons were generic
          card / scan / bank; they're now drawn in your idiom — a <b>wallet with a corner badge</b>, a{' '}
          <b>ticket</b> with waist notches and a perforation run, and a <b>receipt</b> with the torn
          bottom edge. The badge uses the trick your sheet uses: the host outline stops short so the
          circle sits in clear air rather than crossing it.
        </p>
      </div>

      <div className="nrow">
        <div className="nt"><span className="bg bg-w">Icons</span>The rest are stand-ins</div>
        <p className="nb">
          Mail, phone, user, lock, eye and the three role glyphs now match the construction but are mine,
          not yours — your sheet is money-specific and doesn't cover them. If Icons Linear has a people
          or security set, send it and I'll swap them so nothing on the flow is drawn by me.
        </p>
      </div>

      <div className="nrow">
        <div className="nt"><span className="bg bg-b">Colour</span>What moved, and the two trade-offs</div>
        <p className="nb">
          The primary button was folk's near-black; it's now <b>Primary blue</b>, which is what your
          Components board actually uses. The panel was folk's warm cream <code>#F5F1EE</code>; it's now{' '}
          <b>White/Background #F4F4F4</b>, your token — cooler and more neutral. Both are one line if
          you'd rather keep the folk warmth. The dark section dropped its navy for a neutral near-black,
          since your system's only dark is black.
        </p>
      </div>

      <div className="nrow">
        <div className="nt"><span className="bg bg-g">Nice fit</span>The burst already followed your rule</div>
        <p className="nb">
          Your board says <i>blue belongs to an event, gold to a standalone point</i>. The ray burst was
          already blue-and-amber from the Stripe reference, so it now runs on <b>Primary and Warning</b>{' '}
          and says the right thing by accident. The ribbon moved to Secondary → Advance → Primary, and
          the gradient numerals under it use the same three.
        </p>
      </div>

      <div className="nrow">
        <div className="nt"><span className="bg bg-g">Motion</span>Two generative backgrounds, both on canvas</div>
        <p className="nb">
          Step 1 gets a <b>ray burst</b> fanning from a point below the fold, blue into amber, each ray
          breathing on its own phase. Step 4 goes dark and gets an <b>iridescent ribbon</b> — 64 stacked
          sine curves sharing one coral-to-violet gradient, drifting out of phase so the sheet appears to
          twist. Both run at 60fps, both are seeded so they look identical across reloads, and both paint
          a single frame and stop under <code>prefers-reduced-motion</code>.
        </p>
      </div>

      <div className="nrow">
        <div className="nt"><span className="bg bg-b">Layout</span>The art sits under the band, not behind it</div>
        <p className="nb">
          First attempt put the burst behind the whole panel and the rays cut straight through the
          headline. Stripe doesn't do that — the stat band sits on clean ground with a hairline rule
          above and below, and the art begins underneath it. Same here, with a short fade where the two
          meet.
        </p>
      </div>

      <div className="nrow">
        <div className="nt"><span className="bg bg-b">Pattern</span>The organiser row is the progress bar</div>
        <p className="nb">
          Step 4 rotates through four quotes on a six-second timer, and the row of organiser names below
          doubles as the indicator — the active one fills a white underline as its time runs down. Click
          any name to jump straight to that quote, which also cancels the auto-advance for that beat.
        </p>
      </div>

      <div className="nrow">
        <div className="nt"><span className="bg bg-g">The idea</span>Step 5's panel is the live one</div>
        <p className="nb">
          The account preview reads from the same state the form writes to, so the card fills in as they
          type — name and initials from step 3, contact from step 1, role from step 4, organisation and
          city as they're entered. Each row shows a grey “not set yet” until it has a value, then flips
          to a green tick. Type in the organisation field and watch the card header change.
        </p>
      </div>

      <div className="nrow">
        <div className="nt"><span className="bg bg-b">Structure</span>Why these five in this order</div>
        <p className="nb">
          The panel answers whatever the person is thinking at that moment. At sign-in they haven't
          committed, so it's proof. At the code screen they're idle waiting for an SMS, which is the one
          genuinely dead moment in the flow and the best place to sell features. By step 3 they're
          invested, so show the workspace. Step 4 asks them to classify themselves, so other organisers
          sit alongside. Step 5 is the last push — show what they've built.
        </p>
      </div>

      <div className="nrow">
        <div className="nt"><span className="bg bg-b">Sign-in</span>Two buttons first, field second</div>
        <p className="nb">
          folk opens with Google and email as two equal buttons and no visible field. I've followed that:
          Google, then “Continue with email” / “Continue with phone”. Picking one reveals the field in
          place. It makes the first screen much lighter than a form sitting there waiting.
        </p>
      </div>

      <div className="nrow">
        <div className="nt"><span className="bg bg-r">Important</span>The reviews are invented</div>
        <p className="nb">
          Dado Pereira and Lúcia Fernandes are made up, and the panel says so on the page. I did not put
          words in the mouths of VERD, Muzemba, Nilson Eventos, Marco Victor or Seres Produções — those
          need their sign-off before their names appear anywhere, let alone attached to a quote. Same for
          the stats on step 1: <code>4.9</code>, <code>56K</code> and <code>18 cities</code> are
          illustrative, not pulled from the dashboard.
        </p>
      </div>

      <div className="nrow">
        <div className="nt"><span className="bg bg-w">Changed</span>This replaces the purple question</div>
        <p className="nb">
          The Uwata violet versus Uzeka navy choice is moot now — this reference is a different direction
          altogether. What survives from Uwata is the component language: the password strength meter with
          its live checklist, and the role cards on step 4. Blue <code>#2D7FF9</code> is kept for the
          progress bar and the ON badge so the flow still reads as Uzeka.
        </p>
      </div>

      <div className="nrow">
        <div className="nt"><span className="bg bg-g">Type</span>Rubik, matching your boards</div>
        <p className="nb">
          Now <b>Rubik</b> throughout, the face your Figma boards are set in, so ON reads as Uzeka
          rather than as the folk reference. Rubik runs a little wider than Inter, so the display
          tracking was eased from −0.035em to −0.02em — at the old value the headlines looked pinched.
        </p>
      </div>

      <div className="nrow">
        <div className="nt"><span className="bg bg-b">Mobile</span>The panel stacks, it doesn't vanish</div>
        <p className="nb">
          Below 1020px the cream panel moves under the form rather than being hidden, so the proof and the
          account preview still do their job on a phone. Worth deciding whether step 2's features are
          worth the scroll there, or whether the panel should collapse to just the headline.
        </p>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   7 · SHELL
   ═══════════════════════════════════════════════════════════ */

/* A gentle entrance: components fade up when a screen opens, and again as
   they scroll into view. One observer, rebuilt whenever the screen changes.
   Anything already carrying a transform is left alone — the centred modal
   and the drifting hero art position themselves that way. */
const REVEAL = [
  '.form > *', '.panel', '.dbar', '.active-dashboard > *', '.od-card',
  '.od-metrics > *', '.ov-row', '.rec-item', '.doc > *', '.dmain > *'
].join(', ');

/* Screens you arrive at. Mid-flow steps are deliberately left out: you are
   already looking at the form, and animating it on every Continue reads as
   lag rather than polish. */
const REVEAL_ON = new Set(['signin', 'login']);

function useGentleReveal(key, enabled) {
  useEffect(() => {
    if (!enabled) return;
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let obs = null;
    let onScroll = null;
    let frame = 0;
    const touched = [];
    const waiting = new Set();

    /* The class comes off the moment it finishes. A filling animation counts
       as a transform for layout even at its 'none' end state, which makes the
       element a containing block and traps position:fixed children inside it
       — that pinned the country sheet to the form column. */
    const rise = el => {
      el.classList.add('uz-rise');
      const done = () => {
        el.classList.remove('uz-rise');
        el.style.removeProperty('--i');
      };
      el.addEventListener('animationend', done, { once: true });
      setTimeout(done, 1200);                     /* in case it never runs */
    };

    const show = el => {
      if (!waiting.delete(el)) return;
      el.style.setProperty('--i', 0);             /* scrolled in: no stagger */
      el.classList.remove('uz-pend');
      rise(el);
      if (obs) obs.unobserve(el);
    };

    const id = setTimeout(() => {
      const nodes = Array.from(document.querySelectorAll(REVEAL)).filter(el =>
        !el.closest('.mdl') && !el.closest('.cc-pop') &&
        getComputedStyle(el).transform === 'none');
      if (!nodes.length) return;

      const fold = window.innerHeight;
      let seen = 0;

      /* Only hide what scrolling can actually bring back. In a pane that clips
         rather than scrolls, a hidden element would never return. */
      const reachable = el => {
        if (document.documentElement.scrollHeight > fold + 4) return true;
        for (let n = el.parentElement; n; n = n.parentElement) {
          const o = getComputedStyle(n).overflowY;
          if (/auto|scroll/.test(o) && n.scrollHeight > n.clientHeight + 4) return true;
        }
        return false;
      };
      obs = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) show(e.target); });
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.04 });

      nodes.forEach(el => {
        touched.push(el);
        el.classList.remove('uz-rise');
        if (el.getBoundingClientRect().top < fold * 0.95 || !reachable(el)) {
          /* on screen already — stagger it as part of the page opening */
          el.style.setProperty('--i', Math.min(seen++, 7));
          void el.offsetWidth;                    /* restart the animation */
          rise(el);
        } else {
          el.classList.add('uz-pend');
          waiting.add(el);
          obs.observe(el);
        }
      });

      /* A jump — End, a fast flick, an anchor — can carry an element clean
         past the viewport without its ratio ever leaving 0, so the observer
         never fires and it would stay blank. Sweep anything already above
         the fold on scroll; the set only ever shrinks. */
      onScroll = () => {
        if (frame || !waiting.size) return;
        frame = requestAnimationFrame(() => {
          frame = 0;
          const h = window.innerHeight;
          const d = document.documentElement;
          /* at the end of the scroll nothing can come any closer, so flush */
          const end = window.scrollY + h >= d.scrollHeight - 2;
          Array.from(waiting).forEach(el => {
            if (end || el.getBoundingClientRect().top < h) show(el);
          });
          if (!waiting.size) window.removeEventListener('scroll', onScroll, true);
        });
      };
      window.addEventListener('scroll', onScroll, { passive: true, capture: true });
    }, 60);

    return () => {
      clearTimeout(id);
      if (frame) cancelAnimationFrame(frame);
      if (obs) obs.disconnect();
      if (onScroll) window.removeEventListener('scroll', onScroll, true);
      touched.forEach(el => {
        el.classList.remove('uz-rise', 'uz-pend');
        el.style.removeProperty('--i');
      });
    };
  }, [key, enabled]);
}

const eventGuideEntries = [
  ...[
    ['start','Start a new event',0],
    ['template','Choose a template',0,'template'],
    ['import','Upload a file · Excel or Word',0,'import'],
    ['general','General event details',1],
    ['schedule','Date, time and frequency',2],
    ['venue','Venue',3],
    ['advanced-venue','Advanced venue options',3,'venue'],
    ['tickets','Set up tickets',4],
    ['advanced-tickets','Advanced ticket setup',4,'ticket'],
    ['media','Media',5],
    ['complete','Event setup complete',6]
  ].map(([key,label,step,popup])=>({id:'create-'+key,label,group:'Create Event',target:'active',create:{step,popup}})),
  ...[
    ['list','Events list'],['overview','Event overview'],['preview','Event preview'],
    ['tickets','Ticket types'],['general','Ticket details'],['edit','Edit ticket'],
    ['attendees','Attendees'],['logs','Activity logs']
  ].map(([view,label])=>({id:view==='list'?'events-list':'event-'+view,label,group:'Event Details',target:'active',view}))
];

function PrototypeGuide({ lang, setLang, tab, screen, navigate, guideScreen }) {
  const dialog = useRef(null);
  const [section, setSection] = useState('Flows');
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState('All');
  const entries = [
    ...STEPS.map(s => ({ ...s, group: 'Onboarding', target: 'flow' })),
    ...LOGIN_STEPS.map(s => ({ ...s, group: 'Login', target: 'flow' })),
    { id: 'dash', label: 'New user dashboard', group: 'Workspace', target: 'dash' },
    { id: 'active', label: 'Active user dashboard', group: 'Workspace', target: 'active' },
    ...eventGuideEntries
  ];
  const openScreen = item => { dialog.current.close(); navigate(item.target, item.id, item); };
  const filtered = entries.filter(e => (group === 'All' || e.group === group) && (e.group + ' ' + e.label).toLowerCase().includes(query.trim().toLowerCase()));
  const switchSection = next => { setSection(next); setGroup('All'); setQuery(''); };
  return <>
    <button className="guide-launch" onClick={() => dialog.current.showModal()} aria-haspopup="dialog">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M9 4v16M13 9h4M13 13h4" /></svg>
      Guide
    </button>
    <dialog ref={dialog} className="prototype-guide" aria-labelledby="guide-title" onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
      <div className="guide-shell">
        <header className="guide-header"><div><strong id="guide-title">Uzeka ON</strong><span>Prototype guide</span></div>
          <div className="guide-header-actions"><div className="guide-language" aria-label="Language">{['en','pt'].map(l => <button key={l} aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</button>)}</div>
          <button className="guide-close" aria-label="Close guide" onClick={() => dialog.current.close()}>×</button></div></header>
        <nav className="guide-tabs" aria-label="Guide categories">{['Flows','Screens','Notes','UI Elements'].map(name =>
          <button key={name} aria-pressed={section === name} onClick={() => switchSection(name)}>{name}</button>)}</nav>
        <div className="guide-layout">
          <aside className="guide-sidebar"><label className="guide-search"><span aria-hidden="true">⌕</span><input placeholder="Search…" aria-label="Search guide" value={query} onChange={e => setQuery(e.target.value)} /></label>
            {(section === 'Flows' || section === 'Screens') && <nav aria-label="Screen groups">{['All',...new Set(entries.map(e=>e.group))].map(g =>
              <button key={g} className={group === g ? 'selected' : ''} onClick={() => {setGroup(g);dialog.current.querySelector('.guide-content').scrollTop=0;}}>{g}<span>{g === 'All' ? entries.length : entries.filter(e => e.group === g).length}</span></button>)}</nav>}
            <p className="guide-hint">Choose a screen to explore the prototype. Press Esc to return to your page.</p>
          </aside>
          <div className="guide-content">
            {(section === 'Flows' || section === 'Screens') && <>
              <h2>{group === 'All' ? (section === 'Flows' ? 'Explore the flows' : 'All screens') : group}</h2>
              <p className="guide-description">{section === 'Flows' ? 'Follow each journey, from signing up to managing your workspace.' : 'Jump directly to a screen or dashboard state.'}</p>
              {filtered.length === 0 && <p className="guide-empty">No screens match your search.</p>}
              <div className={section === 'Flows' ? 'guide-flow-list' : 'guide-screen-grid'}>{filtered.map((item, i) =>
                <button key={item.id} className="guide-screen" onClick={() => openScreen(item)} aria-current={tab === item.target && (tab === 'active' ? guideScreen === item.id : tab !== 'flow' || screen === item.id) ? 'page' : undefined}>
                  <span className="guide-screen-number">{String(i + 1).padStart(2,'0')}</span>
                  <span><small>{item.group}</small><strong>{item.label}</strong></span><span className="guide-screen-arrow">↗</span>
                </button>)}</div>
            </>}
            {section === 'Notes' && <><h2>Design notes</h2><p className="guide-description">Implementation guidance, design decisions, and interaction details.</p>
              {'Design notes implementation guidance'.toLowerCase().includes(query.toLowerCase()) ? <button className="guide-screen" onClick={() => { navigate('notes'); dialog.current.close(); }}><span><small>Documentation</small><strong>Open prototype notes</strong></span><span>↗</span></button> : <p>No matching notes.</p>}</>}
            {section === 'UI Elements' && <><h2>UI elements</h2><p className="guide-description">A quick reference for the components used throughout Uzeka ON.</p>
              <div className="guide-elements">{[
                ['Buttons', <div className="guide-example"><button className="overview-create" onClick={()=>openScreen(eventGuideEntries[0])}>Create event</button></div>],
                ['Status chips', <div className="guide-example"><span className="purchaser-chip chip-green">Confirmed</span><span className="purchaser-chip chip-amber">Issuing</span><span className="purchaser-chip chip-purple">Refunded</span></div>],
                ['Customer initials', <div className="guide-example"><span className="guide-avatar">AC</span><div><strong>Amélia Costa</strong><small>Customer</small></div></div>],
                ['Brand colours', <div className="guide-example">{['#1791E5','#DB225C','#17A55C','#7C4DDB'].map(c => <span key={c} className="guide-swatch" style={{background:c}} title={c} />)}</div>]
              ].filter(([name]) => name.toLowerCase().includes(query.toLowerCase())).map(([name,example]) => <article key={name}><h3>{name}</h3>{example}</article>)}</div>
            </>}
          </div>
        </div>
      </div>
    </dialog>
  </>;
}

function App() {
  const [lang, setLang] = useState('pt');   /* Angola first — EN is the switch */
  const [screen, setScreen] = useState('signin');
  const [tab, setTab] = useState('flow');
  const [guideRequest,setGuideRequest] = useState(null);
  const [guideScreen,setGuideScreen] = useState('active');
  function navigate(target,nextScreen,item) {
    setTab(target);
    if (target==='flow') setScreen(nextScreen);
    setGuideScreen(target==='active' ? item.id : 'active');
    setGuideRequest(prev=>target==='active' ? {item,version:(prev?.version||0)+1} : null);
  }
  useGentleReveal(tab + ':' + screen + ':' + lang,
    tab === 'dash' || tab === 'active' || tab === 'notes' ||
    (tab === 'flow' && REVEAL_ON.has(screen)));

  if (location.hash.startsWith("#event/")) return <EventLink id={location.hash.slice(7)} />;
  return (
    <>
      <PrototypeGuide lang={lang} setLang={setLang} tab={tab} screen={screen}
        navigate={navigate} guideScreen={guideScreen} />
      {tab === 'flow' && <Flow lang={lang} screen={screen} setScreen={setScreen}
        onEnter={where => setTab(where)} />}
      {tab === 'dash' && <Workspace t={T[lang]} lang={lang} />}
      {tab === 'active' && <Workspace key="active" t={T[lang]} lang={lang} variant="active" guideRequest={guideRequest} onGuideScreen={setGuideScreen} />}
      {tab === 'notes' && <Notes />}
    </>
  );
}

export default App;
