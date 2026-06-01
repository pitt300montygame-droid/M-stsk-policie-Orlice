import { getMembers } from '@/lib/data';import MemberTable from '@/components/MemberTable';import { leadershipRanks } from '@/lib/roles';
export default async function Page(){const members=(await getMembers()).filter((m:any)=>leadershipRanks.includes(m.rank));return <><h1>Vedení</h1><MemberTable members={members}/></>}
