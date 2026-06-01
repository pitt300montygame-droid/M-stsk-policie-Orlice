export default function MemberTable({members}:{members:any[]}){
 return <table className="table"><thead><tr><th>Volací znak</th><th>Jméno</th><th>Discord</th><th>Hodnost</th><th>Tresty</th><th>Zaučení</th><th>Zásahy</th></tr></thead><tbody>{members.map(m=><tr key={m.id}><td>{m.call_sign||'-'}</td><td>{m.full_name||'-'}</td><td>{m.discord_name||'-'}</td><td>{m.rank||'-'}</td><td>{m.punishments||0}</td><td>{m.trainings||0}</td><td>{m.interventions||0}</td></tr>)}</tbody></table>
}
