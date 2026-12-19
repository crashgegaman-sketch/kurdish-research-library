/* Odoo copy: there is no Claude database here. Additions, edits and removals are sent to a
   Google Apps Script that saves each one as a file in a Google Drive folder for review.
   The sender sees their own changes in this browser until they are added to the main library. */
const KRL_DATA=document.currentScript.dataset.data||document.currentScript.src.replace(/lib-odoo\.js.*$/,'studies.json');
const KRL_HOOK='https://script.google.com/macros/s/AKfycbwrVUcNMIgEGuCez5kEW-186WC8ph9Q3jFhLRPwIKk_xTpMQ_zf_tvmJWSw6sqwccWG/exec';
(()=>{
 const KEY='krl-odoo-sent';
 const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return{}}};
 const keep=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch{}};
 const send=p=>fetch(KRL_HOOK,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({...p,page:location.href,sentAt:new Date().toISOString()})});
 let mine=load(),subs=[];
 const snap=()=>{const docs=Object.entries(mine).map(([id,d])=>({id,data:()=>d}));for(const f of subs)f({docs,metadata:{fromCache:false}})};
 const doc=path=>{const id=path.split('/').pop();return{
  async set(d){const was=mine[id];const action=d.gone?'remove':was||!/^r[a-z0-9]{8,}$/.test(id)?'edit':'add';
   await send({action,id,data:d});const local={...d};delete local.pdf;mine[id]=local;keep(mine);snap()},
  async delete(){await send({action:'remove',id});mine[id]={gone:true,updatedAt:Date.now()};keep(mine);snap()}}};
 const db={collection:()=>({onSnapshot(f){subs.push(f);setTimeout(snap,0);return()=>{subs=subs.filter(x=>x!==f)}}}),doc};
 const toB64=f=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=no;r.readAsDataURL(f)});
 const assets={async upload(file){const name=Date.now().toString(36)+'-'+file.name;await send({action:'pdf',name,base64:await toB64(file)});return{id:name}},async delete(){}};
 const user={async can(){return true}};
 window.claude={use:n=>Promise.resolve({db,assets,user}[n]||null)};
})();

{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const mem={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{}}};
/* every text: English, Arabic, Kurdish (Sorani) */
const T={h:['Kurdish research library','مكتبة الأبحاث الكردية','کتێبخانەی توێژینەوەی کوردی'],
p:['Research on Kurdish design, architecture, craft, music, language and society. Search it, read it at the source, and add what is missing.','أبحاث عن التصميم والعمارة والحِرف والموسيقى واللغة والمجتمع الكردي. ابحث فيها، واقرأ من المصدر، وأضف ما ينقصها.','توێژینەوە لەسەر دیزاین، تەلارسازی، پیشەی دەستی، موزیک، زمان و کۆمەڵگەی کوردی. تێیدا بگەڕێ، لە سەرچاوەوە بیخوێنەرەوە، و ئەوەی کەمە زیادی بکە.'],
add:['Add research','أضف بحثًا','توێژینەوە زیاد بکە'],edit:['Edit','تعديل','دەستکاری'],del:['Remove','حذف','سڕینەوە'],sure:['Remove for everyone?','حذف للجميع؟','بۆ هەمووان بسڕدرێتەوە؟'],
q:['Search by title, author or keyword','ابحث بالعنوان أو المؤلف أو الكلمة المفتاحية','گەڕان بە ناونیشان، ناوی نووسەر یان وشەی سەرەکی'],topic:['Subject','الموضوع','بابەت'],type:['Type','النوع','جۆر'],sort:['Order','الترتيب','ڕیزبەندی'],all:['All subjects','كل المواضيع','هەموو بابەتەکان'],
one:['1 study','دراسة واحدة','1 توێژینەوە'],n:['{n} studies','عدد الدراسات: {n}','{n} توێژینەوە'],
load:['Opening the library…','جارٍ فتح المكتبة…','کتێبخانەکە دەکرێتەوە…'],off:['The library cannot be reached. Check your connection and that you are signed in to Claude.','تعذّر الوصول إلى المكتبة. تحقّق من اتصالك ومن تسجيل دخولك إلى Claude.','ناتوانرێت دەست بگات بە کتێبخانەکە. دڵنیا بە لە پەیوەندیی ئینتەرنێت و چوونەژوورەوەت لە Claude.'],
empty:['No research yet. Add the first study.','لا توجد أبحاث بعد. أضف أول دراسة.','هێشتا هیچ توێژینەوەیەک نییە. یەکەم توێژینەوە زیاد بکە.'],none:['No study matches. Try another word or choose all subjects.','لا توجد دراسة مطابقة. جرّب كلمة أخرى أو اختر كل المواضيع.','هیچ توێژینەوەیەکی گونجاو نەدۆزرایەوە. وشەیەکی تر تاقی بکەرەوە یان هەموو بابەتەکان هەڵبژێرە.'],
foot:['Upload a PDF only if you wrote the work or its licence allows sharing. For anything else, link to the publisher.','لا ترفع ملف PDF إلا إذا كنت مؤلف العمل أو كان ترخيصه يسمح بالمشاركة. وفي غير ذلك، أدرج رابط الناشر.','تەنها کاتێک فایلێکی PDF بار بکە کە خۆت نووسیوتە یان مۆڵەتەکەی ڕێگە بە هاوبەشکردنی بدات. لە حاڵەتەکانی تردا، بەستەری بڵاوکەرەوە دابنێ.'],
title:['Title','العنوان','ناونیشان'],authors:['Authors, separated by semicolons','المؤلفون، مع الفصل بين الأسماء بفواصل منقوطة','نووسەران، ناوەکانیان بە خاڵبۆر لێک جیا بکەرەوە'],year:['Year','السنة','ساڵ'],venue:['Journal, publisher or university','المجلة أو الناشر أو الجامعة','گۆڤار، بڵاوکەرەوە یان زانکۆ'],
summary:['Summary in your own words','ملخّص بصياغتك الخاصة','پوختە بە دەربڕینی خۆت'],sar:['Summary in Arabic (optional)','الملخّص بالعربية (اختياري)','پوختە بە عەرەبی (ئارەزوومەندانە)'],sku:['Summary in Kurdish (optional)','الملخّص بالكردية (اختياري)','پوختە بە کوردی (ئارەزوومەندانە)'],keys:['Keywords, separated by commas','كلمات مفتاحية، تفصل بينها فواصل','وشە سەرەکییەکان، بە کۆما جیایان بکەرەوە'],link:['Link or DOI','الرابط أو DOI','بەستەر یان DOI'],
pdf:['PDF, up to 32 MB (optional)','ملف PDF حتى 32 ميغابايت (اختياري)','فایلی PDF تا 32 مێگابایت (ئارەزوومەندانە)'],rights:['I wrote this work or its licence allows sharing it here.','أنا مؤلف هذا العمل أو أن ترخيصه يسمح بمشاركته هنا.','من ئەم کارەم نووسیوە یان مۆڵەتەکەی ڕێگە بە هاوبەشکردنی لێرە دەدات.'],
save:['Save','حفظ','پاشەکەوت'],saving:['Saving…','جارٍ الحفظ…','پاشەکەوت دەکرێت…'],cancel:['Cancel','إلغاء','هەڵوەشاندنەوە'],src:['Open source','افتح المصدر','سەرچاوە بکەرەوە'],open:['Open PDF','افتح PDF','PDF بکەرەوە'],cite:['Copy citation','انسخ المرجع الببليوغرافي','زانیاریی سەرچاوە کۆپی بکە'],ok:['Copied','تم النسخ','کۆپی کرا'],nocopy:['Could not copy','تعذّر النسخ','کۆپی نەکرا'],
eReq:['Add a title and at least one author.','أضف عنوانًا ومؤلفًا واحدًا على الأقل.','ناونیشان و لانیکەم نووسەرێک بنووسە.'],eYear:['Write the year as four digits, for example 2019.','اكتب السنة بأربعة أرقام، مثل 2019.','ساڵ بە چوار ژمارە بنووسە، وەک 2019.'],eUrl:['Use a link that starts with https:// or a DOI that starts with 10.','استخدم رابطًا يبدأ بـ https:// أو DOI يبدأ بـ 10.','بەستەرێک بە https:// یان DOIیەک بە 10. دەست پێ بکات.'],ePdf:['Choose a PDF under 32 MB and tick the sharing box.','اختر ملف PDF أقل من 32 ميغابايت وضع علامة في خانة تأكيد حق المشاركة.','فایلێکی PDF کە قەبارەکەی کەمتر لە 32 مێگابایتە هەڵبژێرە و خانەی پشتڕاستکردنەوەی مافی هاوبەشکردن نیشانە بکە.'],
fail:['Not saved. Your text is still here; try again, or ask the owner for permission to edit.','لم يُحفظ. نصّك ما زال هنا؛ حاول مجددًا أو اطلب من المالك إذن التعديل.','پاشەکەوت نەکرا. دەقەکەت هێشتا لێرەیە؛ دووبارە هەوڵ بدە یان مۆڵەتی دەستکاری لە خاوەنەکە داوا بکە.']};
Object.assign(T,{bySub:['Studies by subject','الدراسات حسب الموضوع','توێژینەوەکان بەپێی بابەت'],byYear:['Studies by year published','الدراسات حسب سنة النشر','توێژینەوەکان بەپێی ساڵی بڵاوکردنەوە'],
abs:['Abstract','ملخّص البحث','پوختەی توێژینەوە'],absf:['Abstract (optional; paste the authors’ own text only if its licence allows)','ملخّص البحث (اختياري؛ لا تدرج نص المؤلفين الأصلي إلا إذا سمح ترخيصه بذلك)','پوختەی توێژینەوە (ئارەزوومەندانە؛ دەقی ڕەسەنی نووسەران تەنها کاتێک دابنێ کە مۆڵەتەکەی ڕێگە بدات)'],
absn:['Reworded in short form for this library. Open the source to read the authors’ own abstract.','أُعيدت صياغته باختصار لهذه المكتبة. افتح المصدر لقراءة ملخّص المؤلفين الأصلي.','بۆ ئەم کتێبخانەیە بە کورتی داڕێژراوەتەوە. بۆ خوێندنەوەی پوختەی ڕەسەنی نووسەران، سەرچاوەکە بکەرەوە.'],
home:['Home','الرئيسية','سەرەتا'],alls:['All studies','كل الدراسات','هەموو توێژینەوەکان'],nums:['In numbers','بالأرقام','بە ژمارە'],subj:['Subjects','المواضيع','بابەتەکان'],newest:['Newest studies','أحدث الدراسات','نوێترین توێژینەوەکان'],find:['Search','ابحث','بگەڕێ'],more:['Show more','عرض المزيد','زیاتر پیشان بدە'],also:['More in {s}','المزيد في {s}','زیاتر لە {s}'],covers:['What the study covers','ما تتناوله الدراسة','بابەتەکانی توێژینەوەکە'],
gone:['This study is not in the library. It may have been removed.','هذه الدراسة غير موجودة في المكتبة، وربما حُذفت.','ئەم توێژینەوەیە لە کتێبخانەکەدا نییە، لەوانەیە سڕابێتەوە.'],
fnote:['This figure was drawn for the library from the study’s abstract. It is not taken from the paper.','أُعدّ هذا الرسم للمكتبة من ملخّص الدراسة، وليس منقولًا من البحث نفسه.','ئەم وێنەیە بۆ کتێبخانەکە لە پوختەی توێژینەوەکەوە کێشراوە، لە توێژینەوەکە خۆی وەرنەگیراوە.']});
const TOPIC={architecture:['Architecture','العمارة','تەلارسازی'],design:['Design and visual art','التصميم والفنون البصرية','دیزاین و هونەری بینراو'],textiles:['Textiles and dress','النسيج والأزياء','ڕەخت و جلوبەرگ'],craft:['Craft and objects','الحِرف والمصنوعات','پیشە دەستییەکان و کەلوپەل'],music:['Music and oral tradition','الموسيقى والتقاليد الشفهية','موزیک و نەریتی زارەکی'],language:['Language and literature','اللغة والأدب','زمان و ئەدەب'],society:['History and society','التاريخ والمجتمع','مێژوو و کۆمەڵگە'],other:['Other','أخرى','هی تر']};
const TYPE={article:['Journal article','مقالة في مجلة علمية','وتاری زانستیی گۆڤار'],thesis:['Thesis','رسالة جامعية','نامەی زانکۆیی'],book:['Book or chapter','كتاب أو فصل من كتاب','کتێب یان بەشێک لە کتێب'],report:['Report','تقرير','ڕاپۆرت'],field:['Field notes or interview','ملاحظات ميدانية أو مقابلة','تێبینییە مەیدانییەکان یان چاوپێکەوتن'],other:['Other','أخرى','هی تر']};
const SORT={new:['Newest first','الأحدث أولًا','لە نوێترینەوە'],old:['Oldest first','الأقدم أولًا','لە کۆنترینەوە'],title:['Title','العنوان','ناونیشان'],cited:['Most cited','الأكثر استشهادًا','زۆرترین ئاماژەپێکردن']};
const F=['title','authors','topic','type','year','venue','summary','ar','ku','abs','keys','url'];
let L=+mem.get('krl-lang')||0;if(!(L in [0,1,2]))L=0;
let rows=[],state='load',db=null,assets=null,write=null,cur=null,ask=null,up=null;
const t=k=>T[k][L],lab=(m,k)=>(Object.hasOwn(m,k)?m[k]:m.other)[L];
const norm=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[̀-ًͯ-ْ]/g,'').replace(/ı/g,'i').replace(/ك/g,'ک').replace(/[يى]/g,'ی');
const DOI=/^10\.\d{4,9}\/\S+$/,href=r=>DOI.test(r.url||'')?'https://doi.org/'+encodeURI(r.url):/^https:\/\/\S+$/i.test(r.url||'')?r.url:'';
const opts=(m,all)=>(all?`<option value="">${esc(t('all'))}</option>`:'')+Object.keys(m).map(k=>`<option value="${k}">${esc(m[k][L])}</option>`).join('');
/* figure drawings, 48 by 48 */
const I={
courtyard:'<path d="M5 5h38v38H5z"/><path class="a" d="M16 16h16v16H16z"/><path d="M5 16h11M32 16h11M5 32h11M32 32h11"/>',
terrace:'<path d="M4 43V33h12V23h12V13h16v30z"/><path class="a" d="M8 36h5v7H8zM20 27h5v6h-5zM33 17h6v7h-6z"/>',
house:'<path d="M6 22 24 7l18 15M10 19v24h28V19"/><path class="a" d="M20 29h8v14h-8z"/>',
doc:'<path d="M10 4h20l8 8v32H10z"/><path d="M16 18h16M16 25h16"/><path class="a" d="M16 31h9v7h-9z"/>',
tower:'<path d="M12 44V8h24v36zM6 44h36"/><path class="a" d="M17 14h5v5h-5zM26 14h5v5h-5zM17 24h5v5h-5zM26 24h5v5h-5z"/><path d="M21 44v-8h6v8"/>',
sun:'<circle class="a" cx="24" cy="24" r="9"/><path d="M24 4v6M24 38v6M4 24h6M38 24h6M10 10l4 4M34 34l4 4M38 10l-4 4M14 34l-4 4"/>',
lattice:'<path class="a" d="M9 5h30v38H9z"/><path d="m9 17 12-12M9 29 33 5M9 41 39 11M19 43l20-20M31 43l8-8M39 17 27 5M39 29 15 5M39 41 9 11M29 43 9 23M17 43l-8-8" stroke="#1e1216"/>',
plan3:'<path class="a" d="M16 16h16v27H16z"/><path d="M5 43V5h38v38H32V16H16v27z"/>',
door:'<path d="M8 44V4h32v40"/><path class="a" d="M14 10h20v34H14z"/><path d="M24 10v34M18 16h2M28 16h2M21 28v3M27 28v3" stroke="#1e1216"/>',
arch:'<path d="M5 44V22C5 12 16 8 24 3c8 5 19 9 19 19v22z"/><path class="a" d="M14 44V25c0-6 6-9 10-12 4 3 10 6 10 12v19z"/>',
brick:'<path d="M4 8h40v32H4zM4 16h40M4 24h40M4 32h40M18 8v8M32 8v8M11 16v8M37 16v8M18 24v8M32 24v8M11 32v8M37 32v8"/><path class="a" d="M11 16h13v8H11zM24 16h13v8H24zM18 24h14v8H18z"/>',
people:'<circle class="a" cx="16" cy="15" r="6"/><circle cx="33" cy="17" r="5"/><path d="M5 42V33c0-5 5-8 11-8s11 3 11 8v9zM31 27c7-1 12 3 12 8v7H32"/>',
rooms:'<path d="M5 5h15v15H5zM28 5h15v15H28zM28 28h15v15H28z"/><path class="a" d="M5 28h15v15H5z"/><path d="M20 12h8M12 20v8M20 36h8M36 20v8"/>',
stone:'<path d="M4 40V26l10-6 9 5v15zM23 40V24l12-5 9 8v13z"/><path class="a" d="m13 20 7-11 12 2 3 8-12 5z"/>',
crown:'<path class="a" d="m6 37-2-23 11 9 9-14 9 14 11-9-2 23z"/><path d="M6 43h36"/>',
coins:'<ellipse class="a" cx="24" cy="13" rx="15" ry="6"/><path d="M9 13v9c0 3 7 6 15 6s15-3 15-6v-9M9 22v9c0 3 7 6 15 6s15-3 15-6v-9"/>',
heart:'<path class="a" d="M24 42C10 32 5 25 5 17c0-11 15-13 19-3 4-10 19-8 19 3 0 8-5 15-19 25z"/>',
linear:'<path d="M3 16h10v16H3zM13 16h11v16H13zM24 16h11v16H24z"/><path class="a" d="M35 16h10v16H35z"/>',
cluster:'<path d="M5 7h15v14H5zM20 13h15v15H20zM9 21h11v18H9zM28 28h15v13H28z"/><path class="a" d="M20 28h8v11h-8z"/>',
central:'<path class="a" d="M17 17h14v14H17z"/><path d="M17 4h14v13H17zM17 31h14v13H17zM4 17h13v14H4zM31 17h13v14H31z"/>',
mountain:'<path d="m3 42 16-30 9 16 5-8 12 22z"/><path class="a" d="m19 12-6 11 5 3 4-3 3 1z"/>',
book:'<path class="a" d="M24 12C18 7 11 7 4 8v30c7-1 14-1 20 4z"/><path d="M24 12c6-5 13-5 20-4v30c-7-1-14-1-20 4z"/>',
warn:'<path d="M8 44V15L24 5l16 10v29z"/><path class="a" d="m26 5-7 13 8 5-7 9 5 12 4-12-3-1 6-10-7-5 5-8z"/>',
shield:'<path d="M24 4 7 10v13c0 11 7 17 17 21 10-4 17-10 17-21V10z"/><path class="a" d="M17 33V22l7-6 7 6v11z"/>',
leaf:'<path class="a" d="M8 34C5 15 19 6 42 6c1 22-10 36-30 32"/><path d="M5 44C12 30 20 22 32 15"/>',
lplan:'<path class="a" d="M5 5h15v23h23v15H5z"/><path d="M20 5h23v23" stroke-dasharray="3 5"/>',
uplan:'<path class="a" d="M5 5h13v25h12V5h13v38H5z"/>',
gate:'<path d="M4 44V8h5v4h4V8h5v36M30 44V8h5v4h4V8h5v36M18 15h12"/><path class="a" d="M18 44V28c0-8 12-8 12 0v16z"/>',
layers:'<path class="a" d="M24 5 44 15 24 25 4 15z"/><path d="m4 24 20 10 20-10M4 33l20 10 20-10"/>',
palette:'<path d="M24 6C12 6 4 14 4 24s9 18 20 18c5 0 4-5 3-7-2-5 2-7 6-7h5c4 0 6-3 6-7C44 12 35 6 24 6z"/><circle class="a" cx="15" cy="19" r="3.5"/><circle class="a" cx="25" cy="14" r="3.5"/><circle class="a" cx="35" cy="20" r="3.5"/>',
building:'<path d="M4 18 24 6l20 12zM4 43h40"/><path class="a" d="M9 22h6v17H9zM21 22h6v17h-6zM33 22h6v17h-6z"/>',
cushion:'<path class="a" d="M5 32h38v9H5z"/><path d="M6 17h10v15H6zM19 17h10v15H19zM32 17h10v15H32zM11 21v7M24 21v7M37 21v7"/>',
sofa:'<path d="M10 24V13h28v11"/><path class="a" d="M4 23h7v8h26v-8h7v15H4z"/><path d="M9 38v5M39 38v5M24 13v18"/>',
eye:'<path d="M3 24C13 8 35 8 45 24 35 40 13 40 3 24z"/><circle class="a" cx="24" cy="24" r="8"/><circle cx="24" cy="24" r="2" stroke="#1e1216"/>',
plane:'<path class="a" d="m4 27 40-19-13 34-8-12z"/><path d="m23 30 21-22"/>',
cap:'<path class="a" d="M24 9 3 19l21 10 21-10z"/><path d="M11 24v11c7 6 19 6 26 0V24M43 20v14"/>',
rug:'<path d="M9 6h30v36H9zM13 6V2M21 6V2M27 6V2M35 6V2M13 46v-4M21 46v-4M27 46v-4M35 46v-4"/><path class="a" d="m24 11 10 13-10 13-10-13z"/><path d="m24 18 4 6-4 6-4-6z" stroke="#1e1216"/>',
pen:'<path class="a" d="M32 5 43 16 18 41 5 44l3-14z"/><path d="m27 10 11 11"/>',
tv:'<path d="M4 9h40v27H4zM15 43h18"/><path class="a" d="M8 25h24v7H8z"/>',
frame:'<path d="M5 5h38v38H5z"/><path class="a" d="M12 12h13v13H12z"/><circle cx="30" cy="30" r="7"/><path d="M11 37 37 11"/>',
cal:'<path d="M5 10h38v33H5zM14 5v9M34 5v9"/><path class="a" d="M5 10h38v10H5z"/><path d="M14 28h4M23 28h4M32 28h4M14 36h4M23 36h4"/>',
dress:'<path class="a" d="M18 5h12l1 14 10 24H7l10-24z"/><path d="m18 5-10 9 5 6 4-3M30 5l10 9-5 6-4-3M17 20h14"/>',
patch:'<path d="M5 5h38v38H5zM5 24h38M24 5v38"/><path class="a" d="M5 5h19v19H5zM24 24h19v19H24z"/><path d="M28 10h11M28 15h11M28 20h11M10 29v10M15 29v10M20 29v10"/>',
route:'<path d="M8 38C18 38 14 25 24 24S32 11 40 10" stroke-dasharray="4 5"/><circle class="a" cx="8" cy="38" r="5"/><circle class="a" cx="24" cy="24" r="4"/><circle class="a" cx="40" cy="10" r="5"/>',
globe:'<circle class="a" cx="24" cy="24" r="19"/><path d="M5 24h38M24 5c-12 11-12 27 0 38M24 5c12 11 12 27 0 38" stroke="#1e1216"/>',
pin:'<path class="a" d="M24 45C13 32 9 26 9 19a15 15 0 0 1 30 0c0 7-4 13-15 26z"/><circle cx="24" cy="19" r="5" stroke="#1e1216"/>',
star:'<path class="a" d="M24 3l6 11 12-2-2 12 5 0-5 0 2 12-12-2-6 11-6-11-12 2 2-12-5 0 5 0-2-12 12 2z"/><path d="m24 17 7 7-7 7-7-7z" stroke="#1e1216"/>',
ram:'<path d="M24 22c0-18-18-18-18-5 0 9 11 8 10 1M24 22c0-18 18-18 18-5 0 9-11 8-10 1"/><path class="a" d="m24 20 8 12-8 12-8-12z"/>',
bur:'<path class="a" d="m24 12 12 12-12 12-12-12z"/><path d="M24 12V3M24 36v9M12 24H3M36 24h9M18 18l-8-8M30 18l8-8M18 30l-8 8M30 30l8 8"/>',
shoe:'<path class="a" d="M5 18c6 4 12 3 15-2 4 9 12 12 20 14 5 1 5 7 3 8H5z"/><path d="M4 42h40M22 20l-4 5M27 24l-4 5M33 27l-3 5"/>',
geo:'<path d="M5 5h38v38H5z"/><path class="a" d="M24 5 43 24 24 43 5 24z"/><path d="M15 15h18v18H15z" stroke="#1e1216"/>',
plant:'<path d="M24 45V17"/><path class="a" d="M24 19c-7-5-7-11 0-16 7 5 7 11 0 16zM24 32C14 33 9 29 8 20c9 0 15 4 16 12zM24 38c10 0 15-4 16-12-9 0-15 4-16 12z"/>',
vase:'<path class="a" d="M18 18h12c-1 6 7 8 7 15 0 6-5 10-13 10s-13-4-13-10c0-7 8-9 7-15z"/><path d="M24 18V5M24 13c-5 0-8-3-8-7M24 13c5 0 8-3 8-7"/>',
bird:'<path class="a" d="M4 19c8-2 12 4 17 4 5-1 6-12 13-13 4 0 6 2 6 5l5 2-6 2c0 11-7 18-17 18C12 37 7 30 4 19z"/><path d="M21 37v7M27 37v7"/>',
pot:'<path class="a" d="M16 6h16v7c8 4 10 9 10 15 0 9-7 15-18 15S6 37 6 28c0-6 2-11 10-15z"/><path d="M7 24h34M8 32h32" stroke="#1e1216"/>',
pot2:'<path class="a" d="m14 7 19 5-3 8 13 6-9 5 3 12H11l5-12L5 22l12-4z"/><circle cx="25" cy="28" r="5" stroke="#1e1216"/>',
figurine:'<circle class="a" cx="24" cy="10" r="6"/><path class="a" d="M18 18h12l6 11-5 3-2-4 3 16H16l3-16-2 4-5-3z"/>',
tool:'<path class="a" d="M6 8h22v10H6z"/><path d="M15 18v26h5V18M34 6v38M30 6h9M30 14h9"/>',
mic:'<path class="a" d="M18 5h12v21a6 6 0 0 1-12 0z"/><path d="M11 22v4a13 13 0 0 0 26 0v-4M24 39v5M16 44h16"/>',
sword:'<path class="a" d="M42 5 20 31l-4-4z"/><path d="m11 24 13 13M15 33l-9 10"/>',
moon:'<path class="a" d="M31 5a20 20 0 1 0 12 27A17 17 0 0 1 31 5z"/>',
border:'<path d="M3 34h42M8 20v24M40 20v24M3 27h42"/><path class="a" d="M19 5h11v30H19z"/><path d="m19 14 11-7M19 24l11-7M19 34l11-7" stroke="#1e1216"/>',
note:'<path d="M17 36V9l23-5v27M17 17l23-5"/><circle class="a" cx="11" cy="37" r="6"/><circle class="a" cx="34" cy="32" r="6"/>',
bubble:'<path d="M14 32C4 32 3 20 11 17 11 5 28 3 32 12c10-2 15 8 9 14-2 6-8 7-13 5-4 4-10 4-14 1z"/><circle class="a" cx="15" cy="38" r="3"/><circle class="a" cx="9" cy="44" r="2"/>',
tag:'<path class="a" d="M5 7h18l21 20-17 17L5 23z"/><circle cx="14" cy="15" r="3" stroke="#1e1216"/>',
lute:'<path class="a" d="M22 24c8 0 8 8 7 13-2 8-14 9-18 3-5-8 3-16 11-16z"/><path d="m24 24 14-18M34 4l8 5M15 40l8-12"/>',
flame:'<path class="a" d="M25 3c3 10 14 15 14 27 0 9-7 14-15 14S9 39 9 30c0-7 5-10 7-16 3 3 4 5 5 8 4-6 5-12 4-19z"/><path d="M24 44c-9-5-5-12 0-16 5 4 9 11 0 16z" stroke="#1e1216"/>',
rings:'<circle cx="17" cy="29" r="12"/><circle cx="31" cy="29" r="12"/><path class="a" d="m31 17-5-6 3-5h5l3 5z"/>',
hand:'<path d="M14 44c-3-8-9-13-9-18 3-3 7 1 9 5V10c0-5 6-5 6 0v12V6c0-5 6-5 6 0v16V9c0-5 6-5 6 0v15-9c0-5 6-5 6 0v17c0 6-3 8-4 12z"/><circle class="a" cx="24" cy="32" r="5"/>',
mega:'<path class="a" d="M6 18h11L38 6v34L17 29H6z"/><path d="m12 29 4 14h6l-4-13M43 18v10"/>',
dance:'<circle class="a" cx="9" cy="11" r="4"/><circle class="a" cx="24" cy="11" r="4"/><circle class="a" cx="39" cy="11" r="4"/><path d="M9 15v15M24 15v15M39 15v15M2 18l7 1 7 7 8-7 8 7 7-7 7-1M9 30l-4 13M9 30l5 13M24 30l-5 13M24 30l5 13M39 30l-5 13M39 30l5 13"/>',
page:'<path d="M9 4h30v40H9z"/><path class="a" d="M14 10h20v6H14z"/><path d="M14 23h20M14 30h20M14 37h12"/>',
cut:'<path d="M13 32 36 5M35 32 12 5"/><circle class="a" cx="11" cy="37" r="6"/><circle class="a" cx="37" cy="37" r="6"/>',
root:'<path d="M24 22v22M24 28c-7 2-10 6-13 13M24 28c7 2 10 6 13 13"/><path class="a" d="M24 22C13 21 9 14 9 5c9 0 15 5 15 17 0-12 6-17 15-17 0 9-4 16-15 17z"/>',
swap:'<path d="M4 16h34M30 7l9 9-9 9"/><path d="M44 33H10M18 24l-9 9 9 9"/><circle class="a" cx="8" cy="16" r="4"/><circle class="a" cx="40" cy="33" r="4"/>',
db:'<path d="M8 10v28c0 8 32 8 32 0V10M8 24c0 8 32 8 32 0"/><ellipse class="a" cx="24" cy="10" rx="16" ry="6"/>',
map:'<path d="m4 10 13-5 14 5 13-5v33l-13 5-14-5-13 5zM17 5v33M31 10v33"/><path class="a" d="m17 14 14 4v13l-14-5z"/>',
film:'<path d="M4 9h40v30H4z"/><path class="a" d="m19 17 13 7-13 7z"/><path d="M4 14h5M4 21h5M4 28h5M4 34h5M39 14h5M39 21h5M39 28h5M39 34h5"/>',
chat:'<path class="a" d="M4 6h30v21H17l-8 8v-8H4z"/><path d="M39 17h5v19h-4v7l-8-7H21"/>',
letk:'<path d="M5 5h38v38H5z"/><text x="24" y="35">ک</text>',letl:'<path d="M5 5h38v38H5z"/><text x="24" y="35">K</text>',letw:'<path d="M5 5h38v38H5z"/><text x="24" y="35">w</text>',
statue:'<circle class="a" cx="24" cy="9" r="5"/><path class="a" d="M17 17h14l3 18H14z"/><path d="M10 35h28v9H10z"/>',
flower:'<path d="M24 45V24M24 40c-6 0-9-3-10-8M24 40c6 0 9-3 10-8"/><path class="a" d="M12 6l6 5 6-8 6 8 6-5c1 12-3 19-12 19S11 18 12 6z"/>',
hammer:'<path class="a" d="M9 7h25v12H9z"/><path d="M34 9l7 4-7 4M19 19v25h6V19"/>',
head:'<path class="a" d="M8 20C8 8 40 8 40 20v6H8z"/><path d="M13 26v7c0 14 22 14 22 0v-7M12 19h24" />',
sat:'<path class="a" d="m18 18 8-8 12 12-8 8z"/><path d="m13 13 6-6M8 8l6 6M35 35l6-6M20 28c-3 3-8 2-9-1M22 35c-7 4-16 1-18-6M30 30l8 8M10 10 18 18"/>'
};
const svg=k=>`<svg class="ic" viewBox="0 0 48 48" aria-hidden="true">${I[k]||''}</svg>`,num=n=>n.toLocaleString(L?'ar-u-nu-arab':'en',{useGrouping:false});
const ARW='<span class="sep" aria-hidden="true"><svg viewBox="0 0 26 20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 10h21M16 3l7 7-7 7"/></svg></span>',LN='<span class="sep ln" aria-hidden="true"></span>',PL='<span class="sep" aria-hidden="true">+</span>';
/* a study's figure is a line in its record: kind|icon~English~Arabic~Kurdish;… (checked before use) */
const pfig=s=>{const [k,c,...z]=typeof s==='string'&&s.length<1200?s.split('|'):[],nu=k==='pct'||k==='num';if(!c||z.length||!(nu||['seq','vs','hub','set','sum'].includes(k)))return null;
 const a=c.split(';').map(x=>{const [i,...w]=x.split('~');return [i,w]});return a.length<6&&a.every(([i,w])=>w.length===3&&(nu?+i>0:Object.hasOwn(I,i)))?[k,a]:null};
const fig=r=>{if(!r._f)return '';const [k,c]=r._f,n=c.length;
 if(k==='pct'||k==='num'){const m=k==='pct'?100:Math.max(...c.map(x=>+x[0]));return `<figure class="fig">${c.map(x=>`<div class="fb"><span>${esc(x[1][L])}</span><span class="trk"><i style="width:${(+x[0]/m*80).toFixed(1)}%"></i><b>${num(+x[0])}${k==='pct'?(L?'٪':'%'):''}</b></span></div>`).join('')}</figure>`}
 return `<figure class="fig">${c.map((x,i)=>(i?k==='seq'||k==='hub'&&i===1||k==='sum'&&i===n-1?ARW:k==='vs'?LN:k==='sum'?PL:'':'')+`<div class="cel">${svg(x[0])}<span>${esc(x[1][L])}</span></div>`).join('')}</figure>`};
I.bars='<path d="M6 4v40"/><path class="a" d="M6 8h34v8H6zM6 20h22v8H6zM6 32h12v8H6z"/>';
const TI={architecture:'house',design:'palette',textiles:'rug',craft:'pot',music:'note',language:'book',society:'people',other:'globe'};

/* reliability: journal rank (Scopus SJR via SCImago), journal citation average (OpenAlex), times cited (OpenAlex) and citation statements (scite); stored per study in rel */
const RL={A:['High','عالية','بەرز'],B:['Good','جيدة','باش'],C:['Limited','محدودة','سنووردار'],'':['Not rated','غير مقيَّمة','هەڵنەسەنگێنراو']};
Object.assign(T,{relf:['Reliability','الموثوقية','متمانەپێکراوی'],rall:['All levels','كل المستويات','هەموو ئاستەکان'],rel:['How reliable is this source?','ما مدى موثوقية هذا المصدر؟','ئەم سەرچاوەیە چەند متمانەپێکراوە؟'],
rJ:['Journal','المجلة','گۆڤار'],rS:['Scopus rank (SCImago 2025)','تصنيف Scopus (SCImago 2025)','پلەبەندیی Scopus (SCImago 2025)'],rO:['Journal citation average (OpenAlex)','متوسط استشهادات المجلة (OpenAlex)','تێکڕای ژمارەی ئاماژەپێکردن بە وتارەکانی گۆڤار (OpenAlex)'],rC:['Times this study was cited','عدد مرات الاستشهاد بهذه الدراسة','ژمارەی ئاماژەپێکردن بەم توێژینەوەیە'],rT:['Citation statements (scite)','عبارات الاستشهاد (scite)','ڕستەکانی ئاماژەپێکردن (scite)'],
rQ:['{q} · SJR {s} · {c} citations per paper over 2 years','{q} · SJR {s} · {c} استشهاد لكل بحث خلال سنتين','{q} · SJR {s} · {c} ئاماژەپێکردن بۆ هەر وتارێک لە ماوەی 2 ساڵدا'],rQn:['Not ranked in Scopus','غير مصنّفة في Scopus','لە Scopus پلەبەندی نەکراوە'],rQx:['Indexed in Scopus, no quartile · SJR {s}','مفهرسة في Scopus دون تصنيف ربعي · SJR {s}','لە Scopus پێڕست کراوە، بەبێ پۆلێنکردنی چارەکی · SJR {s}'],
rOv:['{m} citations per paper over 2 years · h-index {h}','{m} استشهاد لكل بحث خلال سنتين · مؤشر h ‏{h}','{m} ئاماژەپێکردن بۆ هەر وتارێک لە ماوەی 2 ساڵدا · h-index ‏{h}'],rDo:['Listed in DOAJ','مدرجة في DOAJ','لە DOAJ تۆمارکراوە'],
rCv:['{n} (OpenAlex)','{n} (OpenAlex)','{n} (OpenAlex)'],rTv:['{a} supporting · {b} contrasting · {c} mentioning, in {p} citing publications','{a} داعمة · {b} مخالفة · {c} إشارية، في {p} منشورًا مستشهِدًا','{a} پشتگیریکەر · {b} دژبەر · {c} ئاماژەکەر، لە {p} بڵاوکراوەدا کە ئاماژەیان پێکردووە'],rTn:['Not in scite’s index','غير موجودة في فهرس scite','لە پێڕستی sciteدا نییە'],rNo:['No data found','لا توجد بيانات','هیچ داتایەک نەدۆزرایەوە'],
wQ:['Published in a journal ranked {q} in Scopus.','منشورة في مجلة مصنّفة ضمن الفئة الربعية {q} في Scopus.','لە گۆڤارێکدا بڵاوکراوەتەوە کە لە Scopusدا لە پۆلی چارەکیی {q}دایە.'],wC:['Cited {n} times by other studies.','استُشهد بها {n} مرة في دراسات أخرى.','{n} جار لە توێژینەوەی تردا ئاماژەی پێکراوە.'],wS:['Published in a journal indexed in Scopus.','منشورة في مجلة مفهرسة في Scopus.','لە گۆڤارێکی پێڕستکراو لە Scopusدا بڵاوکراوەتەوە.'],wD:['Published in a journal listed in DOAJ, which checks open-access journals for peer review.','منشورة في مجلة مدرجة في DOAJ، الذي يتحقق من خضوع أبحاث مجلات الوصول المفتوح للتحكيم العلمي.','لە گۆڤارێکی تۆمارکراو لە DOAJدا بڵاوکراوەتەوە؛ DOAJ پشکنین بۆ هەڵسەنگاندنی زانستی لەلایەن هاوتایانەوە لە گۆڤارەکانی دەستڕاگەیشتنی کراوەدا دەکات.'],wM:['The journal’s papers are cited at least once each on average.','يُستشهد بأبحاث المجلة بمعدل مرة واحدة على الأقل لكل بحث.','بە تێکڕا لانیکەم یەک جار ئاماژە بە هەر وتارێکی گۆڤارەکە دەکرێت.'],wTh:['A university thesis, examined before the degree was given.','رسالة جامعية خضعت للتقييم العلمي قبل منح الدرجة العلمية.','نامەیەکی زانکۆییە کە پێش پێدانی بڕوانامە هەڵسەنگاندنی زانستی بۆ کراوە.'],wBk:['A book or chapter from a known publisher.','كتاب أو فصل من كتاب صادر عن ناشر معروف.','کتێب یان بەشێک لە کتێبێک کە لەلایەن بڵاوکەرەوەیەکی ناسراوەوە بڵاوکراوەتەوە.'],wL:['The journal is not ranked in Scopus or listed in DOAJ, and the study has been cited fewer than 5 times. Read it with more care.','المجلة غير مصنّفة في Scopus وغير مدرجة في DOAJ، واستُشهد بالدراسة أقل من 5 مرات. اقرأها بمزيد من التأنّي.','گۆڤارەکە لە Scopus پلەبەندی نەکراوە و لە DOAJدا تۆمار نەکراوە، هەروەها کەمتر لە 5 جار ئاماژە بەم توێژینەوەیە کراوە. بە وریاییەوە بیخوێنەرەوە.'],wN:['No journal or citation data was found for this study.','لم يُعثر على بيانات عن المجلة أو الاستشهادات بهذه الدراسة.','هیچ داتایەک سەبارەت بە گۆڤارەکە یان ئاماژەپێکردن بەم توێژینەوەیە نەدۆزرایەوە.'],
rnote2:['Impact Factor (Clarivate) and CiteScore (Scopus) are paid or sign-in-only, so this library uses SCImago’s SJR, which is worked out from the same Scopus data, with open citation counts from OpenAlex and scite. Levels: High = Scopus Q1–Q2 or cited 25+ times; Good = other Scopus journals, DOAJ journals, journals averaging 1+ citation per paper, university theses, books, or cited 5+ times; Limited = the rest. Checked 14 December 2026. A level describes where a study appeared and how often it is cited, not whether each claim in it is right.','يتطلب الاطلاع على معامل التأثير (Clarivate) وCiteScore (Scopus) اشتراكًا مدفوعًا أو تسجيل الدخول، لذا تعتمد المكتبة مؤشر SJR من SCImago، المحسوب من بيانات Scopus نفسها، إلى جانب بيانات أعداد الاستشهادات المتاحة علنًا من OpenAlex وscite. المستويات: عالية = مجلات Scopus المصنّفة ضمن Q1–Q2 أو دراسات استُشهد بها 25 مرة فأكثر؛ جيدة = مجلات Scopus الأخرى، ومجلات DOAJ، والمجلات التي يبلغ متوسط استشهاداتها استشهادًا واحدًا فأكثر لكل بحث، والرسائل الجامعية، والكتب، أو الدراسات التي استُشهد بها 5 مرات فأكثر؛ محدودة = بقية الدراسات. جرى التحقق في 14 كانون الأول 2026. يعبّر المستوى عن جهة نشر الدراسة وعدد الاستشهادات بها، ولا يدل على صحة كل ادعاء ورد فيها.','دەستڕاگەیشتن بە فاکتەری کاریگەری Impact Factor (Clarivate) و CiteScore (Scopus) پێویستی بە پارەدان یان چوونەژوورەوە هەیە. بۆیە ئەم کتێبخانەیە پێوەری SJRی SCImago بەکار دەهێنێت کە لە هەمان داتاکانی Scopusەوە هەژمار دەکرێت، لەگەڵ داتاکانی ژمارەی ئاماژەپێکردن کە لە OpenAlex و scite بە شێوەی کراوە بەردەستن. ئاستەکان: بەرز = گۆڤارەکانی Scopus لە پۆلەکانی Q1–Q2 یان توێژینەوەکانی خاوەن 25 ئاماژەپێکردن یان زیاتر؛ باش = گۆڤارەکانی تری Scopus، گۆڤارەکانی DOAJ، گۆڤارەکانی خاوەن تێکڕای 1 ئاماژەپێکردن یان زیاتر بۆ هەر وتارێک، نامە زانکۆییەکان، کتێبەکان یان توێژینەوەکانی خاوەن 5 ئاماژەپێکردن یان زیاتر؛ سنووردار = توێژینەوەکانی تر. لە 14ی کانوونی یەکەمی 2026 پشکنراوە. ئاستەکە شوێنی بڵاوکردنەوەی توێژینەوە و ژمارەی ئاماژەپێکردنەکانی دەردەخات، نەک دروستیی هەموو بانگەشەکانی ناو توێژینەوەکە.'],
byRel:['How reliable the sources are','مدى موثوقية المصادر','سەرچاوەکان چەند متمانەپێکراون'],rnote:['Select a level to list its studies. Each study page shows the numbers behind its level.','اختر مستوى لعرض دراساته. تعرض صفحة كل دراسة الأرقام التي بُني عليها مستواها.','ئاستێک هەڵبژێرە بۆ بینینی توێژینەوەکانی. پەڕەی هەر توێژینەوەیەک ئەو ژمارانە پیشان دەدات کە ئاستەکەی لەسەر دانراوە.'],topc:['Most cited studies','الدراسات الأكثر استشهادًا','توێژینەوەکانی خاوەن زۆرترین ئاماژەپێکردن']});
const rlv=r=>{const l=r.rel?.l;return l==='A'||l==='B'||l==='C'?l:''},cites=r=>Math.max(r.rel?.c||0,(r.rel?.s||[])[3]||0);
const rbadge=r=>{const l=rlv(r);return `<span class="rb r${l||'_'}">${esc(RL[l][L])}</span>`};
const dec=n=>(+n).toLocaleString(L?'ar-u-nu-arab':'en',{minimumFractionDigits:2,maximumFractionDigits:2});
const fill=(k,o)=>t(k).replace(/\{(\w)\}/g,(_,x)=>o[x]);
const rwhy=r=>{const e=r.rel||{},l=rlv(r),c=cites(r);
 if(l==='A')return /Q[12]/.test(e.q||'')?fill('wQ',{q:e.q}):fill('wC',{n:num(c)});
 if(l==='B')return e.sc?(e.q?fill('wQ',{q:e.q}):t('wS')):e.doaj?t('wD'):c>=5?fill('wC',{n:num(c)}):(e.m2||0)>=1?t('wM'):r.type==='thesis'?t('wTh'):r.type==='book'?t('wBk'):t('wS');
 return l==='C'?t('wL'):t('wN')};
const relsec=r=>{const e=r.rel||{},rows2=[];
 if(e.j)rows2.push([t('rJ'),`<bdi>${esc(e.j)}</bdi>${e.doaj?`<span class="tag">${esc(t('rDo'))}</span>`:''}`]);
 if(e.j||e.sc)rows2.push([t('rS'),esc(e.sc?(e.q?fill('rQ',{q:e.q,s:dec(e.sjr),c:dec(e.cpd)}):fill('rQx',{s:dec(e.sjr)})):t('rQn'))]);
 if(e.m2!=null)rows2.push([t('rO'),esc(fill('rOv',{m:dec(e.m2),h:num(e.h||0)}))]);
 if(e.c!=null)rows2.push([t('rC'),esc(fill('rCv',{n:num(e.c)}))]);
 if(e.s!==undefined||e.c!=null)rows2.push([t('rT'),esc(e.s?fill('rTv',{a:num(e.s[0]),b:num(e.s[1]),c:num(e.s[2]),p:num(e.s[3])}):t('rTn'))]);
 return `<section class="rel"><h2>${esc(t('rel'))}</h2><p class="why">${rbadge(r)}${esc(rwhy(r))}</p>${rows2.length?`<dl>${rows2.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${b}</dd>`).join('')}</dl>`:''}<small>${esc(t('rnote2'))}</small></section>`};
const tp=r=>Object.hasOwn(TOPIC,r.topic)?r.topic:'other',newer=(a,b)=>(+b.year||0)-(+a.year||0)||(+b.createdAt||0)-(+a.createdAt||0);
/* small icons in lists, the full labelled figure on the study's own page */
const mini=r=>{if(!r._f)return '<span></span>';const [k,c]=r._f;return `<span class="mini" aria-hidden="true">${(k==='pct'||k==='num'?['bars']:[...new Set(c.map(x=>x[0]))]).map(svg).join('')}</span>`};
const item=r=>`<li><a class="it" href="#study-${esc(r.id)}"><span class="yr">${esc(r.year)}</span><span><b dir="auto">${esc(r.title)}</b><small><bdi>${esc(r.authors)}</bdi> · ${esc(lab(TOPIC,r.topic))} · ${rbadge(r)}</small></span>${mini(r)}</a></li>`;
/* pages: #home, #studies, #subject-…, #numbers, #study-… */
const PER=12;let shown=PER,at0='',fwd=false;const pos={};
const here=()=>{let h='';try{h=decodeURIComponent(location.hash.slice(1))}catch{}
 if(h.startsWith('study-'))return ['study',h.slice(6)];if(h==='studies')return ['list',''];if(h.startsWith('subject-')){const [a,b='']=h.slice(8).split('.');if(Object.hasOwn(TOPIC,a))return ['list',a,b]}return [h==='numbers'?h:'home','']};
const state0=()=>rows.length?'':state==='off'?'off':state==='load'?'load':'empty';
const say=(id,m)=>{$(id).hidden=!m;$(id).textContent=m?t(m):''};
const counts=()=>Object.keys(TOPIC).map(k=>[k,rows.filter(r=>tp(r)===k).length]);
const vhome=()=>{say('hnote',state0());$('seeall').hidden=!rows.length;
 $('tiles').innerHTML=counts().map(([k,n])=>`<a href="#subject-${k}" data-new>${svg(TI[k])}<span>${esc(TOPIC[k][L])}</span><b>${rows.length?num(n):''}</b></a>`).join('');
 $('new').innerHTML=[...rows].sort(newer).slice(0,3).map(item).join('')};
const vnumbers=()=>{say('nnote',state0());$('ov').hidden=!rows.length;if(!rows.length)return;const ct=counts(),m=Math.max(...ct.map(x=>x[1]));
 $('subs').innerHTML=ct.map(([k,n])=>`<a class="bar" href="#subject-${k}" data-new><span>${esc(TOPIC[k][L])}</span><span class="trk"><i style="width:${(n/m*84).toFixed(1)}%"></i>${num(n)}</span></a>`).join('');
 const ys=rows.map(r=>+r.year).filter(Boolean);if(!ys.length)return $('years').innerHTML='';
 let a=Math.min(...ys),b=Math.max(...ys),st=b-a>24?10:1;if(st>1)a-=a%10;const g=[];for(let y=a;y<=b;y+=st)g.push([y,ys.filter(v=>v>=y&&v<y+st).length]);const gm=Math.max(...g.map(x=>x[1])),ev=Math.ceil(g.length/5);
 $('years').innerHTML=`<div class="yrs" dir="ltr">${g.map(([y,n])=>`<span title="${num(y)}: ${num(n)}">${n?num(n)+`<i style="height:${(n/gm*88).toFixed(1)}%"></i>`:''}</span>`).join('')}</div><div class="yl" dir="ltr" aria-hidden="true">${g.map(([y],i)=>`<span>${(g.length-1-i)%ev?'':num(y)}</span>`).join('')}</div>`};

/* subcategories: each study in a subject goes to the first group whose words match its title or keywords, else "Other topics" */
const SUBS={"architecture": [["climate", "climat|thermal|energy|sustainab|daylight|ventilat|comfort|solar", "Climate and sustainability", "المناخ والاستدامة", "کەشوهەوا و بەردەوامی"], ["houses", "\\bhous|dwelling|residential|courtyard|vernacular|\\bhomes?\\b|settlement", "Houses and villages", "البيوت والقرى", "خانوو و گوند"], ["heritage", "heritage|conservation|restor|preserv|rehabilit|citadel|bazaar|historic|old town|mosque|church|minaret|shrine|castle|fortress|period", "Heritage and old buildings", "التراث والمباني القديمة", "کەلەپوور و بینا کۆنەکان"], ["urban", "urban|cit(y|ies)|street|neighbou?rhood|public space|square|planning|landscape|park|identity|reuse", "Cities and identity", "المدن والهوية", "شار و ناسنامە"]], "design": [["painting", "paint|painter|artist|drawing|graffiti|portrait|art\\b|arts\\b", "Painting and art", "الرسم والفن", "نیگارکێشان و هونەر"], ["sculpture", "sculpt|monument|statue|relief|mural|ceramic", "Sculpture and murals", "النحت والجداريات", "پەیکەرسازی و دیوارنیگار"], ["graphic", "graphic|typograph|poster|logo|calligraph|print|alphabet|cover|photograph|brand|advertis|interior|furnitur|visual|museum", "Graphic and interior design", "التصميم الغرافيكي والداخلي", "دیزاینی گرافیک و ناوەوە"], ["stage", "theat|film|cinema|festival|drama|puppet|stage", "Theatre and film", "المسرح والسينما", "شانۆ و سینەما"]], "textiles": [["carpets", "carpet|kilim|rug|gelim|flatweave|weav|wool", "Carpets and weaving", "السجاد والنسج", "فەرش و چنین"], ["dress", "dress|cloth|costume|garment|fashion|textile|felt|embroider|glove|eldiven|footwear|shoe", "Dress and clothing", "الأزياء والملابس", "پۆشاک و جلوبەرگ"]], "craft": [["pottery", "pottery|ceramic|potter|vessel|kiln", "Pottery", "الفخار", "گۆزەگەری"], ["stone", "stucco|tomb|stone|metal|jewel|copper|silver|wood|inscri|ornament", "Stone, stucco and metal", "الحجر والجص والمعادن", "بەرد، گەچ و کانزا"], ["trades", "craft|handicraft|industr|merchant|cottage|market|econom", "Craft work and trade", "الحِرف اليدوية والتجارة", "پیشە دەستییەکان و بازرگانی"]], "music": [["religious", "religio|sufi|yezidi|yazidi|yarsan|kakai?\\b|sacred|prophet|ahl-e", "Religious music", "الموسيقى الدينية", "موزیکی ئایینی"], ["songs", "song|singer|dengb|lullab|anthem|maqam|melod|voice|vocal", "Songs and singers", "الأغاني والمغنون", "گۆرانی و گۆرانیبێژ"], ["instruments", "instrument|tanbur|tembur|\\bdaf\\b|violin|zurna|dahol|compos|notat|notes|ornament|synthes|genre|style", "Instruments and composition", "الآلات الموسيقية والتأليف الموسيقي", "ئامێرەکانی موزیک و ئاوازدانان"], ["places", "exile|diaspora|istanbul|stockholm|city|urban|street|tourist|advertis|change", "Music in society", "الموسيقى في المجتمع", "موزیک لە کۆمەڵگەدا"], ["oral", "oral|folk|epic|tale|narrat|story|stories|dance|perform|festival|newroz", "Oral tradition and dance", "التقاليد الشفهية والرقص", "نەریتی زارەکی و سەما"]], "language": [["script", "alphabet|script|unicode|recognition|handwrit|computat|corpus|manuscript|digital|machine", "Scripts and technology", "أنظمة الكتابة والتقنية", "سیستەمەکانی نووسین و تەکنەلۆژیا"], ["literature", "poet|poem|literat|novel|story|stories|folklor|epic|journalis|editorial|publish|satire|press|newspaper|šarafnāma", "Literature and press", "الأدب والصحافة", "ئەدەب و ڕۆژنامەگەری"], ["teaching", "school|educat|teach|learn|student|bilingu|translat|policy|endanger|children", "Teaching and translation", "التعليم والترجمة", "فێرکردن و وەرگێڕان"], ["dialects", "dialect|kurmanji|sorani|hawrami|hewram|gorani|zazaki|behdini|bahdini|badini|hewl|speech|sociolingu|landscape|multiling|atlas|distance|grammar|morpholog|syntax|phonolog|verb|noun|semantic|pragmat|lexic|word|nam(e|ing)", "Dialects and grammar", "اللهجات والقواعد النحوية", "شێوەزار و ڕێزمان"]], "society": [["women", "wom[ae]n|gender|girls|marriage|famil|child|honou?r|youth", "Women, family and youth", "المرأة والأسرة والشباب", "ژنان، خێزان و گەنجان"], ["conflict", "genocid|anfal|halabja|\\bwar\\b|violence|conflict|refugee|displac|migra|diaspora|isis|exile", "War and migration", "الحرب والهجرة", "جەنگ و کۆچ"], ["belief", "religio|yazidi|yezidi|ezidi|islam|christian|jew|sufi|kaka|yarsan|zoroastr|sheikh|ritual|mourning|sacred|healing|newroz", "Religion and customs", "الدين والعادات", "ئایین و داب و نەریت"], ["history", "histor|ottoman|safavid|mandate|emirate|centur|19\\d\\d", "History", "التاريخ", "مێژوو"], ["politics", "politic|state|nation|identity|tribe|tribal|econom|media|television|tourism", "Politics, media and economy", "السياسة والإعلام والاقتصاد", "سیاسەت، میدیا و ئابووری"], ["everyday", "coffee|daily|everyday|mutual|pastoral|transhum|city|space|village|rural|documentary", "Everyday life", "الحياة اليومية", "ژیانی ڕۆژانە"]], "other": [["archaeology", "archaeolog|archeolog|excavat|neolithic|chalcolithic|bronze age|palaeolithic|neanderthal|parthian|assyrian|rock art|rock relief|rock-cut|cuneiform|tell |survey|cave|ancient", "Archaeology", "علم الآثار", "شوێنەوارناسی"], ["plants", "food|cuisine|culinar|mutfak|plant|forag|edible|herbal|medicin|farm|agricult|chicken", "Food, plants and farming", "الطعام والنباتات والزراعة", "خواردن، ڕووەک و کشتوکاڵ"], ["tourism", "touris|geopark|landscape|karez|qanat|water|deer|wildlife|festival|villages", "Tourism and nature", "السياحة والطبيعة", "گەشتیاری و سروشت"], ["film", "cinema|film|theat|drama", "Cinema and theatre", "السينما والمسرح", "سینەما و شانۆ"]]};
for(const k in SUBS)for(const d of SUBS[k])d[1]=new RegExp(d[1]);
const SALL=['All','الكل','هەمووی'],SMORE=['Other topics','مواضيع أخرى','بابەتی تر'];let SB='';
const sbOf=r=>r._b??=((SUBS[tp(r)]||[]).find(d=>d[1].test((r.title+' '+(r.keys||'')).toLowerCase()))||['more'])[0];
const sbLab=(k,b)=>b==='more'?SMORE[L]:((SUBS[k]||[]).find(d=>d[0]===b)||[,,'','',''])[2+L];
const vlist=()=>{const w=norm($('q').value).split(/\s+/).filter(Boolean),f=$('f').value,so=$('so').value,rf=$('rf').value;
 const ins=rows.filter(r=>(!f||tp(r)===f)&&(!rf||rlv(r)===(rf==='_'?'':rf))&&w.every(x=>r._s.includes(x))),out=ins.filter(r=>!f||!SB||sbOf(r)===SB).sort((a,b)=>so==='title'?String(a.title).localeCompare(String(b.title)):so==='cited'?cites(b)-cites(a)||newer(a,b):so==='old'?(+a.year||9999)-(+b.year||9999):newer(a,b));
 const sc={};if(f)for(const r of ins){const b=sbOf(r);sc[b]=(sc[b]||0)+1}
 $('chips').hidden=!f||!rows.length;$('chips').innerHTML=f?[['',ins.length],...(SUBS[f]||[]).map(d=>[d[0],sc[d[0]]||0]),['more',sc.more||0]].filter(([b,n])=>!b||n||b===SB).map(([b,n])=>`<a href="#subject-${f}${b?'.'+b:''}"${b===SB?' aria-current="true"':''}>${esc(b?sbLab(f,b):SALL[L])} <b>${num(n)}</b></a>`).join(''):'';$('count').textContent=!rows.length?'':(f?TOPIC[f][L]+(SB?' › '+sbLab(f,SB):'')+(L?'، ':', '):'')+(out.length===1?t('one'):t('n').replace('{n}',num(out.length)));
 say('note',state0()||(out.length?'':'none'));$('list').innerHTML=out.slice(0,shown).map(item).join('');$('more').hidden=out.length<=shown};
const vstudy=id=>{const r=rows.find(r=>r.id===id),o=$('vstudy');
 if(!r){o.innerHTML=`<main class="in pg"><p class="msg">${esc(t(state==='load'?'load':state0()==='off'?'off':'gone'))}</p><a class="btn" href="#studies" data-new>${esc(t('alls'))}</a></main>`;return}
 const s=[r.summary,r.ar||r.summary,r.ku||r.summary][L],h=href(r),k=tp(r),f=fig(r),rel=rows.filter(x=>x.id!==r.id&&tp(x)===k).sort(newer).slice(0,3),d=`data-id="${esc(r.id)}"`;
 o.innerHTML=`<main><div class="in head"><a href="#subject-${k}" data-new>${esc(TOPIC[k][L])}</a><a class="sub" href="#subject-${k}.${sbOf(r)}" data-new>${esc(sbLab(k,sbOf(r)))}</a><h1 dir="auto">${esc(r.title)}</h1><p class="by"><bdi>${esc(r.authors)}</bdi></p><p class="meta">${[r.year,r.venue].filter(Boolean).map(x=>`<bdi>${esc(x)}</bdi> · `).join('')}${esc(lab(TYPE,r.type))}</p>${s?`<p class="sum" dir="auto">${esc(s)}</p>`:''}${r.abs?`<section class="abs"><h2>${esc(t('abs'))}</h2><p dir="auto">${esc(r.abs)}</p>${r.absBy==='lib'?`<small>${esc(t('absn'))}</small>`:''}</section>`:''}${relsec(r)}<div class="acts">${h?`<a class="btn main" href="${esc(h)}" target="_blank" rel="noopener">${esc(t('src'))}</a>`:''}${/^[\w.-]+$/.test(r.pdf||'')?`<a class="btn" href="/_blob/${esc(r.pdf)}" target="_blank" rel="noopener">${esc(t('open'))}</a>`:''}<button type="button" data-do="cite" ${d}>${esc(t('cite'))}</button>${db&&write!==false?`<button type="button" data-do="edit" ${d}>${esc(t('edit'))}</button><button type="button" data-do="del" ${d}${ask===r.id?' class="main"':''}>${esc(t(ask===r.id?'sure':'del'))}</button>`:''}</div></div>
 ${f?`<section class="band cov"><div class="in"><h2>${esc(t('covers'))}</h2>${f}<p>${esc(t('fnote'))}</p></div></section>`:''}</main>${rel.length?`<section class="in pg"><h2>${esc(t('also').replace('{s}',TOPIC[k][L]))}</h2><ul>${rel.map(item).join('')}</ul></section>`:''}`};
const list=()=>{const [v,x,y]=here();SB=v==='list'&&x&&y?y:'';for(const n of ['home','list','numbers','study'])$('v'+n).hidden=n!==v;
 for(const a of $('nav').children)a.toggleAttribute('aria-current',a.getAttribute('href')===({home:'#home',list:'#studies',numbers:'#numbers'})[v]);
 if(v==='list')$('f').value=x;({home:vhome,list:vlist,numbers:x=>{vnumbers(x);vmore()},study:vstudy})[v](x)};

/* charts on the numbers page: themes as bubbles, places, type, language; all counted from the rows the page holds */
Object.assign(T,{themes:['Themes in the library','المحاور في المكتبة','تەوەرەکانی کتێبخانەکە'],
thelp:['Each bubble is a theme. Its size is the number of studies that name it in their title or keywords, so one study can sit in several bubbles. Select a bubble to list its studies.','تمثّل كل فقاعة محورًا، ويعبّر حجمها عن عدد الدراسات التي تذكره في عناوينها أو كلماتها المفتاحية. لذا قد تندرج الدراسة الواحدة ضمن أكثر من محور. اختر فقاعة لعرض دراساتها.','هەر بازنەیەک نوێنەرایەتیی تەوەرێک دەکات. قەبارەکەی ژمارەی ئەو توێژینەوانە دەردەخات کە ناوی تەوەرەکە لە ناونیشان یان وشە سەرەکییەکانیاندا هاتووە. بۆیە توێژینەوەیەک دەکرێت لە چەند بازنەیەکدا بێت. بازنەیەک هەڵبژێرە بۆ بینینی توێژینەوەکانی.'],
byPlace:['Places studied most','أكثر الأماكن دراسةً','ئەو شوێنانەی زۆرترین توێژینەوەیان لەسەرە'],
pnote:['Counted from titles and keywords. A study can name more than one place.','محسوبة من العناوين والكلمات المفتاحية، وقد تذكر الدراسة أكثر من مكان.','لە ناونیشان و وشە سەرەکییەکانەوە ژمێردراوە. توێژینەوەیەک دەکرێت ناوی زیاتر لە شوێنێک بهێنێت.'],
byType:['Type of work','نوع العمل البحثي','جۆری بەرهەمی توێژینەوە'],byLang:['Language of the study','لغة الدراسة','زمانی توێژینەوە'],
lnote:['Taken from each summary. Studies whose summary names no other language are counted as English.','تُستخلص اللغة من ملخّص كل دراسة. وتُحتسب الدراسات التي لا يرد في ملخّصها ذكر لغة أخرى ضمن الدراسات باللغة الإنجليزية.','لە پوختەی هەر توێژینەوەیەکەوە دیاری دەکرێت. ئەو توێژینەوانەی لە پوختەکەیاندا ناوی هیچ زمانێکی تر نەهاتووە، بە ئینگلیزی دەژمێردرێن.'],
kS:['studies','دراسة','توێژینەوە'],kY:['years of publishing','سنوات من النشر','ساڵ لە بڵاوکردنەوە'],kV:['journals and publishers','مجلة وناشرًا','گۆڤار و بڵاوکەرەوە'],kT:['themes','محورًا','تەوەر'],
selN:['{n} studies on {s}','{n} دراسة عن {s}','{n} توێژینەوە لەسەر {s}'],shut:['Close list','أغلق القائمة','پێڕستەکە دابخە']});
const TH=[['heritage',/heritage|conservation|restor|preserv|کەلەپوور|التراث/,'Heritage and conservation','التراث وصونه','کەلەپوور و پاراستنی'],
['women',/\bwom[ae]n|gender|feminis|girls|\bmothers?\b|ژنان|المرأة/,'Women and gender','المرأة والنوع الاجتماعي','ژنان و جێندەر'],
['identity',/identity|nationalis|ناسنامە|الهوية/,'Identity and nationhood','الهوية والانتماء القومي','ناسنامە و نەتەوەبوون'],
['religion',/yazidi|yezidi|ezidi|ئێزدی|الإيزيد|religio|islam|christian|church|mosque|sufi|shrine|alevi|kaka|yarsan|zoroastr/,'Religion and Yazidis','الدين والإيزيديون','ئایین و ئێزدییەکان'],
['war',/genocid|anfal|halabja|ئەنفال|الأنفال|\bwar\b|violence|conflict|trauma|isis|chemical|memory|memorial/,'Genocide, war and memory','الإبادة الجماعية والحرب والذاكرة','جینۆساید، جەنگ و بیرەوەری'],
['urban',/urban|cities|neighbou?rhood|public space|streets?\b/,'Cities and urban space','المدن والفضاء الحضري','شارەکان و بۆشایی شار'],
['houses',/\bhous|dwelling|residential|courtyard|vernacular/,'Houses and dwellings','البيوت والمساكن','خانوو و شوێنەکانی نیشتەجێبوون'],
['citadel',/citadel|قەڵا|قلعة|old town|historic cent|bazaar|souq|bazar/,'Citadels, bazaars and old towns','القلاع والأسواق والمدن القديمة','قەڵا، بازاڕ و شارە کۆنەکان'],
['archaeology',/archaeolog|archeolog|neolithic|excavat|ancient|assyria|bronze age|شوێنەوار|\btell |prehistor/,'Archaeology','علم الآثار','شوێنەوارناسی'],
['climate',/climat|thermal|energy|sustainab|environment|daylight|ventilat|green space|landscape|\bwater\b/,'Climate, energy and environment','المناخ والطاقة والبيئة','کەشوهەوا، وزە و ژینگە'],
['education',/educat|school|student|universit|teach|curricul|قوتابخانە/,'Education and schools','التعليم والمدارس','پەروەردە و قوتابخانە'],
['poetry',/poet|poem|literat|novel|\bstor(y|ies)\b|folklore|folk tale|epic|شیعر/,'Poetry and literature','الشعر والأدب','شیعر و ئەدەب'],
['dialects',/dialect|kurmanji|sorani|hawrami|gorani|zazaki|grammar|morpholog|syntax|phonolog|\bverbs?\b|\bnouns?\b|linguist|lexic/,'Dialects and linguistics','اللهجات واللسانيات','شێوەزارەکان و زمانەوانی'],
['translation',/translat|bilingu|multilingu|language policy|code.switch|mother tongue/,'Translation and bilingualism','الترجمة وثنائية اللغة','وەرگێڕان و دووزمانی'],
['song',/dengb|song|singer|maqam|melod|music|instrument|گۆرانی|tembur|tanbur|lullab/,'Song and music','الغناء والموسيقى','گۆرانی و موزیک'],
['media',/\bmedia\b|film|cinema|television|\btv\b|radio|journalis|news/,'Media and film','الإعلام والسينما','میدیا و سینەما'],
['art',/painting|sculpt|visual art|artist|calligraph|پەیکەر|نحت|exhibition|gallery/,'Painting and sculpture','الرسم والنحت','نیگارکێشان و پەیکەرسازی'],
['craft',/pottery|ceramic|craft|فخار|metal|jewel|wood|copper|basket/,'Pottery and crafts','الفخار والحِرف','گۆزەگەری و پیشە دەستییەکان'],
['textile',/carpet|kilim|rug|textile|weav|dress|cloth|costume|embroider|garment|felt/,'Carpets, textiles and dress','السجاد والنسيج والأزياء','فەرش، ڕەخت و جلوبەرگ'],
['diaspora',/diaspora|migra|refugee|displac|exile|\bidps?\b/,'Migration and diaspora','الهجرة والشتات','کۆچ و دیاسپۆرا'],
['tourism',/touris|museum|مۆزەخانە|گەشتیاری|visitor/,'Tourism and museums','السياحة والمتاحف','گەشتیاری و مۆزەخانە'],
['history',/ottoman|safavid|mandate|emirate|history of|historical|19th|nineteenth|early twentieth/,'Ottoman era and history','العهد العثماني والتاريخ','سەردەمی عوسمانی و مێژوو'],
['politics',/politic|\bstates?\b|governance|autonomy|referendum|election|parliament|\bpkk\b|\bkdp\b|\bpuk\b|policy/,'Politics and the state','السياسة والدولة','سیاسەت و دەوڵەت'],
['family',/famil|marriage|kinship|tribe|tribal|honou?r|wedding|child/,'Family, tribe and marriage','الأسرة والعشيرة والزواج','خێزان، هۆز و هاوسەرگیری'],
['health',/health|mental|psycholog|medic|disease|wellbeing|well-being|covid/,'Health and wellbeing','الصحة والرفاه','تەندروستی و خۆشگوزەرانی'],
['economy',/econom|\boil\b|labou?r|employ|market|trade|agricultur|farm|livelihood/,'Economy and work','الاقتصاد والعمل','ئابووری و کار'],
['rural',/rural|village|mountain|hawraman|هەورامان|nomad|pastoral/,'Villages and mountains','القرى والجبال','گوند و چیا'],
['food',/\bfood|cuisine|bread|everyday|daily life/,'Food and everyday life','الطعام والحياة اليومية','خواردن و ژیانی ڕۆژانە'],
['theatre',/theat|شانۆ|drama|dance|newroz|festival|performer/,'Theatre, dance and festivals','المسرح والرقص والمهرجانات','شانۆ، سەما و فیستیڤاڵ'],
['ornament',/graphic|typograph|logo|poster|interior|furnitur|product design|ornament|motif/,'Graphic design and ornament','التصميم الغرافيكي والزخرفة','دیزاینی گرافیک و نەخشسازی']];
const PLC=[['Erbil','أربيل','هەولێر',/erbil|arbil|hawler|hewl[eê]r|هەولێر|أربيل|اربيل/],['Sulaymaniyah','السليمانية','سلێمانی',/sula[iy]m|slemani|silêman|سلێمانی|السليمانية/],
['Duhok','دهوك','دهۆک',/duhok|dohuk|dihok|دهۆک|دهوك/],['Halabja','حلبجة','هەڵەبجە',/halabja|helebce|هەڵەبجە|حلبجة/],['Kirkuk','كركوك','کەرکووک',/kirkuk|kerkuk|کەرکووک|كركوك/],
['Sanandaj','سنندج','سنە',/sanandaj|senneh|سنە|سنندج/],['Hawraman','هورامان','هەورامان',/hawraman|hewraman|هەورامان|هورامان/],['Akre','عقرة','ئاکرێ',/\bakre|aqrah|ئاکرێ|عقرة/],
['Koya','كويسنجق','کۆیە',/\bkoya|koysinjaq|کۆیە|كويه/],['Zakho','زاخو','زاخۆ',/zakho|zaxo|زاخۆ|زاخو/],['Diyarbakır','ديار بكر','ئامەد',/diyarbak|\bamed\b|ئامەد|ديار ?بكر/],
['Shingal','سنجار','شنگال',/sinjar|shingal|şengal|شنگال|سنجار/],['Mahabad','مهاباد','مەهاباد',/mahabad|مهاباد|مەهاباد/],['Kermanshah','كرمانشاه','کرماشان',/kermanshah|kirmashan|کرماشان|كرمانشاه|کرمانشاه/],
['Rawanduz','راوندوز','ڕەواندز',/rawand[uo]z|rewandiz|ڕەواندز|راوندوز/],['Amedi','العمادية','ئامێدی',/amedi|amadiya|ئامێدی|العمادية/]];
const LANG={English:['English','الإنجليزية','ئینگلیزی'],Kurdish:['Kurdish','الكردية','کوردی'],Arabic:['Arabic','العربية','عەرەبی'],Persian:['Persian','الفارسية','فارسی'],Turkish:['Turkish','التركية','تورکی'],French:['French','الفرنسية','فەڕەنسی'],German:['German','الألمانية','ئەڵمانی'],Spanish:['Spanish','الإسبانية','ئیسپانی'],Korean:['Korean','الكورية','کۆری'],Russian:['Russian','الروسية','ڕووسی']};
let bsel='',bmemo={k:''};
const tt=r=>(r.title+' '+(r.keys||'')).toLowerCase();
const inTh=(r,i)=>TH[i][1].test(tt(r));
const hbars=(a,lb)=>{const m=Math.max(1,...a.map(x=>x[1]));return a.map(([k,n])=>`<div class="bar"><span>${esc(lb(k))}</span><span class="trk"><i style="width:${(n/m*84).toFixed(1)}%"></i>${num(n)}</span></div>`).join('')};
const pack=(cs,wy)=>{const G=3,P=[];const ok=(x,y,r)=>P.every(p=>Math.hypot(p.x-x,p.y-y)>=p.r+r+G-0.01);
 for(const c of cs){if(!P.length){c.x=0;c.y=0;P.push(c);continue}let best=[0,0],bd=Infinity;
  const tp=(x,y)=>{const d=x*x+y*y*wy;if(d<bd&&ok(x,y,c.r)){bd=d;best=[x,y]}};
  for(const a of P){for(let k=0;k<16;k++){const q=k/16*2*Math.PI,s=a.r+c.r+G;tp(a.x+s*Math.cos(q),a.y+s*Math.sin(q))}
   for(const b of P){if(a===b)continue;const ra=a.r+c.r+G,rb=b.r+c.r+G,dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(!d||d>ra+rb||d<Math.abs(ra-rb))continue;
    const l=(ra*ra-rb*rb+d*d)/(2*d),hh=Math.sqrt(Math.max(0,ra*ra-l*l)),mx=a.x+dx*l/d,my=a.y+dy*l/d;tp(mx+hh*dy/d,my-hh*dx/d);tp(mx-hh*dy/d,my+hh*dx/d)}}
  c.x=best[0];c.y=best[1];P.push(c)}return P};
const wrap=(s,r)=>{for(let f=Math.min(19,Math.max(12,r/3.6));f>=8;f-=1){const mw=1.62*r,cw=f*.56,ws=s.split(' '),ln=[];let cur='';
  for(const w of ws){const nx=cur?cur+' '+w:w;if(nx.length*cw<=mw)cur=nx;else{if(cur)ln.push(cur);cur=w}}if(cur)ln.push(cur);
  if(ln.length<=3&&ln.every(x=>x.length*cw<=mw)&&(ln.length+1)*f*1.15<=1.75*r)return [f,ln]}return [12,[]]};
const vbub=th=>{const box=$('bub'),wide=(box.clientWidth||900)>620,key=th.map(x=>x[1]).join()+wide;
 if(bmemo.k!==key){const mx=Math.max(1,...th.map(x=>x[1])),R=wide?105:88;bmemo={k:key,P:pack(th.filter(x=>x[1]).map(([i,n])=>({i,n,r:Math.max(wide?32:36,R*Math.sqrt(n/mx))})).sort((a,b)=>b.r-a.r),wide?1.9:.12)}}
 const P=bmemo.P;if(!P.length){box.innerHTML='';return}const x0=Math.min(...P.map(p=>p.x-p.r))-6,x1=Math.max(...P.map(p=>p.x+p.r))+6,y0=Math.min(...P.map(p=>p.y-p.r))-6,y1=Math.max(...P.map(p=>p.y+p.r))+6;
 box.innerHTML=`<svg viewBox="${x0.toFixed(0)} ${y0.toFixed(0)} ${(x1-x0).toFixed(0)} ${(y1-y0).toFixed(0)}" role="group" aria-label="${esc(t('themes'))}">${P.map(p=>{const nm=TH[p.i][2+L],[f,ln]=wrap(nm,p.r),k=TH[p.i][0],h=(ln.length+1)*f*1.15,y=p.y-h/2+f*.95;
  return `<g tabindex="0" role="button" data-th="${k}" aria-pressed="${bsel===k}" aria-label="${esc(nm)}: ${num(p.n)}"><title>${esc(nm)}: ${num(p.n)}</title><circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${p.r.toFixed(1)}"/><text text-anchor="middle" font-size="${f}">${ln.map((s,j)=>`<tspan x="${p.x.toFixed(1)}" y="${(y+j*f*1.15).toFixed(1)}">${esc(s)}</tspan>`).join('')}<tspan class="c" x="${p.x.toFixed(1)}" y="${(ln.length?y+ln.length*f*1.15:p.y+f*.35).toFixed(1)}" font-size="${(f*1.15).toFixed(1)}">${num(p.n)}</tspan></text></g>`}).join('')}</svg>`;
 const i=TH.findIndex(x=>x[0]===bsel);if(i<0){$('bsel').innerHTML='';return}
 const m=rows.filter(r=>inTh(r,i)).sort(newer);
 $('bsel').innerHTML=`<div class="bh"><h3>${esc(t('selN').replace('{n}',num(m.length)).replace('{s}',TH[i][2+L]))}</h3><button type="button" id="bclose">${esc(t('shut'))}</button></div><ul>${m.map(item).join('')}</ul>`};
const vmore=()=>{if(!rows.length)return;
 const th=TH.map((x,i)=>[i,rows.filter(r=>inTh(r,i)).length]);
 const ys=rows.map(r=>+r.year).filter(Boolean),vs=new Set(rows.map(r=>String(r.venue||'').replace(/\s*\d.*$/,'').replace(/[\s,.;:]+$/,'').toLowerCase()).filter(Boolean));
 $('kpi').innerHTML=[[rows.length,'kS'],[ys.length?Math.max(...ys)-Math.min(...ys)+1:0,'kY'],[vs.size,'kV'],[th.filter(x=>x[1]).length,'kT']].map(([n,k])=>`<div><b>${num(n)}</b><span>${esc(t(k))}</span></div>`).join('');
 vbub(th);
 $('places').innerHTML=hbars(PLC.map((p,i)=>[i,rows.filter(r=>p[3].test(tt(r))).length]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).slice(0,10),i=>PLC[i][L]);
 const ty={};for(const r of rows){const k=Object.hasOwn(TYPE,r.type)?r.type:'other';ty[k]=(ty[k]||0)+1}
 $('types').innerHTML=hbars(Object.entries(ty).sort((a,b)=>b[1]-a[1]),k=>TYPE[k][L]);
 const lg={};for(const r of rows){const k=(/Written in ([A-Z][a-z]+)/.exec(r.summary||'')||[0,'English'])[1];lg[k]=(lg[k]||0)+1}
 $('langsc').innerHTML=hbars(Object.entries(lg).sort((a,b)=>b[1]-a[1]),k=>(LANG[k]||[k,k,k])[L]);
 const rc={A:0,B:0,C:0,'':0};for(const r of rows)rc[rlv(r)]++;const rm=Math.max(1,...Object.values(rc));
 $('relc').innerHTML=['A','B','C',''].map(k=>`<a class="bar" href="#studies" data-new data-rel="${k||'_'}"><span>${rbadge({rel:{l:k}})}</span><span class="trk"><i style="width:${(rc[k]/rm*84).toFixed(1)}%"></i>${num(rc[k])}</span></a>`).join('');
 $('topc').innerHTML=[...rows].sort((a,b)=>cites(b)-cites(a)).slice(0,5).map(item).join('')};
const bpick=g=>{const k=g.dataset.th;bsel=bsel===k?'':k;vmore();if(bsel)$('bsel').scrollIntoView({behavior:'smooth',block:'nearest'})};
$('bub').addEventListener('click',e=>{const g=e.target.closest('g[data-th]');if(g)bpick(g)});
$('bub').addEventListener('keydown',e=>{const g=e.target.closest('g[data-th]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();bpick(g);$('bub').querySelector(`g[data-th="${g.dataset.th}"]`)?.focus()}});
$('bsel').addEventListener('click',e=>{if(e.target.id==='bclose'){const k=bsel;bsel='';vmore();$('bub').querySelector(`g[data-th="${k}"]`)?.focus()}});
let rsz=0;addEventListener('resize',()=>{clearTimeout(rsz);rsz=setTimeout(()=>{if(!$('vnumbers').hidden&&rows.length)vbub(TH.map((x,i)=>[i,rows.filter(r=>inTh(r,i)).length]))},200)});
const read=()=>Object.fromEntries(F.map(k=>[k,$('i-'+k).value.trim()]));
const form=r=>{cur=r||null;up=null;let v=r;if(!r)try{v=JSON.parse(mem.get('krl-draft'))}catch{}
 v=v||{};$('form').reset();for(const k of F)$('i-'+k).value=v[k]||{topic:'architecture',type:'article'}[k]||'';
 $('dt').textContent=t(r?'edit':'add');$('save').textContent=t('save');$('err').hidden=true;$('pbox').hidden=!assets;$('dlg').showModal()};
const bad=m=>{$('err').textContent=m;$('err').hidden=false};
const lang=()=>{const h=document.documentElement;h.lang=['en','ar','ckb'][L];h.dir=L?'rtl':'ltr';
 for(const e of document.querySelectorAll('[data-t]'))e.textContent=t(e.dataset.t);
 for(const b of $('langs').children)b.setAttribute('aria-pressed',String(+b.dataset.l===L));
 for(const [i,m,a] of [['f',TOPIC,1],['so',SORT],['i-topic',TOPIC],['i-type',TYPE]]){const v=$(i).value;$(i).innerHTML=opts(m,a);if(v)$(i).value=v}
 {const v=$('rf').value;$('rf').innerHTML=`<option value="">${esc(t('rall'))}</option>`+['A','B','C','_'].map(k=>`<option value="${k}">${esc(RL[k==='_'?'':k][L])}</option>`).join('');$('rf').value=v}
 list()};
$('langs').addEventListener('click',e=>{const b=e.target.closest('button');if(b){L=+b.dataset.l;mem.set('krl-lang',L);lang()}});
addEventListener('scroll',()=>{if(location.hash===at0)pos[at0]=scrollY},{passive:true});at0=location.hash;
addEventListener('click',e=>{const a=e.target.closest?.('a[href^="#"]');if(!a)return;fwd=true;if('new' in a.dataset){$('q').value='';shown=PER;if(a.getAttribute('href')===location.hash)list()}if(a.getAttribute('href')===location.hash){fwd=false;scrollTo(0,0)}});
addEventListener('hashchange',()=>{const was=$('vlist').hidden;ask=null;at0=location.hash;list();if(was||$('vlist').hidden)scrollTo(0,fwd?0:pos[at0]||0);fwd=false});
$('hs').addEventListener('submit',e=>{e.preventDefault();$('q').value=$('hq').value;shown=PER;fwd=true;location.hash='studies'});
for(const i of ['q','so','rf'])$(i).addEventListener('input',()=>{shown=PER;list()});
$('relc').addEventListener('click',e=>{const a=e.target.closest('a[data-rel]');if(a){$('rf').value=a.dataset.rel;$('f').value='';shown=PER}});
$('f').addEventListener('input',()=>{shown=PER;location.hash=$('f').value?'subject-'+$('f').value:'studies'});
$('more').addEventListener('click',()=>{const n=shown;shown+=PER;list();$('list').children[n]?.firstChild.focus({preventScroll:true})});
$('add').addEventListener('click',()=>form());$('no').addEventListener('click',()=>$('dlg').close());
$('form').addEventListener('input',()=>{if(!cur)mem.set('krl-draft',JSON.stringify(read()))});
$('form').addEventListener('submit',async e=>{e.preventDefault();$('err').hidden=true;const v=read(),file=$('i-pdf').files[0];
 v.url=v.url.replace(/^(https?:\/\/(dx\.)?doi\.org\/|doi:\s*)/i,'');v.year=v.year.replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776);
 if(!v.title||!v.authors)return bad(t('eReq'));if(v.year&&!/^[12]\d{3}$/.test(v.year))return bad(t('eYear'));if(v.url&&!href(v))return bad(t('eUrl'));
 if(file&&(file.type!=='application/pdf'||file.size>32*1048576||!$('i-ok').checked))return bad(t('ePdf'));
 if(!db)return bad(t('off'));
 const was=cur,b=$('save');b.disabled=true;b.textContent=t('saving');
 try{if(file&&up?.file!==file)up={file,id:(await assets.upload(file)).id};
  const doc={...v,createdAt:was?.createdAt||Date.now(),updatedAt:Date.now()},pdf=file?up.id:was?.pdf;if(pdf)doc.pdf=pdf;if(was?.absBy&&v.abs===was.abs)doc.absBy=was.absBy;if(was?.fig)doc.fig=was.fig;
  await db.doc('research/'+(was?.id||'r'+Date.now().toString(36)+Math.random().toString(36).slice(2,7))).set(doc);
  if(file&&was?.pdf)assets.delete(was.pdf).catch(()=>{});
  if(!was)mem.set('krl-draft',null);$('dlg').close()
 }catch(x){bad(x?.code==='unsupported_type'?x.message:t('fail'))}
 b.disabled=false;b.textContent=t('save')});
$('vstudy').addEventListener('click',async e=>{const b=e.target.closest('[data-do]');if(!b)return;const r=rows.find(r=>r.id===b.dataset.id),a=b.dataset.do;if(!r)return;
 if(a==='cite'){try{await navigator.clipboard.writeText(`${r.authors} (${r.year||'n.d.'}). ${r.title}.${r.venue?' '+r.venue+'.':''} ${href(r)}`.trim());b.textContent=t('ok')}catch{b.textContent=t('nocopy')}setTimeout(()=>{b.textContent=t('cite')},2000)}
 if(a==='edit')form(r);
 if(a==='del'){if(ask!==r.id){ask=r.id;list();setTimeout(()=>{if(ask===r.id){ask=null;list()}},6000);return}
  ask=null;b.disabled=true;try{const o=db.doc('research/'+r.id);await(base.some(x=>x.id===r.id)?o.set({gone:true,updatedAt:Date.now()}):o.delete());fwd=true;location.hash='studies';if(r.pdf&&assets)assets.delete(r.pdf).catch(()=>{})}catch{list()}}});
/* kilim */
const C=['#1c2f73','#f3b72f','#fff6e6','#9c1a26','#2d7a72','#1e1216'],W=61,H=72;
const at=(x,y)=>{const ex=Math.min(x,60-x);if(ex<1||ex===7)return C[5];if(ex<7){const k=Math.abs(y%10-5);return ex-1<k?C[2]:C[1]}
 const dx=Math.abs(x-30),my=y%38,dy=Math.abs(my-19),d=dx+Math.floor(dy/2)*2;
 if(d<3)return C[1];if(d<6)return C[3];if(d<8)return C[2];if(d<13)return (dx+dy)%4<2?C[0]:C[4];if(d<15)return C[1];if(d<19)return C[3];if(d<21)return C[2];
 const g=Math.abs(dx-19)+Math.min(my,38-my);return g<2?C[1]:g<4?C[2]:g<6?C[4]:C[0]};
let p='';for(let y=0;y<H;y++)for(let x=0;x<W;){const c=at(x,y);let n=x+1;while(n<W&&at(n,y)===c)n++;p+=`<path fill="${c}" d="M${x} ${y}h${n-x}v1.04h${x-n}z"/>`;x=n}
for(let i=0;i<31;i++)p+=`<path d="M${i*2+.5} ${H}v4.4" stroke="${C[2]}" stroke-width=".6"/>`;
$('rug').setAttribute('viewBox',`0 0 ${W} ${H+5}`);$('rug').innerHTML=p;
lang();
let base=[],docs=[];
const merge=()=>{const m=new Map(base.map(r=>[r.id,r]));for(const r of docs)m.set(r.id,{...m.get(r.id),...r});
 rows=[...m.values()].filter(r=>!r.gone).map(r=>({...r,_f:pfig(r.fig),_s:norm([r.title,r.authors,r.venue,r.year,r.keys,r.summary,r.ar,r.ku,r.abs,...(Object.hasOwn(TOPIC,r.topic)?TOPIC[r.topic]:[])].join(' '))}));list()};
const start=async()=>{const use=n=>window.claude?.use?window.claude.use(n).catch(()=>null):Promise.resolve(null);
 const late=setTimeout(()=>{state='off';list()},10000);
 use('user').then(async u=>{if(u){write=await u.can('data.write');$('add').hidden=write===false;list()}}).catch(()=>{});
 use('assets').then(a=>{assets=a;$('pbox').hidden=!a});
 db=await use('db');if(!db){clearTimeout(late);state='off';return list()}
 db.collection('research').onSnapshot(s=>{docs=s.docs.map(d=>({...d.data(),id:d.id}));if(!s.metadata.fromCache){clearTimeout(late);state='ready'}merge()},()=>{clearTimeout(late);state='off';list()})};
/* studies.json holds the collection; the database holds what people add, change or remove, and wins */
fetch(KRL_DATA).then(r=>r.ok?r.json():[]).then(a=>{if(Array.isArray(a)){base=a;merge()}}).catch(()=>{});
start();
}
