import { getMembers, getRecords } from '@/lib/data';
export default async function Page(){
 const members=await getMembers(); const records=await getRecords();
 const sum=(t:string)=>records.filter((r:any)=>r.type===t).length;
 const top=[...members].sort((a:any,b:any)=>(b.punishments+b.trainings+b.interventions)-(a.punishments+a.trainings+a.interventions))[0];
 return <><h1>Dashboard</h1><div className="grid"><div className="card"><h2>{members.length}</h2><p>Aktivních členů</p></div><div className="card"><h2>{sum('trest')}</h2><p>Trestů</p></div><div className="card"><h2>{sum('zauceni')}</h2><p>Zaučení</p></div><div className="card"><h2>{sum('zasah')}</h2><p>Zásahů</p></div></div><div className="card"><h2>Nejaktivnější člen</h2><p>{top?.full_name || 'Zatím nikdo'}</p></div></>
}
