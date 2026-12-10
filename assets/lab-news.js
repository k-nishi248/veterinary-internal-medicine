(() => {
"use strict";
const list=document.getElementById("lab-news-list"); if(!list)return;
const archive=list.dataset.archive==="true";
const remote="https://raw.githubusercontent.com/k-nishi248/veterinary-internal-medicine/main/data/news.json";
const local="data/news.json";
const allowed=/^https:\/\/(?:www\.azabu-u\.ac\.jp\/topics\/\d{4}\/\d{4}_\d+\.html|www\.adiposeeds\.co\.jp\/news\/jp\/\d+\/|midori-ikimono\.com\/\d{4}\/\d{2}\/\d{2}\/[a-z0-9_\-]+\/|camp-fire\.jp\/projects\/\d+\/view)$/;
function source(x){if(x.url.startsWith("https://www.adiposeeds.co.jp/"))return ["AdipoSeeds","AdipoSeeds"];if(x.url.startsWith("https://midori-ikimono.com/"))return ["いきもののわ","Ikimono no Wa"];if(x.url.startsWith("https://camp-fire.jp/"))return ["CAMPFIRE","CAMPFIRE"];return ["麻布大学公式NEWS","Azabu University official news"];}
function element(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e;}
function bilingual(el,ja,en){el.dataset.ja=ja;el.dataset.en=en;el.textContent=document.documentElement.lang==="en"?en:ja;return el;}
function render(items){if(!Array.isArray(items))return;const valid=items.filter(x=>x&&typeof x.title==="string"&&x.title.trim()&&typeof x.date==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(x.date)&&typeof x.url==="string"&&allowed.test(x.url));if(!valid.length)return;
const unique=[...new Map(valid.map(x=>[x.url,x])).values()].sort((a,b)=>b.date.localeCompare(a.date)||b.url.localeCompare(a.url));
const f=document.createDocumentFragment();
for(const x of (archive?unique:unique.slice(0,5))){const row=element("article","entry news-entry");const time=element("time","tag",x.date.replace(/-/g,"."));time.dateTime=x.date;if(x.date_label)time.append(bilingual(element("span","news-date-note"),x.date_label,x.date_label_en||x.date_label));const body=element("div");body.append(element("span","news-category",x.category||"University news"));const strong=element("strong"),link=element("a");link.href=x.url;link.target="_blank";link.rel="noopener noreferrer";bilingual(link,x.title,x.title_en||x.title);strong.append(link);const src=source(x);body.append(strong,bilingual(element("p","news-source"),src[0]+" ↗",src[1]+" ↗"));row.append(time,body);f.append(row);}
list.replaceChildren(f);}
async function load(url){const r=await fetch(url,{cache:"no-cache",signal:AbortSignal.timeout(10000)});if(!r.ok)throw new Error("HTTP "+r.status);return r.json();}
(async()=>{let items=[];try{items=await load(local);render(items);}catch(e){}try{const next=await load(remote);if(Array.isArray(next))render([...items,...next]);}catch(e){}})();
})();