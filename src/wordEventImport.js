import mammoth from 'mammoth/mammoth.browser';
export async function readWordEvent(file){
 const {value}=await mammoth.extractRawText({arrayBuffer:await file.arrayBuffer()});
 const patterns={name:/^(?:event(?: name)?|nome(?: do evento)?|titulo)\s*[:–-]\s*(.+)$/im,venue:/^(?:venue|local)\s*[:–-]\s*(.+)$/im,city:/^(?:city|cidade)\s*[:–-]\s*(.+)$/im,date:/\b(\d{4}-\d{2}-\d{2})\b/,start:/\b([012]?\d:[0-5]\d)\b/,capacity:/(?:capacity|capacidade|guests|convidados)\s*[:–-]?\s*(\d+)/i};
 const found=Object.entries(patterns).flatMap(([k,re])=>{const m=value.match(re);return m?[[k,m[1].trim()]]:[]});
 if(!found.some(([k])=>k==='name')){const heading=value.split('\n').find(l=>/festival|concert|conference|evento|festa|workshop/i.test(l)&&l.trim().length<100);if(heading)found.push(['name',heading.trim()]);}
 return {text:value,sheets:found.length?[{name:'Event document',category:'General',headers:found.map(x=>x[0]),mapping:found.map(x=>x[0]),rows:[found.map(x=>x[1])]}]:[]};
}
