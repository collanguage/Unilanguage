import {readFileSync} from 'node:fs';
import {scriptLocaleEnabled,scriptLocales,scriptLocaleMetadata} from './reader-script-locales.mjs';

const phrases=scriptLocales().ii, metadata=scriptLocaleMetadata().ii;
const byHead=new Map();
const identity=(volume,head)=>JSON.stringify([volume,head]);
for(const filename of ['reader-yi-volume-glosses-batch35.json','reader-yi-volume-glosses-batch36.json']){
const register=JSON.parse(readFileSync(new URL('../data/'+filename,import.meta.url),'utf8'));
if(register.version!==1||register.language!=='ii'||!Array.isArray(register.entries))throw Error('Invalid Liangshan volume register');
for(const cue of register.entries){
 const id=identity(cue.volume,cue.head),entry=metadata[cue.key];
 if(![1,2,3,4].includes(cue.volume)||!cue.head||byHead.has(id)||!cue.en||!cue.zh||
   !cue.scopeEn||!cue.scopeZh||(filename.endsWith('batch36.json')&&cue.groupSense!==true)||!cue.en.includes(cue.scopeEn)||!cue.zh.includes(cue.scopeZh)||
   entry?.status!=='attested'||entry.nativeReview!=='pending'||!entry.source?.startsWith('https://')||
   !phrases[cue.key])throw Error('Invalid Liangshan volume sense: '+id);
 byHead.set(id,cue);
}
}
export function volumeYiEvidence(volume,row,context=process.env.CONTEXT){
 if(!scriptLocaleEnabled('ii',context))return null;
 const cue=byHead.get(identity(volume,row.head));
 if(!cue||cue.en!==row.en||cue.zh!==row.zh)return null;
 const entry=metadata[cue.key];
 return {...entry,text:phrases[cue.key],key:cue.key,scopeEn:cue.scopeEn,scopeZh:cue.scopeZh,volume:cue.volume,head:cue.head,groupSense:cue.groupSense===true};
}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function renderVolumeYiEvidence(evidence){
 if(!evidence)return '';
 return '<p hidden data-reader-historical-ii data-reader-volume-yi="'+esc(evidence.volume)+'" class="small">'+
 '<span lang="zh-Hans">'+(evidence.groupSense?'四川彝文词群内普通义项（非整词翻译，有来源，待母语者审校）':'四川彝文普通词义（有来源，待母语者审校）')+'</span> · <span lang="ii">'+esc(evidence.text)+'</span> · '+
 '<span lang="zh-Hans">对应义项：'+esc(evidence.scopeZh)+'</span> / <span lang="en">'+esc(evidence.scopeEn)+'</span> · '+
 '<a href="'+esc(evidence.source)+'" lang="zh-Hans">词形来源</a> · <span lang="en">'+esc(evidence.key)+(evidence.sourceDetail?' — '+esc(evidence.sourceDetail):'')+'</span></p>';
}
export function renderVolumeYiGloss(volume,row,context=process.env.CONTEXT){
 return renderVolumeYiEvidence(volumeYiEvidence(volume,row,context));
}
