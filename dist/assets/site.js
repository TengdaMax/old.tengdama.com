(() => {
 'use strict';
 const $ = (s,el=document) => el.querySelector(s);
 const $$ = (s,el=document) => [...el.querySelectorAll(s)];
 const root=document.body.dataset.root, mode=document.body.dataset.page;
 const local=location.protocol==='file:';
 const path=p=>root+p+(local?'index.html':'');
 const current=new URL(location.href);
 const toPost=id=>path('posts/'+id+'/');
 function repairLinks(){
   if(!local)return;
   for(const a of $$('a[href]')){
     const h=a.getAttribute('href');
     if(!h.startsWith('.')) continue;
     const url=new URL(h,location.href);
     if(url.pathname.endsWith('/')){url.pathname+='index.html';a.href=url.href;}
   }
 }
 repairLinks();
 let idxTask;
 function loadJS(name){
   return new Promise((ok,fail)=>{
     const script=document.createElement('script');
     script.src=root+'assets/'+name+'.js';
     script.onload=ok;
     script.onerror=()=>{script.remove();fail(new Error('加载失败'))};
     document.head.append(script);
   });
 }
 async function getIndex(){
   if(window.notebookIndex)return window.notebookIndex;
   if(!idxTask)idxTask=loadJS('index').catch(err=>{idxTask=null;throw err});
   await idxTask;
   return window.notebookIndex;
 }
 const theme=$('.theme');
 function setMode(dark){
   const label=dark?'切换到浅色模式':'切换到深色模式';
   document.documentElement.dataset.theme=dark?'dark':'light';
   theme.setAttribute('aria-label',label);theme.title=label;
 }
 setMode(document.documentElement.dataset.theme==='dark');
 theme.addEventListener('click',()=>{
   setMode(document.documentElement.dataset.theme!=='dark');
   try{localStorage.setItem('notebook:theme',document.documentElement.dataset.theme)}catch{}
 });
 const dialog=$('#search'), input=$('#query'), state=$('#query-state'), results=$('#matches'), include=$('#include');
 function node(tag,cls,text){
   const el=document.createElement(tag);
   if(cls)el.className=cls;
   if(text!==undefined)el.textContent=text;
   return el;
 }
 function openSearch(){
   if(!dialog.open)dialog.showModal();
   input.focus();input.select();refresh();
 }
 $('.find-open').addEventListener('click',openSearch);
 $('.close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{
   if(e.target!==dialog)return;
   const rect=dialog.getBoundingClientRect();
   if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close();
 });
 document.addEventListener('keydown',e=>{
   if(e.isComposing||e.altKey)return;
   if((e.key==='/'&&!dialog.open&&!/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))||
      ((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k')){
      e.preventDefault();openSearch();
   }
 });
 dialog.addEventListener('keydown',e=>{
   if(e.isComposing||e.keyCode===229)return;
   if(e.key==='Enter'&&e.target===input&&$('.hit',results)){
     e.preventDefault();$('.hit',results).click();
   }
   if((e.key==='ArrowDown'||e.key==='ArrowUp')&&(e.target===input||e.target.classList.contains('hit'))){
     const els=[input,...$$('.hit',results)];
     e.preventDefault();els[Math.min(els.length-1,Math.max(0,els.indexOf(e.target)+(e.key==='ArrowDown'?1:-1)))].focus();
   }
 });
 const texts=Object.create(null),normalized=Object.create(null);
 let fullTask,job=0,debounce;
 window.notebookBody=part=>{
   for(const [key,v] of Object.entries(part)){
     texts[key]=v;normalized[key]=v.toLowerCase();
   }
 };
 function fullIndex(n){
   if(!fullTask)fullTask=Promise.all(Array.from({length:n},(_,i)=>loadJS('body-'+i))).catch(err=>{fullTask=null;throw err});
   return fullTask;
 }
 function highlight(parent,text,terms){
   const lower=text.toLowerCase();
   let start=0;
   for(let pass=0;pass<12;pass++){
     let pos=-1,seen=0;
     for(const term of terms){
       const at=lower.indexOf(term,start);
       if(at>=0&&(pos<0||at<pos)){pos=at;seen=term.length;}
     }
     if(pos<0)break;
     parent.append(text.slice(start,pos),node('mark','',text.slice(pos,pos+seen)));
     start=pos+seen;
   }
   parent.append(text.slice(start));
 }
 async function refresh(){
   const j=++job, query=input.value.trim().toLowerCase();
   const terms=query.split(/\s+/).filter(Boolean);
   const isFull=!!(include.checked&&terms.length);
   results.replaceChildren();results.scrollTop=0;
   state.textContent='正在加载目录…';
   try{
     const {items,labels,parts}=await getIndex();
     if(j!==job)return;
     if(isFull){
       state.textContent='正在加载正文索引…';
       await fullIndex(parts);
       if(j!==job)return;
     }
     const first=[],other=[];
     for(const rec of items){
       const [id,date,title,topic]=rec;
       const meta=(title+' '+date+' '+labels[topic]).toLowerCase();
       const missing=terms.filter(q=>!meta.includes(q));
       if(missing.length===0)first.push([rec,'']);
       else if(isFull&&missing.every(q=>normalized[id]?.includes(q)))other.push([rec,missing[0]]);
     }
     const matches=terms.length?first.concat(other):first.slice(0,6);
     state.textContent=!terms.length?'最近的文章':matches.length?'找到 '+matches.length.toLocaleString('zh-CN')+' 篇文章':'没有找到匹配的文章';
     let shown=0;
     const more=node('button','more','显示更多结果');
     function appendMatches(){
       more.remove();
       const batch=matches.slice(shown,shown+30);
       for(const [[id,date,title,topic],bodyTerm] of batch){
         const link=node('a','hit');link.href=toPost(id);
         const label=node('strong');
         highlight(label,title,terms);
         link.append(label,node('span','',date+' · '+labels[topic]));
         if(bodyTerm){
           const s=texts[id],at=normalized[id].indexOf(bodyTerm),sub=node('small');
           highlight(sub,(at>24?'…':'')+s.slice(Math.max(0,at-24),at+58)+(s.length>at+58?'…':''),terms);
           link.append(sub);
         }
         results.append(link);
       }
       shown+=batch.length;
       if(shown<matches.length)results.append(more);
     }
     more.addEventListener('click',appendMatches);appendMatches();
   }catch{if(j===job)state.textContent='索引加载失败，请重试或浏览归档'}
 }
 input.addEventListener('input',()=>{job++;clearTimeout(debounce);debounce=setTimeout(refresh,130)});
 include.addEventListener('change',refresh);
 if(mode==='home'){
   const old=current.searchParams.get('p');
   if(old&&/^\d{1,8}$/.test(old))getIndex().then(index=>{
     if(index.items.some(r=>String(r[0])===old))location.replace(toPost(old));
   }).catch(()=>{});
   const list=$('#entries'),pager=$('#page-nav'),heading=$('#feed-title'),sort=$('#sort'),mobile=$('#mobile-filter');
   const tpl=$('.entry',list).cloneNode(true);
   const row=([id,date,title,topic,desc,read],labels)=>{
     const el=tpl.cloneNode(true),link=$('h3 a',el),time=$('time',el),tag=$('.tag',el);
     link.href=toPost(id);link.textContent=title;
     $('p',el).textContent=desc;time.textContent=date;time.dateTime=date;
     tag.href=path('')+'?topic='+topic+'#notes';tag.textContent=labels[topic];
     $('.metadata',el).lastChild.textContent='约 '+read+' 分钟';
     return el;
   };
   let currentState={};
   function address(s){
     const params=new URLSearchParams();
     if(s.topic)params.set('topic',s.topic);
     if(s.year)params.set('year',s.year);
     if(s.asc)params.set('sort','asc');
     if(s.page>1)params.set('page',s.page);
     const qs=params.toString();return path('')+(qs?'?'+qs:'')+'#notes';
   }
   function go(s){
     const dest=address(s);const next=new URL(dest,location.href);
     try{history.pushState(null,'',next.href)}catch{location.href=dest;return}
     paint(true);
   }
   const simpleClick=e=>!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.shiftKey&&e.button===0;
   async function paint(scroll){
     let idx;
     try{idx=await getIndex()}catch{return}
     let {items,labels}=idx;
     const params=new URLSearchParams(location.search);
     const topic=Object.hasOwn(labels,params.get('topic'))?params.get('topic'):'';
     const year=items.some(r=>r[1].slice(0,4)===params.get('year'))?params.get('year'):'';
     const asc=params.get('sort')==='asc';
     let filtered=items.filter(r=>(!topic||r[3]===topic)&&(!year||r[1].slice(0,4)===year));
     if(asc)filtered.reverse();
     const size=12,pages=Math.ceil(filtered.length/size)||1;
     const page=Math.min(Math.max(parseInt(params.get('page'),10)||1,1),pages);
     currentState={topic,year,page,asc};
     sort.value=asc?'asc':'desc';
     mobile.value=topic?'topic='+topic:year?'year='+year:'';
     heading.textContent=topic?labels[topic]:(year?year+' 年':(asc||page>1?'全部文章':'最新文章'));
     if(topic||year||asc||page>1)heading.append(node('span','',filtered.length.toLocaleString('zh-CN')+' 篇'));
     for(const a of $$('.pick')){
       const match=(a.dataset.topic==='all'?!topic&&!year:a.dataset.topic===topic||a.dataset.year===year);
       a.classList.toggle('is-on',match);
       if(match)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');
     }
     list.replaceChildren(...filtered.slice((page-1)*size,page*size).map(item=>row(item,labels)));
     if(!filtered.length)list.append(node('p','empty','这个年份没有符合条件的文章。'));
     pager.replaceChildren();
     function pageLink(n,caption){
       const link=node('a','',String(caption||n));link.href=address({...currentState,page:n});
       if(!caption)link.setAttribute('aria-label','第 '+n+' 页');
       if(n===page)link.setAttribute('aria-current','page');
       link.addEventListener('click',e=>{if(simpleClick(e)){e.preventDefault();go({...currentState,page:n})}});
       pager.append(link);
     }
     if(page>1)pageLink(page-1,'上一页');
     let prev=0;
     const span=window.innerWidth<=500?0:1;
     if(pages>1)for(let n=1;n<=pages;n++){
       if(n!==1&&n!==pages&&Math.abs(page-n)>span)continue;
       if(n-prev>1)pager.append(node('span','','…'));
       pageLink(n);prev=n;
     }
     if(page<pages)pageLink(page+1,'下一页');
     if(scroll)$('#notes').scrollIntoView({block:'start'});
   }
   for(const a of $$('.pick'))a.addEventListener('click',e=>{
     if(!simpleClick(e))return;e.preventDefault();
     go({topic:a.dataset.topic==='all'?'':a.dataset.topic,year:a.dataset.year,asc:currentState.asc});
   });
   list.addEventListener('click',e=>{
     if(!simpleClick(e)||!e.target.matches('.tag'))return;
     e.preventDefault();go({topic:new URL(e.target.href).searchParams.get('topic'),asc:currentState.asc});
   });
   sort.addEventListener('change',()=>go({...currentState,page:1,asc:sort.value==='asc'}));
   mobile.addEventListener('change',()=>go({...Object.fromEntries(new URLSearchParams(mobile.value)),asc:currentState.asc}));
   addEventListener('popstate',()=>paint(false));
   paint(location.hash==='#notes');
 }
 if(mode==='article'){
   for(const pre of $$('.prose pre')){
     const wrapper=node('div','prebox');pre.before(wrapper);wrapper.append(pre);
     const copy=node('button','copy');
     copy.type='button';copy.title='复制代码';copy.setAttribute('aria-label','复制代码');
     copy.innerHTML='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4a1.4 1.4 0 0 0-1.4-1.4H4A1.4 1.4 0 0 0 2.6 4v9.6A1.4 1.4 0 0 0 4 15h1"/></svg>';
     const original=copy.innerHTML;let timer;
     copy.addEventListener('click',async()=>{
       try{await navigator.clipboard.writeText(pre.textContent);copy.textContent='已复制';}
       catch{const r=document.createRange();r.selectNodeContents(pre);window.getSelection().removeAllRanges();window.getSelection().addRange(r);copy.textContent='已选中';}
       clearTimeout(timer);timer=setTimeout(()=>copy.innerHTML=original,1500);
     });
     wrapper.append(copy);
   }
   const toc=$$('.contents a[href^="#"]');
   if(toc.length&&'IntersectionObserver'in window){
     const view=new IntersectionObserver(changes=>{
       for(const c of changes)if(c.isIntersecting){
         for(const a of toc)a.classList.toggle('viewing',a.hash==='#'+c.target.id);
       }
     },{rootMargin:'0% 0% -75% 0%'});
     toc.forEach(a=>{const section=document.getElementById(a.hash.slice(1));if(section)view.observe(section)});
   }
 }
 if(mode==='archive'&&location.hash.startsWith('#m')){
   const detail=document.getElementById(location.hash.slice(1));if(detail&&detail.tagName==='DETAILS')detail.open=true;
 }
})();
