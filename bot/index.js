import 'dotenv/config';
import { Client, GatewayIntentBits, Partials } from 'discord.js';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
const rankOrder = ['Ředitel','Zástupce Ředitele','Velitel Vnitřních Záležitostí','Vrchní Komisař','Komisař','Vrchní Inspektor','Inspektor','Mladší Inspektor'];
const departments = ['Dopravní družstvo','Pořádková jednotka','Operační důstojníci'];
const channelTypes = {
  [process.env.TRESTY_CHANNEL_ID]: 'trest',
  [process.env.ZAUCENI_CHANNEL_ID]: 'zauceni',
  [process.env.ZASAHY_CHANNEL_ID]: 'zasah'
};
const client = new Client({intents:[GatewayIntentBits.Guilds,GatewayIntentBits.GuildMembers,GatewayIntentBits.GuildMessages,GatewayIntentBits.MessageContent],partials:[Partials.Message,Partials.Channel]});

function getRank(member){return rankOrder.find(r=>member.roles.cache.some(role=>role.name===r)) || null}
function getRankSort(rank){const i=rankOrder.indexOf(rank);return i===-1?99:i}
function getDepartments(member){return departments.filter(d=>member.roles.cache.some(role=>role.name===d))}
function extractText(message){
 const embedText = message.embeds?.map(e=>[e.title,e.description,...(e.fields||[]).map(f=>`${f.name}: ${f.value}`)].filter(Boolean).join('\n')).join('\n');
 return [message.content, embedText].filter(Boolean).join('\n').trim();
}
async function upsertMember(member){
 const rank=getRank(member); const active=!!rank; const deps=getDepartments(member);
 await supabase.from('members').upsert({discord_id:member.id,discord_name:member.user.tag,rank,rank_sort:getRankSort(rank),departments:deps,active},{onConflict:'discord_id'});
}
function findMentionedUserId(message){return message.mentions.users.first()?.id || null}
async function saveRecord(message,type){
 const raw=extractText(message); if(!raw) return;
 const userId=findMentionedUserId(message);
 let memberName = message.mentions.users.first()?.tag || 'Neznámý člen';
 await supabase.from('records').insert({type,member_discord_id:userId,member_name:memberName,raw_text:raw,channel_id:message.channel.id,message_id:message.id});
 if(userId){
   const col = type==='trest'?'punishments':type==='zauceni'?'trainings':'interventions';
   const {data}=await supabase.from('members').select(col).eq('discord_id',userId).single();
   await supabase.from('members').update({[col]:(data?.[col]||0)+1}).eq('discord_id',userId);
 }
}
client.once('ready',async()=>{console.log(`MP Orlice reader běží jako ${client.user.tag}`);const guild=await client.guilds.fetch(process.env.GUILD_ID);await guild.members.fetch();guild.members.cache.forEach(upsertMember)});
client.on('guildMemberUpdate',async(_,newMember)=>upsertMember(newMember));
client.on('messageCreate',async(message)=>{const type=channelTypes[message.channel.id];if(!type) return;if(!message.author.bot) return;await saveRecord(message,type)});
client.login(process.env.DISCORD_TOKEN);
