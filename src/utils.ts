import { getCollection } from 'astro:content';
export const labels: Record<string,string> = {essays:'Essays',stories:'Stories',memories:'Memories',research:'Research',translations:'Translations','islamic-studies':'Islamic Studies',travel:'Travel & Experiences',reflections:'Reflections'};
export async function allArticles(){ return (await getCollection('articles', a=>!a.data.draft)).sort((a,b)=>+b.data.date-+a.data.date); }
export const fmt=(d:Date)=>d.toLocaleDateString('en-GB',{year:'numeric',month:'long',day:'numeric'});
