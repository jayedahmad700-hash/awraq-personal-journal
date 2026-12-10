import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
export async function GET(c){ const a=(await getCollection('articles',x=>!x.data.draft));
return rss({title:'AWRAQ | أوراق',description:'A personal archive of words, thoughts and reflections.',site:c.site,
items:a.map(x=>({title:x.data.title,pubDate:x.data.date,description:x.data.excerpt,link:`/articles/${x.id}/`}))}); }
