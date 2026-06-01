import { supabase } from './supabase';

export async function getMembers(){
 const {data,error}=await supabase.from('members').select('*').eq('active',true).order('rank_sort');
 if(error) return [];
 return data || [];
}
export async function getRecords(){
 const {data,error}=await supabase.from('records').select('*').order('created_at',{ascending:false}).limit(100);
 if(error) return [];
 return data || [];
}
export async function getDepartments(){
 const {data,error}=await supabase.from('departments').select('*').order('name');
 if(error) return [];
 return data || [];
}
