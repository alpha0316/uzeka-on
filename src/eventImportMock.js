// Fill a prototype import without presenting generated values as extracted data.
export function prepareEventImport(sheets, now = new Date()) {
 const date = new Date(now); date.setDate(date.getDate() + 30);
 const day = date.toISOString().slice(0, 10);
 const related = sheets.some(s => s.rows.length && (
  /event|evento|ticket|bilhet|venue|festival|concert/i.test(s.name + ' ' + s.headers.join(' ')) ||
  s.mapping.some(k => ['venue', 'capacity', 'salesStart', 'salesEnd'].includes(k)) ||
  (s.category !== 'General' && s.mapping.filter(Boolean).length >= 2)
 ));
 const examples = {
  General: [{name:'Luanda Sunset Sessions',venue:'Baía de Luanda',city:'Luanda',date:day,start:'18:00',description:'An evening of live music, food and community by the waterfront.',capacity:300}],
  Tickets: [{name:'General Admission',price:6500,qty:250,salesStart:now.toISOString().slice(0,10),salesEnd:day},{name:'VIP',price:15000,qty:50,salesStart:now.toISOString().slice(0,10),salesEnd:day}],
  Budget: [{item:'Sound and lighting',category:'Production',amount:450000,due:day,reference:'DEMO-001'},{item:'Venue hire',category:'Venue',amount:250000,due:day,reference:'DEMO-002'}],
  Suppliers: [{name:'Sample Production Team',service:'Sound and lighting',email:'production@example.com',taxId:'',phone:''}]
 };
 const result = related ? sheets.map(s=>({...s,headers:[...s.headers],mapping:[...s.mapping],rows:s.rows.map(r=>[...r]),mockColumns:[]})) : [];
 for(const [category, samples] of Object.entries(examples)) {
  const existing=result.filter(s=>s.category===category&&s.rows.length&&s.mapping.some(Boolean));
  if(!existing.length){const headers=Object.keys(samples[0]);result.push({name:category+' · Sample data',category,headers,mapping:headers,rows:samples.map(r=>headers.map(k=>r[k])),mockColumns:headers.map((_,i)=>i)});continue;}
  for(const sheet of existing){
   for(const [key,value] of Object.entries(samples[0])){
    let column=sheet.mapping.indexOf(key);
    if(column<0){column=sheet.headers.length;sheet.headers.push(key);sheet.mapping.push(key);}
    let generated=false;
    sheet.rows.forEach(row=>{if(row[column]==null||String(row[column]).trim()===''){row[column]=value;generated=true;}});
    if(generated)sheet.mockColumns.push(column);
   }
  }
 }
 return {sheets:result,message:related?'Event details found. Missing fields were filled with sample data for you to review.':'No event details found. A sample event has been generated for this prototype.'};
}
