import { getMembers } from '@/lib/data';
function top(m:any[],k:string){return [...m].sort((a,b)=>(b[k]||0)-(a[k]||0)).slice(0,10)}
export default async function Page(){const members=await getMembers();return <><h1>Statistiky</h1><div className="grid">{[['punishments','TOP tresty'],['trainings','TOP zaučení'],['interventions','TOP zásahy']].map(([k,t])=><div className="card" key={k}><h2>{t}</h2>{top(members,k).map((m:any,i)=><p key={m.id}>{i+1}. {m.full_name} — {m[k]}</p>)}</div>)}</div></>}
