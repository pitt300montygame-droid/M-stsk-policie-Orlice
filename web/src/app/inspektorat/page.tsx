import { getMembers } from '@/lib/data';import MemberTable from '@/components/MemberTable';import { inspectorRanks } from '@/lib/roles';
export default async function Page(){const members=(await getMembers()).filter((m:any)=>inspectorRanks.includes(m.rank));return <><h1>Inspektorát</h1><MemberTable members={members}/></>}
