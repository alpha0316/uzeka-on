import { readFile, writeFile, readdir } from 'node:fs/promises';
import { build } from 'esbuild';

const read = path => readFile(path, 'utf8');
const result = await build({
  entryPoints: ['src/standaloneRuntime.jsx'], loader: { '.svg': 'dataurl', '.png': 'dataurl' },
  bundle: true, write: false, format: 'iife', globalName: 'UzekaLiquidMetal',
  platform: 'browser', target: 'es2020', minify: true,
  plugins: [{
    name: 'standalone-react',
    setup(plugin) {
      plugin.onResolve({ filter: /^react(?:\/jsx-runtime)?$/ }, args => ({
        path: args.path, namespace: 'standalone-react'
      }));
      plugin.onLoad({ filter: /.*/, namespace: 'standalone-react' }, args => ({
        contents: args.path === 'react' ? 'module.exports = window.React;' :
          'const r = window.React; const jsx = (type, props, key) => r.createElement(type, key === undefined ? props : {...props, key}); module.exports = {jsx, jsxs: jsx, Fragment: r.Fragment};'
      }));
    }
  }]
});

const file = (await readdir('.')).find(name => name.startsWith('Uzeka ON') && name.endsWith('.html'));
if (!file) throw new Error('Standalone HTML file not found');
let html = await read(file);
const assets = {
  workspaceBoard: 'workspace/overview.png',
  welcomeMobile: 'welcome/event-mobile.png', setupPocket: 'setup-pocket.png', wordmark: 'wordmark.svg', footerMark: 'footer-mark.svg', verifyCrowd: 'verify-phone-crowd.png',
  verifyPanelMark: 'verify-panel-mark.svg', verifyFooterMark: 'verify-footer-mark.svg',
  createPhone: 'create-phone.svg', createUser: 'create-user.svg', createTick: 'create-tick.svg',
  createBack: 'create-back.svg', roleIndividual: 'role-individual.svg', roleAgency: 'role-agency.svg',
  roleTicket: 'role-ticket.svg', orgUser: 'org-user.svg', orgFooterMark: 'org-mark.svg',
  orgPatternA: 'org-pattern-a.svg', orgPatternB: 'org-pattern-b.svg', orgPatternC: 'org-pattern-c.svg',
  orgVerify: 'org-verify.svg', orgTag: 'org-tag.svg', orgCalendar: 'org-calendar.svg', orgSettings: 'org-settings.svg'
};
let prefix = 'const {useState,useEffect,useRef,useMemo} = React;\nconst {LiquidMetalBackground,CreateEvent,EventsPage,EventLink} = UzekaLiquidMetal;\nconst {createPortal} = ReactDOM;\n';
for (const [name, asset] of Object.entries(assets)) {
  const mime = asset.endsWith('.png') ? 'image/png' : 'image/svg+xml';
  const data = (await readFile('src/assets/' + asset)).toString('base64');
  prefix += `const ${name} = 'data:${mime};base64,${data}';\n`;
}
const ticketData = (await readFile('src/assets/journey/ticket-duotone.svg')).toString('base64');
prefix += "const journeyTicket = 'data:image/svg+xml;base64," + ticketData + "';\n";
prefix += 'const overviewAssets = {\n';
for (const file of await readdir('src/assets/overview')) {
  if (!file.endsWith('.svg')) continue;
  const data = (await readFile('src/assets/overview/' + file)).toString('base64');
  prefix += `${file.slice(0, -4)}: 'data:image/svg+xml;base64,${data}',\n`;
}
prefix += '};\n';
for (const [name, file] of Object.entries({ ticketTrendArrow: 'trend-arrow', ticketTrendArea: 'area', ticketTrendLine: 'line' })) {
  const data = (await readFile('src/assets/ticket-sales/' + file + '.svg')).toString('base64');
  prefix += `const ${name} = 'data:image/svg+xml;base64,${data}';\n`;
}
for (const [name, file] of Object.entries({ purchaserNote: 'note', purchaserStatus: 'status', purchaserClock: 'clock', purchaserAvatar: 'avatar' })) {
  const data = (await readFile('src/assets/purchasers/' + file + '.svg')).toString('base64');
  prefix += `const ${name} = 'data:image/svg+xml;base64,${data}';\n`;
}
for (const [name, file] of Object.entries({ eventClock: 'clock', eventCheck: 'check', eventPlay: 'play', eventLuanda: 'luanda', eventAtlantic: 'atlantic', eventNamibe: 'namibe' })) {
  const data = (await readFile('src/assets/recent-events/' + file + '.svg')).toString('base64');
  prefix += `const ${name} = 'data:image/svg+xml;base64,${data}';\n`;
}
const noImports = source => source.replace(/^import .*?;\n/gm, '');
const workspaceHero = noImports(await read('src/WorkspaceHero.jsx')).replace('export default WorkspaceHero;', '');
const recentEvent = noImports(await read('src/RecentEventItem.jsx')).replace('export default RecentEventItem;', '');
const folder = noImports(await read('src/OverviewFolder.jsx')).replace('export default function OverviewFolder', 'function OverviewFolder');
const globe = noImports(await read('src/CinematicGlobe.jsx')).replace('export default function CinematicGlobe', 'function CinematicGlobe');
const journey = noImports(await read('src/EventJourney.jsx')).replace('export default function EventJourney', 'function EventJourney');
const org = noImports(await read('src/OrganizationPreview.jsx')).replace('export default function OrganizationPreview', 'function OrganizationPreview');
const table = noImports(await read('src/OverviewRecentOrdersTable.jsx')).replace('export default function OverviewRecentOrdersTable', 'function OverviewRecentOrdersTable');
const ticketCard = noImports(await read('src/TicketSalesCard.jsx')).replace('export default TicketSalesCard;', '');
const dashboard = noImports(await read('src/ActiveDashboard.jsx')).replace('export default ActiveDashboard;', '');
const app = noImports(await read('src/App.jsx')).replace('export default App;', "ReactDOM.createRoot(document.getElementById('root')).render(<App />);");
const css = await read('src/prototype.css');
const runtime = result.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
html = html.replace(/<script id="uzeka-shader-runtime">[\s\S]*?<\/script>\s*/g, '');
html = html.replace(/(<script type="text\/babel">)[\s\S]*?(<\/script>)/, (_, start, end) =>
  `<script id="uzeka-shader-runtime">${runtime}</script>\n${start}\n${prefix}\n${recentEvent}\n${folder}\n${globe}\n${journey}\n${org}\n${table}\n${ticketCard}\n${dashboard}\n${workspaceHero}\n${app}\n${end}`);
html = html.replace(/(<style>)[\s\S]*?(<\/style>)/, (_, start, end) => `${start}\n${css}\n${end}`);
await writeFile(file, html);
console.log('Synchronized ' + file);
