import { getDepartments, getMembers } from '@/lib/data';import MemberTable from '@/components/MemberTable';
const titleMap:any={'dopravni-druzstvo':'Dopravní družstvo','poradkova-jednotka':'Pořádková jednotka','operacni-dustojnici':'Operační důstojníci'};
export default async function Page(){
 const path = __dirname.split('/').at(-2) || '';
 const title = titleMap[path] || 'Útvar';
 const deps=await getDepartments(); const dep=deps.find((d:any)=>d.name===title);
 const members=(await getMembers()).filter((m:any)=>(m.departments||[]).includes(title));
 return <><h1>{title}</h1><div className="grid"><div className="card"><b>Velitel</b><p>{dep?.leader || '-'}</p></div><div className="card"><b>Zástupce</b><p>{dep?.deputy || '-'}</p></div></div><h2>Členové</h2><MemberTable members={members}/></>
}
