{
const W=1280,H=720;
const $=s=>document.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const uid=()=>Math.random().toString(36).slice(2,10);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clone=o=>JSON.parse(JSON.stringify(o));
const RM=matchMedia('(prefers-reduced-motion: reduce)');
const isTyping=t=>!!t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
const okId=s=>typeof s==='string'&&/^[\w-]{1,40}$/.test(s);

const IC={
 undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-4"/>',redo:'<path d="m15 14 5-5-5-5"/><path d="M20 9H9a5 5 0 0 0 0 10h4"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',text:'<path d="M5 7V5h14v2M12 5v14M9 19h6"/>',
 shape:'<rect x="3" y="3" width="10" height="10" rx="1"/><circle cx="16.5" cy="16.5" r="4.5"/>',
 image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m21 16-5-5-8 9"/>',
 table:'<rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M3 10h18M3 15h18M10 4v16"/>',
 theme:'<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.9 1.3-1.8-.4-1.1.3-2.2 1.5-2.2H17a4 4 0 0 0 4-4c0-5.5-4-10-9-10z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10.5" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>',
 master:'<path d="m12 3 9 5-9 5-9-5 9-5z"/><path d="m3 13 9 5 9-5"/>',
 play:'<path d="M7 4.5v15l12-7.5z" fill="currentColor" stroke="none"/>',
 pres:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4M7 8h6M7 11h4"/>',
 file:'<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5"/>',
 props:'<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
 pen:'<path d="m4 20 4-1 11-11-3-3L5 16l-1 4z"/><path d="m14 7 3 3"/>',
 laser:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
 eraser:'<path d="M8 20h12"/><path d="m4.5 14.5 9-9a2 2 0 0 1 2.8 0l2.2 2.2a2 2 0 0 1 0 2.8L11 18H8z"/>',
 x:'<path d="M6 6l12 12M18 6 6 18"/>',prev:'<path d="m15 5-7 7 7 7"/>',next:'<path d="m9 5 7 7-7 7"/>',
 more:'<circle cx="5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="19" cy="12" r="1.3" fill="currentColor"/>',
 copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
 trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
 black:'<rect x="3" y="5" width="18" height="13" rx="1.5" fill="currentColor"/>',
 alL:'<path d="M4 3v18M8 7h12M8 15h7"/>',alC:'<path d="M12 3v18M6 7h12M8 15h8"/>',alR:'<path d="M20 3v18M4 7h12M9 15h7"/>',
 alT:'<path d="M3 4h18M7 8v12M15 8v7"/>',alM:'<path d="M3 12h18M7 6v12M15 8v8"/>',alB:'<path d="M3 20h18M7 4v12M15 9v7"/>',
 tL:'<path d="M4 6h16M4 10h10M4 14h16M4 18h10"/>',tC:'<path d="M4 6h16M7 10h10M4 14h16M7 18h10"/>',tR:'<path d="M4 6h16M10 10h10M4 14h16M10 18h10"/>',
 folder:'<path d="M3 6h6l2 2h10v11H3z"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',down:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
 upl:'<path d="M12 20V9M7 14l5-5 5 5M5 4h14"/>',key:'<rect x="2" y="7" width="20" height="10" rx="2"/><path d="M6 11h1M10 11h1M14 11h1M18 11h0M7 14h10"/>',
 screen:'<rect x="3" y="4" width="18" height="13" rx="1.5"/><path d="M9 20h6"/>',zin:'<path d="M5 12h14M12 5v14"/>',zout:'<path d="M5 12h14"/>',
 fit:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
 s_rect:'<rect x="4" y="6" width="16" height="12"/>',s_round:'<rect x="4" y="6" width="16" height="12" rx="3.5"/>',s_ellipse:'<circle cx="12" cy="12" r="8"/>',
 s_tri:'<path d="M12 4l9 16H3z"/>',s_arrow:'<path d="M3 9h10V5l8 7-8 7v-4H3z"/>',
 s_star:'<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z"/>',s_line:'<path d="M4 12h16"/>',s_aline:'<path d="M4 12h15M14 7l5 5-5 5"/>'
};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[n]||''}</svg>`;

const FONTS={
 pretendard:{n:'프리텐다드',css:"'Pretendard Variable',Pretendard,'Apple SD Gothic Neo','Malgun Gothic',sans-serif"},
 inter:{n:'Inter Tight',css:"'Inter Tight','Pretendard Variable',Pretendard,sans-serif"},
 serif:{n:'노토 세리프',css:"'Noto Serif KR','Nanum Myeongjo',serif"},
 gowun:{n:'고운돋움',css:"'Gowun Dodum','Pretendard Variable',sans-serif"},
 black:{n:'블랙한산스',css:"'Black Han Sans','Pretendard Variable',sans-serif"},
 pen:{n:'나눔손글씨 펜',css:"'Nanum Pen Script','Pretendard Variable',cursive"}
};
const THEMES=[
 {id:'clean',n:'클린',c:{bg:'#ffffff',text:'#15181c',sub:'#5d6670',accent:'#e8251a',accent2:'#1f6feb',surface:'#eef1f4'},f:{title:'pretendard',body:'pretendard'}},
 {id:'steel',n:'스틸',c:{bg:'#d5dbe0',text:'#0b0d0f',sub:'#4a535c',accent:'#e8251a',accent2:'#0b0d0f',surface:'#ffffff'},f:{title:'inter',body:'pretendard'}},
 {id:'night',n:'나이트',c:{bg:'#16191c',text:'#f2f4f6',sub:'#9aa3ad',accent:'#ff5a4f',accent2:'#5ec8e5',surface:'#23282d'},f:{title:'pretendard',body:'pretendard'}},
 {id:'formal',n:'포멀',c:{bg:'#ffffff',text:'#111111',sub:'#5a5a5a',accent:'#1f4e79',accent2:'#8a1c1c',surface:'#f2f2f2'},f:{title:'serif',body:'pretendard'}},
 {id:'coral',n:'코랄',c:{bg:'#fff4ee',text:'#2a1712',sub:'#7d5a50',accent:'#ff5a36',accent2:'#2d6cdf',surface:'#ffe3d5'},f:{title:'black',body:'gowun'}},
 {id:'sky',n:'스카이',c:{bg:'#e8f4fc',text:'#0b2540',sub:'#47657f',accent:'#0b84d8',accent2:'#ff7a1a',surface:'#ffffff'},f:{title:'pretendard',body:'pretendard'}},
 {id:'mono',n:'모노',c:{bg:'#0b0b0c',text:'#ffffff',sub:'#a1a1aa',accent:'#ffffff',accent2:'#e8251a',surface:'#1c1c1f'},f:{title:'inter',body:'pretendard'}},
 {id:'note',n:'노트',c:{bg:'#fbfbf7',text:'#1d2a3a',sub:'#5a6b7d',accent:'#2f7d5b',accent2:'#e4572e',surface:'#eef3ea'},f:{title:'pen',body:'gowun'}}
];
const TOK=[['bg','배경'],['text','글자'],['sub','보조'],['accent','강조 1'],['accent2','강조 2'],['surface','면']];
const SHAPES=[['rect','사각형'],['round','둥근 사각형'],['ellipse','원'],['tri','삼각형'],['arrow','화살표'],['star','별'],['line','선'],['aline','화살표 선']];
const LAYOUTS=[['title','제목 슬라이드'],['content','제목과 내용'],['two','2단 내용'],['compare','비교 표'],['section','구역 머리글'],['titleonly','제목만'],['blank','빈 화면']];
const TYPE_N={text:'텍스트',shape:'도형',image:'이미지',table:'표',html:'HTML 장표'};
const DEF={
 text:{type:'text',text:'',fs:28,color:'t:text',font:'body',bold:false,italic:false,underline:false,align:'left',valign:'top',lh:1.35,bullet:false,autofit:true,fill:'none',stroke:'t:text',sw:0,radius:0,pad:10,rot:0,op:1,anim:'',ph:''},
 shape:{type:'shape',shape:'rect',fill:'t:accent',stroke:'t:text',sw:0,rot:0,op:1,anim:''},
 image:{type:'image',src:'',ar:1.5,fit:'cover',radius:0,stroke:'t:text',sw:0,rot:0,op:1,anim:''},
 table:{type:'table',rows:[['']],fs:22,color:'t:text',head:true,headFill:'t:accent',band:true,stroke:'t:sub',rot:0,op:1,anim:''}
 ,html:{type:'html',doc:'',body:'',nw:1280,nh:720,oy:0,steps:0,s0:0,si:-1,rot:0,op:1,anim:''}
};
const mk=(type,o)=>Object.assign(clone(DEF[type]),{id:uid(),x:100,y:100,w:300,h:200},o);
const T=o=>mk('text',o);

/* ---------- 상태 ---------- */
let deck=null,assets={},hdocs={},cur=0,sel=[],editing=null,cellEd=null,lastCell=null,focusArea='stage';
let hist=[],hi=-1,lastKey='',lastT=0,backedUp=false,dirty=false,lastAuto=Date.now();
let scale=1,zoom='fit',clip=null,menuOpen=false,menuOwner=null,lastTap={};
const modals=[];
const curSlide=()=>deck.slides[cur];
const getEl=id=>curSlide().els.find(e=>e.id===id);
const stage=$('#stage'),thumbs=$('#thumbs'),props=$('#props');

/* ---------- 덱 만들기 ---------- */
function layoutEls(id){
 const ttl=o=>T(Object.assign({font:'title',bold:true,fs:44,ph:'제목을 입력하세요',x:80,y:52,w:1120,h:100,valign:'middle',lh:1.2},o));
 switch(id){
  case 'title':return[T({font:'title',bold:true,fs:66,align:'center',valign:'bottom',ph:'제목을 입력하세요',x:120,y:170,w:1040,h:210,lh:1.15}),mk('shape',{x:600,y:404,w:80,h:8}),T({fs:28,color:'t:sub',align:'center',ph:'부제목을 입력하세요',x:160,y:436,w:960,h:110})];
  case 'content':return[ttl(),T({fs:28,bullet:true,lh:1.5,ph:'내용을 입력하세요',x:80,y:170,w:1120,h:480})];
  case 'two':return[ttl(),T({fs:26,bullet:true,lh:1.5,ph:'왼쪽 내용',x:80,y:170,w:540,h:480}),T({fs:26,bullet:true,lh:1.5,ph:'오른쪽 내용',x:660,y:170,w:540,h:480})];
  case 'compare':return[ttl(),mk('table',{x:80,y:176,w:1120,h:400,rows:[['구분','A안','B안'],['','',''],['','',''],['','','']]})];
  case 'section':return[T({font:'title',bold:true,fs:60,color:'t:accent',ph:'구역 제목',x:100,y:230,w:1080,h:150,valign:'bottom',lh:1.15}),T({fs:28,color:'t:sub',ph:'설명을 입력하세요',x:100,y:394,w:1080,h:110})];
  case 'titleonly':return[ttl()];
  default:return[];
 }
}
const mkSlide=layout=>({id:uid(),layout,bg:layout==='section'?'t:surface':'',bgImg:'',transition:'fade',notes:'',hidden:false,els:layoutEls(layout)});
const blankDeck=title=>({v:1,id:uid(),title:title||'새 프레젠테이션',theme:clone(THEMES[0]),master:{logo:'',logoPos:'tr',logoH:44,footer:'',num:true,onTitle:false},slides:[mkSlide('title')]});
function sampleDeck(){
 const d=blankDeck('예시 · 웹슬라이드 둘러보기');d.master.footer='웹슬라이드';
 const s1=mkSlide('title');s1.els[0].text='웹슬라이드 둘러보기';s1.els[2].text='편집하고, 발표하고, PDF로 내보내기까지 한 화면에서';
 s1.notes='첫 화면입니다. 발표자 보기에서는 이 노트와 다음 슬라이드, 경과 시간이 함께 보여요.';
 const s2=mkSlide('content');s2.els[0].text='이렇게 편집해요';
 s2.els[1].text=['왼쪽 목록에서 슬라이드를 고르고, 끌어서 순서를 바꿔요','글자를 두 번 클릭하면 바로 고칠 수 있어요','요소를 끌면 가이드 선에 맞춰 붙어요 (Alt를 누르면 해제)','오른쪽 속성 패널에서 색·글꼴·정렬·등장 효과를 바꿔요','바뀐 내용은 이 브라우저에 자동저장돼요'].join('\n');
 s2.notes='Ctrl+Z로 실행취소, Ctrl+Y로 다시실행할 수 있어요.';
 const s3=mkSlide('titleonly');s3.els[0].text='발표 준비는 세 단계';s3.transition='push';
 [['작성','텍스트·도형·이미지·표로 내용을 채워요'],['리허설','발표자 보기로 노트와 시간을 확인해요'],['발표','펜·레이저로 짚으며 설명해요']].forEach(([a,b],i)=>{
  const x=80+i*390;
  s3.els.push(T({x,y:220,w:340,h:300,fill:i===1?'t:accent':'t:surface',color:i===1?'#ffffff':'t:text',radius:18,pad:30,fs:28,lh:1.45,valign:'middle',text:a+'\n'+b,anim:'up'}));
  if(i<2)s3.els.push(mk('shape',{shape:'arrow',x:x+346,y:350,w:38,h:40,fill:'t:sub'}));
 });
 s3.notes='클릭할 때마다 상자가 하나씩 올라와요. 속성 패널의 “등장 효과”에서 바꿀 수 있어요.';
 const s4=mkSlide('compare');s4.els[0].text='자주 쓰는 단축키';
 Object.assign(s4.els[1],{h:450,fs:21,rows:[['동작','편집 화면','발표 중'],['실행취소 / 다시실행','Ctrl+Z / Ctrl+Y','—'],['복제 / 삭제','Ctrl+D / Delete','—'],['발표 시작','F5 · 현재부터 Shift+F5','—'],['다음 / 이전','PageDown / PageUp · 휠','→ / ← · 휠'],['펜 / 레이저 / 지우기','—','Ctrl+P / L / E'],['검은 화면 / 흰 화면','—','B / W']]});
 const s5=mkSlide('section');s5.els[0].text='PDF로 내보내기';s5.els[1].text='파일 메뉴 → PDF로 내보내기에서 슬라이드, 유인물(2·3·4·6장), 노트 페이지를 고를 수 있어요';
 d.slides=[s1,s2,s3,s4,s5];return d;
}
function normalize(d){
 d=d&&typeof d==='object'?d:{};
 const dt=d.theme||{},base=THEMES.find(x=>x.id===dt.id)||THEMES[0];
 const out={v:1,id:okId(d.id)?d.id:uid(),title:String(d.title||'새 프레젠테이션'),
  theme:{id:base.id,n:String(dt.n||base.n),c:Object.assign(clone(base.c),dt.c||{}),f:Object.assign(clone(base.f),dt.f||{})},
  master:Object.assign({logo:'',logoPos:'tr',logoH:44,footer:'',num:true,onTitle:false},d.master||{}),slides:[]};
 Object.keys(out.theme.c).forEach(k=>{if(!/^#[0-9a-f]{6}$/i.test(out.theme.c[k]))out.theme.c[k]=base.c[k]});
 Object.keys(out.theme.f).forEach(k=>{if(!FONTS[out.theme.f[k]])out.theme.f[k]='pretendard'});
 (Array.isArray(d.slides)?d.slides:[]).forEach(s=>{
  if(!s||typeof s!=='object')return;
  out.slides.push({id:okId(s.id)?s.id:uid(),layout:String(s.layout||'blank'),bg:String(s.bg||''),bgImg:String(s.bgImg||''),transition:String(s.transition??'fade'),notes:String(s.notes||''),hidden:!!s.hidden,
   els:(Array.isArray(s.els)?s.els:[]).filter(e=>e&&DEF[e.type]).map(e=>{const n=Object.assign(clone(DEF[e.type]),e);n.id=okId(e.id)?e.id:uid();['x','y','w','h','fs','rot','sw','radius','pad','lh','op','nw','nh','oy','steps','s0','si'].forEach(k=>{if(k in n)n[k]=+n[k]||(k==='op'?1:0)});if(n.type==='text')n.fs=n.fs||28;if(n.type==='html'){n.nw=n.nw||1280;n.nh=n.nh||720;n.body=String(n.body||'');n.doc=String(n.doc||'')}if(n.type==='table'&&(!Array.isArray(n.rows)||!n.rows.length))n.rows=[['']];return n;})});
 });
 if(!out.slides.length)out.slides.push(mkSlide('title'));
 return out;
}

/* ---------- 색·글꼴·이미지 ---------- */
const col=(v,th)=>!v||v==='none'?'transparent':v.startsWith('t:')?(th.c[v.slice(2)]||'#000000'):v;
const fontCss=(f,th)=>(FONTS[f==='title'?th.f.title:f==='body'||!f?th.f.body:f]||FONTS.pretendard).css;
function lum(h){const m=/^#([0-9a-f]{6})$/i.exec(h||'');if(!m)return 1;const n=parseInt(m[1],16);return(.2126*(n>>16&255)+.7152*(n>>8&255)+.0722*(n&255))/255}
const onColor=bg=>lum(bg)>.62?'#111111':'#ffffff';
const urlCache={};
function dataToBlob(d){const i=d.indexOf(',');const h=d.slice(0,i),b=d.slice(i+1);const mime=(h.match(/data:([^;,]+)/)||[])[1]||'application/octet-stream';if(/;base64/.test(h)){const bin=atob(b);const u=new Uint8Array(bin.length);for(let k=0;k<bin.length;k++)u[k]=bin.charCodeAt(k);return new Blob([u],{type:mime})}return new Blob([decodeURIComponent(b)],{type:mime})}
function urlOf(id,map){if(!id)return'';if(urlCache[id])return urlCache[id];const d=(map||assets)[id];if(typeof d!=='string'||!d.startsWith('data:image/'))return'';try{urlCache[id]=URL.createObjectURL(dataToBlob(d))}catch{urlCache[id]=d}return urlCache[id]}

/* ---------- 렌더링 ---------- */
function setLines(tx,text){tx.textContent='';String(text).split('\n').forEach(l=>{const d=document.createElement('div');d.className='ln';if(l)d.textContent=l;else d.appendChild(document.createElement('br'));tx.appendChild(d)})}
function getText(el){
 const out=[];let c='';
 const walk=node=>{for(const n of node.childNodes){
  if(n.nodeType===3)c+=n.textContent;
  else if(n.nodeName==='BR'){out.push(c);c=''}
  else if(/^(DIV|P|LI|UL|OL|H\d)$/.test(n.nodeName)){if(c){out.push(c);c=''}const b=out.length;walk(n);if(c||out.length===b){out.push(c);c=''}}
  else walk(n);
 }};
 walk(el);if(c)out.push(c);return out.join('\n').replace(/​/g,'');
}
function shapeSvg(e,f,st,sw){
 const w=e.w,h=e.h,k=sw/2;let b='';
 const P=(pts,fill=f,s=true)=>`<polygon points="${pts.map(p=>p.map(v=>+v.toFixed(1)).join(',')).join(' ')}" fill="${fill}"${s&&sw>0?` stroke="${st}" stroke-width="${sw}" stroke-linejoin="round"`:''}/>`;
 switch(e.shape){
  case 'tri':b=P([[w/2,k],[w-k,h-k],[k,h-k]]);break;
  case 'arrow':{const hl=Math.min(w*.45,h*.9);b=P([[k,h*.28],[w-hl,h*.28],[w-hl,k],[w-k,h/2],[w-hl,h-k],[w-hl,h*.72],[k,h*.72]]);break}
  case 'star':{const p=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?.45:1;p.push([w/2+Math.cos(a)*(w/2-k)*r,h*.54+Math.sin(a)*(h/2-k)*r])}b=P(p);break}
  case 'line':case 'aline':{const lw=Math.max(sw,1),hs=e.shape==='aline'?Math.max(lw*3.2,12):0;b=`<line x1="${lw/2}" y1="${h/2}" x2="${w-hs*.85}" y2="${h/2}" stroke="${st}" stroke-width="${lw}" stroke-linecap="round"/>`;if(hs)b+=P([[w-hs,h/2-hs/2],[w,h/2],[w-hs,h/2+hs/2]],st,false);break}
 }
 return`<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block;overflow:visible" aria-hidden="true">${b}</svg>`;
}
function buildEl(e,cx){
 const th=cx.deck.theme,n=document.createElement('div'),s=n.style;
 n.className='el t-'+e.type;n.dataset.id=e.id;
 s.left=e.x+'px';s.top=e.y+'px';s.width=e.w+'px';s.height=e.h+'px';
 if(e.rot)s.transform=`rotate(${e.rot}deg)`;
 if(e.op!=null&&e.op<1)s.opacity=e.op;
 if(e.type==='text'){
  s.background=col(e.fill,th);if(e.sw>0)s.border=`${e.sw}px solid ${col(e.stroke,th)}`;s.borderRadius=(e.radius||0)+'px';s.padding=(e.pad??10)+'px';
  s.color=col(e.color,th);s.fontFamily=fontCss(e.font,th);s.fontSize=e.fs+'px';s.fontWeight=e.bold?700:400;
  if(e.italic)s.fontStyle='italic';if(e.underline)s.textDecoration='underline';
  s.textAlign=e.align||'left';s.lineHeight=e.lh||1.35;s.justifyContent={top:'flex-start',middle:'center',bottom:'flex-end'}[e.valign]||'flex-start';
  const tx=document.createElement('div');tx.className='tx'+(e.bullet?' bul':'');
  if(e.bullet)tx.style.setProperty('--bc',col('t:accent',th));
  setLines(tx,e.text||'');
  if(cx.mode==='edit'&&!e.text){n.classList.add('ph');if(e.ph){tx.classList.add('empty');tx.dataset.ph=e.ph}}
  n.appendChild(tx);if(e.autofit){n.dataset.fit=1;n.dataset.fs=e.fs}
 }else if(e.type==='shape'){
  const f=col(e.fill,th),st=col(e.stroke,th),sw=+e.sw||0;
  if(e.shape==='rect'||e.shape==='round'||e.shape==='ellipse'){s.background=f;if(sw>0)s.border=`${sw}px solid ${st}`;s.borderRadius=e.shape==='ellipse'?'50%':e.shape==='round'?Math.round(Math.min(e.w,e.h)*.18)+'px':'0'}
  else n.innerHTML=shapeSvg(e,f,st,sw);
 }else if(e.type==='image'){
  const u=urlOf(e.src,cx.assets);if(u)s.backgroundImage=`url("${u}")`;else s.background=th.c.surface;
  s.backgroundSize=e.fit==='contain'?'contain':'cover';s.borderRadius=(e.radius||0)+'px';if(e.sw>0)s.border=`${e.sw}px solid ${col(e.stroke,th)}`;
 }else if(e.type==='table'){
  const t=document.createElement('table'),bc=col(e.stroke,th),hf=col(e.headFill,th),band=col('t:surface',th);
  t.style.fontSize=e.fs+'px';t.style.color=col(e.color,th);t.style.fontFamily=fontCss('body',th);
  e.rows.forEach((r,ri)=>{const tr=t.insertRow();r.forEach((c,ci)=>{const td=tr.insertCell();td.textContent=c;td.dataset.r=ri;td.dataset.c=ci;td.style.border=`1px solid ${bc}`;
   if(ri===0&&e.head){td.style.background=hf;td.style.color=onColor(hf);td.style.fontWeight=700}
   else if(e.band&&ri>0&&ri%2===(e.head?0:1))td.style.background=band;})});
  n.appendChild(t);
 }else if(e.type==='html'){
  if(cx.mode==='export'&&cx.hraster&&cx.hraster[e.id]){s.backgroundImage=`url("${cx.hraster[e.id]}")`;s.backgroundSize='100% 100%'}
  else n.appendChild(hxFrame(e,cx,cx.mode==='show'&&cx.live!==false&&hxLive(e,cx)))
 }
 return n;
}
function buildSlide(sl,cx){
 const th=cx.deck.theme,m=cx.deck.master,d=document.createElement('div');d.className='sl'+(cx.mode==='edit'?' ed':'');
 d.style.backgroundColor=sl.bg?col(sl.bg,th):th.c.bg;
 if(sl.bgImg){const u=urlOf(sl.bgImg,cx.assets);if(u)d.style.backgroundImage=`url("${u}")`}
 if(sl.layout!=='title'||m.onTitle){
  if(m.logo){const u=urlOf(m.logo,cx.assets);if(u){const g=document.createElement('div');g.className='mst mlogo p-'+(['tr','tl','br','bl'].includes(m.logoPos)?m.logoPos:'tr');g.style.height=m.logoH+'px';g.style.width=m.logoH*4+'px';g.style.backgroundImage=`url("${u}")`;d.appendChild(g)}}
  const mt=(c,t)=>{const x=document.createElement('div');x.className='mst '+c;x.textContent=t;x.style.color=th.c.sub;x.style.fontFamily=fontCss('body',th);d.appendChild(x)};
  if(m.footer)mt('mfoot',m.footer);if(m.num)mt('mnum',String((cx.index||0)+1));
 }
 let k=0;
 sl.els.forEach(e=>{const n=buildEl(e,cx);
  if(cx.mode==='show'){if(e.anim){n.dataset.anim=e.anim;n.dataset.k=k;if(k>=(cx.step||0))n.classList.add(cx.ghost?'ghost':'pre');k++}
   if(e.type==='html'&&(e.steps>0||e.s0>0)){n.dataset.kb=k;n.dataset.s0=+e.s0||0;n.dataset.cur=cx.step||0;if(cx.ghost)n.dataset.ghost='1';k+=+e.steps||0}}
  d.appendChild(n)});
 return d;
}
function fitOne(n){
 if(!n.dataset.fit)return;const tx=n.firstElementChild;let fs=+n.dataset.fs;n.style.fontSize=fs+'px';
 const cs=getComputedStyle(n),avail=n.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);if(avail<=0)return;
 let g=0;while(tx.offsetHeight>avail+1&&fs>10&&g++<40){fs=Math.max(10,Math.floor(fs*.93));n.style.fontSize=fs+'px'}
}
const fitAll=root=>$$('[data-fit]',root).forEach(fitOne);

/* HTML 장표 — 가져온 HTML을 원본 그대로 보여 준다(1280×720 화면 기준)
   · 편집·썸네일·PDF: 스크립트 없는 격리 iframe, 움직임은 멈춘 최종 모습
   · 발표: CSS 애니메이션은 슬라이드가 나타나는 순간부터 재생한다. 원본에 스크립트가 있으면 따로 떼어 둔 원본 문서를
     앱과 출처가 분리된 샌드박스(allow-scripts만, 인터넷 요청 차단)에서 실행해 숫자 채우기·차트 같은 움직임까지 살린다 */
const HX_VH=720,HX_WAIT='html.hx-wait *,html.hx-wait *::before,html.hx-wait *::after{animation-play-state:paused!important}';
const HX_PLAYER=(()=>{try{return typeof chrome!=='undefined'&&chrome.runtime&&chrome.runtime.id?'hx.html':''}catch{return''}})();   // 확장앱은 인라인 스크립트가 막혀 있어 전용 샌드박스 페이지로 돌린다
const HX_CSP="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' https: blob:; style-src 'unsafe-inline' https:; img-src data: blob: https:; font-src data: https:; media-src data: blob: https:; connect-src 'none'; frame-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'";
function usedHdocs(d=deck,map=hdocs){const o={};(d.slides||[]).forEach(s=>(s.els||[]).forEach(e=>{if(e.type==='html'&&map[e.doc])o[e.doc]=map[e.doc]}));return o}
function composeDoc(e,cx){
 const d=(cx.hdocs||hdocs)[e.doc]||{head:'',cls:'',kind:'deck'},show=cx.mode==='show';
 let ov='*{scroll-behavior:auto!important}.hx-flex{display:flex!important}.hx-block{display:block!important}body[contenteditable]{outline:none}';
 ov+=show?HX_WAIT:'*,*::before,*::after{animation-duration:0s!important;animation-delay:0s!important}';
 ov+=d.kind==='page'?`html{overflow:hidden!important}body{transform:translateY(${-(+e.oy||0)}px)}`:'html{overflow:hidden!important}html,body{margin:0!important;padding:0!important}body{min-height:720px!important}';
 if(!show)ov+='*{transition:none!important}[data-step]{opacity:1!important;transform:none!important;visibility:visible!important}';
 return '<!doctype html><html'+(show?' class="hx-wait"':'')+'><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="script-src \'none\'">'+d.head+'<style>'+ov+'</style></head><body class="'+esc(d.cls||'')+'">'+e.body+'</body></html>';
}
const safeAttr=s=>{s=String(s||'').trim();return/[<>]/.test(s)||s.split('"').length%2===0||s.split("'").length%2===0?'':s};
const hxLive=(e,cx)=>{const d=(cx.hdocs||hdocs)[e.doc];return!!(d&&d.live&&!d.norun)};
function hxSwap(body,si,html){try{const d=new DOMParser().parseFromString('<!doctype html><body>'+body,'text/html');
 const S=[...d.querySelectorAll('.slide')].filter(x=>!x.parentElement||!x.parentElement.closest('.slide')),t=d.createElement('template');t.innerHTML=html;
 const nn=t.content.firstElementChild;if(!S[si]||!nn)return body;S[si].replaceWith(nn);return d.body.innerHTML}catch{return body}}
/* 샌드박스 안에서 도는 진행기: 원본의 넘기기 조작은 막고(키·빈 곳 클릭은 앱으로 보냄), 이 장표만 보이게 한 뒤 앱이 알려 주는 단계대로 순차 등장을 맞춘다 */
const HX_CTL=`(function(){var C=__CFG__,P=parent,W=window,D=document,act=false,go=false,ready=false,usr=0,off=[],T=null,dn=null,mt=0;C.loc=0;C.ghost=false;
function post(m){m.hx=1;try{P.postMessage(m,'*')}catch(e){}}
function ed(t){return t&&t.closest&&t.closest('input,textarea,select,[contenteditable]:not([contenteditable=false])')}
function vis(el){try{var cs=W.getComputedStyle(el);if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity<.05)return false;var r=el.getBoundingClientRect();return r.width>0&&r.height>0&&r.bottom>0&&r.right>0&&r.top<W.innerHeight&&r.left<W.innerWidth}catch(e){return false}}
function opened(){for(var i=0;i<off.length;i++)if(!off[i].hasAttribute('data-hx-off')&&vis(off[i]))return off[i];return null}
function ix(t){if(!t||!t.closest)return null;for(var i=0;i<off.length;i++)if(!off[i].hasAttribute('data-hx-off')&&off[i].contains(t))return off[i];var x=t.closest('a[href],button,input,textarea,select,label,summary,video,audio,[onclick],[role=button],[role=tab],[role=slider],[role=switch],[role=checkbox],[role=radio],[role=link],[role=option]');if(x)return x;
 for(var n=t;n&&n.nodeType===1&&n!==D.body&&n!==D.documentElement;n=n.parentElement){try{if(W.getComputedStyle(n).cursor==='pointer')return n}catch(e){}}return null}
W.addEventListener('keydown',function(e){if(ed(e.target)&&e.key!=='Escape')return;if(opened()){if(e.key==='Escape')return;e.stopImmediatePropagation();e.preventDefault();return}e.stopImmediatePropagation();e.preventDefault();post({t:'key',key:e.key,ctrl:e.ctrlKey,meta:e.metaKey,shift:e.shiftKey,alt:e.altKey})},true);
W.addEventListener('keyup',function(e){if(!ed(e.target))e.stopImmediatePropagation()},true);
W.addEventListener('pointerdown',function(e){var i=!!ix(e.target);dn={x:e.clientX,y:e.clientY,t:e.pointerType,i:i};if(i)usr=Date.now()},true);
W.addEventListener('pointerup',function(e){if(!dn||dn.i||dn.t==='mouse')return;var dx=e.clientX-dn.x,dy=e.clientY-dn.y;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5){dn.sw=1;post({t:'swipe',d:dx<0?-1:1})}},true);
W.addEventListener('click',function(e){if(ix(e.target)){usr=Date.now();return}e.stopImmediatePropagation();e.preventDefault();if(dn&&dn.sw){dn=null;return}var s='';try{s=String(W.getSelection())}catch(x){}if(s.trim())return;post({t:'click'})},true);
W.addEventListener('dblclick',function(e){if(!ix(e.target))e.stopImmediatePropagation()},true);
W.addEventListener('contextmenu',function(e){e.preventDefault();e.stopImmediatePropagation();post({t:'ctx'})},true);
function scrl(t,dy){for(var n=t;n&&n.nodeType===1&&n!==D.body&&n!==D.documentElement;n=n.parentElement){try{var o=W.getComputedStyle(n).overflowY;if((o==='auto'||o==='scroll')&&n.scrollHeight>n.clientHeight+1&&(dy>0?n.scrollTop+n.clientHeight<n.scrollHeight-1:n.scrollTop>0))return true}catch(e){}}return false}
W.addEventListener('wheel',function(e){var k=e.deltaMode===1?40:e.deltaMode===2?800:1,dy=(Math.abs(e.deltaY)>=Math.abs(e.deltaX)?e.deltaY:e.deltaX)*k;if(!dy||scrl(e.target,dy))return;post({t:'wheel',dy:dy})},{capture:true,passive:true});
W.addEventListener('mousemove',function(){var n=Date.now();if(n-mt>300){mt=n;post({t:'move'})}},{capture:true,passive:true});
function tops(){var a=D.querySelectorAll('.slide'),r=[];for(var i=0;i<a.length;i++){var p=a[i].parentElement;if(!p||!p.closest('.slide'))r.push(a[i])}return r}
function hideRest(){var c=T;while(c&&c.parentElement&&c!==D.body){var p=c.parentElement;for(var k=p.firstElementChild;k;k=k.nextElementSibling){if(k!==c&&!/^(SCRIPT|STYLE|LINK|META|TEMPLATE|NOSCRIPT|TITLE)$/.test(k.tagName)&&!k.hasAttribute('data-hx-off')){k.setAttribute('data-hx-off','');off.push(k)}}c=p}}
function slides(){var S=tops();for(var i=0;i<S.length;i++)if(S[i]!==T&&S[i].classList.contains('active'))S[i].classList.remove('active');if(!T.classList.contains('active'))T.classList.add('active')}
function steps(){if(!T)return;var a=T.querySelectorAll('[data-step]');for(var i=0;i<a.length;i++){var x=a[i],v=(+x.getAttribute('data-step')||1)<=C.s0+C.loc;if(x.classList.contains('on')!==v)x.classList.toggle('on',v);
 if(C.ghost&&!v){x.style.opacity='.25';x.style.transform='none';x.setAttribute('data-hxg','')}else if(x.hasAttribute('data-hxg')){x.style.opacity='';x.style.transform='';x.removeAttribute('data-hxg')}}}
function rect(){var R=D.documentElement;R.classList.add('hx-measure');var r=T.getBoundingClientRect();R.classList.remove('hx-measure');return r}
function place(){if(!T)return;var R=D.documentElement;R.style.transform='';W.scrollTo(0,0);var r=rect();if(r.width<2)return;
 if(Math.abs(r.width-C.w)<2){if(Math.abs(r.left)<=1&&Math.abs(r.top)<=1)return;W.scrollTo(r.left,r.top);var q=rect();if(Math.abs(q.left)<=1&&Math.abs(q.top)<=1)return;W.scrollTo(0,0)}
 R.style.transformOrigin='0 0';R.style.transform='scale('+(C.w/r.width)+') translate('+(-r.left)+'px,'+(-r.top)+'px)'}
function activate(){act=true;if(T){slides();if(W.getComputedStyle(T).display==='none')T.classList.add('hx-flex');steps();place()}else if(C.kind==='page')W.scrollTo(0,C.oy);D.documentElement.classList.remove('hx-wait')}
function guard(rs){var need=false;for(var i=0;i<rs.length;i++){var t=rs[i].target;if(!t.classList)continue;
 if(t.hasAttribute('data-hx-off')&&off.indexOf(t)>=0&&Date.now()-usr<1500){t.removeAttribute('data-hx-off');continue}
 if(act&&T&&rs[i].attributeName==='class'&&(t.classList.contains('slide')||(t.hasAttribute('data-step')&&T.contains(t))))need=true}
 if(need){slides();steps()}}
function setup(){if(ready)return;if(C.kind==='deck'){T=tops()[C.si]||null;if(T)hideRest()}
 if(D.body)['mousemove','touchstart','touchmove','touchend','wheel'].forEach(function(t){D.body.addEventListener(t,function(e){e.stopPropagation()},{passive:true})});
 try{new MutationObserver(guard).observe(D.documentElement,{attributes:true,subtree:true,attributeFilter:['class','style']})}catch(e){}
 ready=true;if(go)activate();post({t:'ready'})}
W.addEventListener('message',function(e){if(e.source!==P)return;var m=e.data;if(!m||m.hx!==1||m.t!=='state')return;C.loc=+m.loc||0;C.ghost=!!m.ghost;if(m.go)go=true;if(!ready)return;if(go&&!act)activate();else if(act)steps()});
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',setup);else setup();
W.addEventListener('load',function(){if(T)hideRest()});
})();`;
function composeLive(e,cx){const d=(cx.hdocs||hdocs)[e.doc],L=d.live,page=d.kind==='page';
 const body=!page&&e.hed&&e.si>=0?hxSwap(L.body,e.si,e.body):L.body;
 const cfg=JSON.stringify({kind:page?'page':'deck',si:page?-1:+e.si,s0:+e.s0||0,oy:+e.oy||0,w:+e.nw||W}).replace(/</g,'\\u003c');
 const ov='[data-hx-off]{display:none!important}html.hx-measure *{animation:none!important;transition:none!important}html{overflow:hidden!important;scroll-behavior:auto!important}.hx-flex{display:flex!important}.hx-block{display:block!important}'+HX_WAIT;
 return`<!doctype html><html class="hx-wait${L.hcls?' '+esc(L.hcls):''}"${L.lang?` lang="${esc(L.lang)}"`:''}><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${HX_CSP}"><script>${HX_CTL.replace('__CFG__',()=>cfg)}<\/script>${L.head}<style>${ov}</style></head><body ${safeAttr(L.battr)}>${body}</body></html>`}
function hxFrame(e,cx,live){const f=document.createElement('iframe');f.className='hxf'+(live?' hxl':'');f.setAttribute('sandbox',live?'allow-scripts':'allow-same-origin');
 f.style.width=e.nw+'px';f.style.height=HX_VH+'px';f.style.transform=`scale(${e.w/e.nw},${e.h/e.nh})`;
 if(!live){f.tabIndex=-1;f.setAttribute('aria-hidden','true');f.addEventListener('load',()=>prepFrame(f));f.srcdoc=composeDoc(e,cx);return f}
 const h=f._hx={e,cx,ready:false,go:false,sent:false,doc:composeLive(e,cx)};f.title='HTML 장표';
 const fb=ms=>{clearTimeout(h.t);h.t=setTimeout(()=>{if(!h.ready&&f.isConnected)hxFallback(f)},ms)};   // 스크립트가 못 돌면(보안 정책 등) 움직임만 남긴 기본 보기로
 f.addEventListener('load',()=>{if(HX_PLAYER&&!h.sent){h.sent=true;try{f.contentWindow.postMessage({hxdoc:h.doc},'*')}catch{}fb(8000)}else fb(1200)});
 fb(15000);if(HX_PLAYER)f.src=HX_PLAYER;else f.srcdoc=h.doc;return f}
function hxFallback(f){const h=f._hx,g=hxFrame(h.e,h.cx,false);if(h.go)g.dataset.go='1';f.replaceWith(g)}
function hxState(f){const h=f._hx,n=f.parentElement;if(!h||!h.ready||!n)return;const loc=n.dataset.kb!=null?(+n.dataset.cur||0)-(+n.dataset.kb||0):0;
 try{f.contentWindow.postMessage({hx:1,t:'state',loc,ghost:n.dataset.ghost==='1',go:h.go},'*')}catch{}}
function hxGo(node){$$('iframe',node).forEach(f=>{if(f._hx){f._hx.go=true;hxState(f);return}f.dataset.go='1';try{const d=f.contentDocument;d&&d.documentElement&&d.documentElement.classList.remove('hx-wait')}catch{}})}
function prepFrame(f){let d;try{d=f.contentDocument}catch{return}if(!d||!d.body)return;
 const w=d.defaultView,sec=d.body.firstElementChild;
 if(sec&&w.getComputedStyle(sec).display==='none')sec.classList.add(sec.classList.contains('slide')?'hx-flex':'hx-block');
 if(f.dataset.go)d.documentElement.classList.remove('hx-wait');
 const n=f.parentElement;if(n&&n.dataset.kb!=null)applySteps(n)}
function applySteps(n){const f=n.querySelector('iframe');if(f&&f._hx){hxState(f);return}let d;try{d=f&&f.contentDocument}catch{return}if(!d||!d.body)return;
 const kb=+n.dataset.kb||0,cur=+n.dataset.cur||0,s0=+n.dataset.s0||0,ghost=n.dataset.ghost==='1';
 d.querySelectorAll('[data-step]').forEach(x=>{const on=(+x.getAttribute('data-step')||1)<=s0+cur-kb;x.classList.toggle('on',on);x.style.opacity=ghost&&!on?'.25':'';x.style.transform=ghost&&!on?'none':''})}
function geomNode(e){const n=nodeOf(e.id);if(!n)return;Object.assign(n.style,{left:e.x+'px',top:e.y+'px',width:e.w+'px',height:e.h+'px'});const f=n.querySelector('iframe');if(f)f.style.transform=`scale(${e.w/e.nw},${e.h/e.nh})`}

/* ---------- 편집 화면 ---------- */
function renderStage(){
 const node=buildSlide(curSlide(),{deck,assets,mode:'edit',index:cur});node.id='slideRoot';
 $('#slideRoot').replaceWith(node);fitAll(node);drawSel();
}
const nodeOf=id=>$('#slideRoot').querySelector(`.el[data-id="${id}"]`);
function replaceNode(e){const o=nodeOf(e.id);if(!o)return;const n=buildEl(e,{deck,assets,mode:'edit',index:cur});o.replaceWith(n);fitOne(n)}
function posNode(e){const n=nodeOf(e.id);if(n){n.style.left=e.x+'px';n.style.top=e.y+'px'}}
function layoutStage(){
 const a=$('#canvasArea'),cs=getComputedStyle(a);
 const aw=a.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),ah=a.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);
 const fit=Math.max(.05,Math.min(aw/W,ah/H));scale=zoom==='fit'?fit:zoom;
 const b=$('#stageBox');b.style.width=W*scale+'px';b.style.height=H*scale+'px';
 stage.style.transform=`scale(${scale})`;stage.style.setProperty('--k',1/scale);
 $('#zoomLbl').textContent=Math.round(scale*100)+'%';
}
function drawSel(){
 const L=$('#selLayer');L.innerHTML='';const sl=curSlide();sel=sel.filter(id=>sl.els.some(e=>e.id===id));
 sel.forEach(id=>{const e=getEl(id),b=document.createElement('div');const ed=editing===id||(cellEd&&cellEd.id===id);
  b.className='sb'+(ed?' ed':'');Object.assign(b.style,{left:e.x+'px',top:e.y+'px',width:e.w+'px',height:e.h+'px',transform:e.rot?`rotate(${e.rot}deg)`:''});
  if(sel.length===1&&!ed)['nw','n','ne','e','se','s','sw','w'].forEach(h=>{const d=document.createElement('div');d.className='hd';d.dataset.h=h;b.appendChild(d)});
  L.appendChild(b)});
}
function drawGuides(gx,gy){$$('.gd',$('#selLayer')).forEach(g=>g.remove());const L=$('#selLayer');
 if(gx!=null){const g=document.createElement('div');g.className='gd v';g.style.left=gx+'px';L.appendChild(g)}
 if(gy!=null){const g=document.createElement('div');g.className='gd h';g.style.top=gy+'px';L.appendChild(g)}}
const bbox=els=>{const x=Math.min(...els.map(e=>e.x)),y=Math.min(...els.map(e=>e.y));return{x,y,w:Math.max(...els.map(e=>e.x+e.w))-x,h:Math.max(...els.map(e=>e.y+e.h))-y}};
function toStage(ev){const r=$('#stageBox').getBoundingClientRect();return{x:(ev.clientX-r.left)/scale,y:(ev.clientY-r.top)/scale}}
function snapCands(excl){const xs=[0,W/2,W],ys=[0,H/2,H];curSlide().els.forEach(e=>{if(excl.includes(e.id))return;xs.push(e.x,e.x+e.w/2,e.x+e.w);ys.push(e.y,e.y+e.h/2,e.y+e.h)});return{xs,ys}}
function snap1(vals,cands,T){let best=null;vals.forEach(v=>cands.forEach(c=>{const d=c-v;if(Math.abs(d)<=T&&(!best||Math.abs(d)<Math.abs(best.d)))best={d,c}}));return best}
function drag(el,ev,mv,up){try{el.setPointerCapture(ev.pointerId)}catch{}const end=e2=>{el.removeEventListener('pointermove',mv);el.removeEventListener('pointerup',end);el.removeEventListener('pointercancel',end);up&&up(e2)};el.addEventListener('pointermove',mv);el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end)}

stage.addEventListener('pointerdown',ev=>{
 if(ev.button===2)return;
 if((editing||cellEd)&&ev.target.closest('[contenteditable=true]'))return;
 endEdit();endCell();closeMenu();
 const h=ev.target.closest('.hd');if(h){startResize(ev,h.dataset.h);return}
 const n=ev.target.closest('.el');
 if(n){const id=n.dataset.id;
  if(ev.shiftKey||ev.ctrlKey||ev.metaKey){sel=sel.includes(id)?sel.filter(x=>x!==id):[...sel,id];drawSel();renderProps();if(!sel.includes(id))return}
  else if(!sel.includes(id)){sel=[id];drawSel();renderProps()}
  if(ev.pointerType!=='mouse'){const now=Date.now();if(lastTap.id===id&&now-lastTap.t<400){lastTap={};ev.preventDefault();openAt(ev.clientX,ev.clientY);return}lastTap={id,t:now}}
  startMove(ev);return}
 if(!ev.shiftKey){sel=[];drawSel();renderProps()}
 startMarquee(ev);
});
function startMove(ev){
 const p0=toStage(ev),items=sel.map(getEl).filter(Boolean).map(e=>({e,x:e.x,y:e.y}));if(!items.length)return;
 const bb=bbox(items.map(i=>i.e)),c=snapCands(sel),T=7/scale;let moved=false;
 drag(stage,ev,e2=>{const p=toStage(e2);let dx=p.x-p0.x,dy=p.y-p0.y;if(!moved&&Math.hypot(dx,dy)*scale<3)return;moved=true;
  if(e2.shiftKey){if(Math.abs(dx)>Math.abs(dy))dy=0;else dx=0}
  let gx=null,gy=null;
  if(!e2.altKey){const bx=snap1([bb.x+dx,bb.x+bb.w/2+dx,bb.x+bb.w+dx],c.xs,T);if(bx){dx+=bx.d;gx=bx.c}const by=snap1([bb.y+dy,bb.y+bb.h/2+dy,bb.y+bb.h+dy],c.ys,T);if(by){dy+=by.d;gy=by.c}}
  items.forEach(i=>{i.e.x=Math.round(i.x+dx);i.e.y=Math.round(i.y+dy);posNode(i.e)});drawSel();drawGuides(gx,gy);
 },()=>{drawGuides(null,null);if(moved){commit();updateThumb(cur);renderProps()}});
}
function startResize(ev,h){
 const e=getEl(sel[0]);if(!e)return;ev.preventDefault();
 const o={x:e.x,y:e.y,w:e.w,h:e.h},p0=toStage(ev),c=snapCands([e.id]),T=7/scale,lineish=e.type==='shape'&&/line/.test(e.shape),minH=lineish?2:12;
 drag(stage,ev,e2=>{const p=toStage(e2);let dx=p.x-p0.x,dy=p.y-p0.y;
  if(e.rot){const a=-e.rot*Math.PI/180;[dx,dy]=[dx*Math.cos(a)-dy*Math.sin(a),dx*Math.sin(a)+dy*Math.cos(a)]}
  let{x,y,w}=o,hh=o.h,gx=null,gy=null;
  if(h.includes('e'))w=o.w+dx;if(h.includes('w')){w=o.w-dx;x=o.x+dx}if(h.includes('s'))hh=o.h+dy;if(h.includes('n')){hh=o.h-dy;y=o.y+dy}
  if(!e.rot&&!e2.altKey){
   if(h.includes('e')){const b=snap1([x+w],c.xs,T);if(b){w+=b.d;gx=b.c}}
   if(h.includes('w')){const b=snap1([x],c.xs,T);if(b){x+=b.d;w-=b.d;gx=b.c}}
   if(h.includes('s')){const b=snap1([y+hh],c.ys,T);if(b){hh+=b.d;gy=b.c}}
   if(h.includes('n')){const b=snap1([y],c.ys,T);if(b){y+=b.d;hh-=b.d;gy=b.c}}
  }
  if(h.length===2&&((e.type==='image'||e.type==='html')!==e2.shiftKey)){const r=o.w/o.h;if(Math.abs(w-o.w)/o.w>Math.abs(hh-o.h)/o.h)hh=w/r;else w=hh*r;if(h.includes('w'))x=o.x+o.w-w;if(h.includes('n'))y=o.y+o.h-hh;gx=gy=null}
  if(w<12){if(h.includes('w'))x-=12-w;w=12}if(hh<minH){if(h.includes('n'))y-=minH-hh;hh=minH}
  Object.assign(e,{x:Math.round(x),y:Math.round(y),w:Math.round(w),h:Math.round(hh)});if(e.type==='html')geomNode(e);else replaceNode(e);drawSel();drawGuides(gx,gy);
 },()=>{drawGuides(null,null);commit();updateThumb(cur);renderProps()});
}
function startMarquee(ev){
 const p0=toStage(ev),base=ev.shiftKey?[...sel]:[];let box=null;
 drag(stage,ev,e2=>{const p=toStage(e2),r={x:Math.min(p0.x,p.x),y:Math.min(p0.y,p.y),w:Math.abs(p.x-p0.x),h:Math.abs(p.y-p0.y)};
  if(!box){if(r.w*scale<4&&r.h*scale<4)return;box=document.createElement('div');box.className='mq'}
  const ids=curSlide().els.filter(e=>e.x>=r.x&&e.y>=r.y&&e.x+e.w<=r.x+r.w&&e.y+e.h<=r.y+r.h).map(e=>e.id);
  sel=[...new Set([...base,...ids])];drawSel();Object.assign(box.style,{left:r.x+'px',top:r.y+'px',width:r.w+'px',height:r.h+'px'});$('#selLayer').appendChild(box);
 },()=>{box&&box.remove();if(box)renderProps()});
}
function openAt(x,y){const t=document.elementFromPoint(x,y),n=t&&t.closest('#slideRoot .el');if(!n)return;const e=getEl(n.dataset.id);if(!e)return;
 if(e.type==='text'||e.type==='html')startEdit(e.id);else if(e.type==='table'){const td=t.closest('td');if(td)startCell(e.id,td)}else if(e.type==='image'){sel=[e.id];drawSel();pickImage('replace')}}
stage.addEventListener('dblclick',ev=>{if(editing||cellEd)return;openAt(ev.clientX,ev.clientY)});
stage.addEventListener('contextmenu',ev=>{ev.preventDefault();if(editing||cellEd)return;const n=ev.target.closest('.el');if(n&&!sel.includes(n.dataset.id)){sel=[n.dataset.id];drawSel();renderProps()}
 const has=sel.length>0;openMenu([{l:'복사',k:'Ctrl+C',dis:!has,act:()=>{copySel();toast('복사했어요')}},{l:'붙여넣기',k:'Ctrl+V',dis:!clip,act:pasteClip},{l:'복제',k:'Ctrl+D',dis:!has,act:dupSel},{l:'삭제',k:'Delete',dis:!has,danger:true,act:delSel},'-',
  {l:'맨 앞으로 가져오기',dis:!has,act:()=>zOrder('front')},{l:'앞으로',dis:!has,act:()=>zOrder('fwd')},{l:'뒤로',dis:!has,act:()=>zOrder('bwd')},{l:'맨 뒤로 보내기',dis:!has,act:()=>zOrder('back')},'-',{l:'텍스트 상자 추가',act:()=>addText('')}],{x:ev.clientX,y:ev.clientY})});
stage.addEventListener('input',ev=>{const n=ev.target.closest('.el');n&&fitOne(n)});
stage.addEventListener('paste',ev=>{if(!(editing||cellEd))return;ev.preventDefault();ev.stopPropagation();const t=(ev.clipboardData&&ev.clipboardData.getData('text/plain'))||'';document.execCommand('insertText',false,t)});
stage.addEventListener('focusout',ev=>{if(!ev.target.isContentEditable)return;setTimeout(()=>{const a=document.activeElement;if(editing){const n=nodeOf(editing);if(!n||!n.contains(a))endEdit()}if(cellEd){const n=nodeOf(cellEd.id);if(!n||!n.contains(a))endCell()}},0)});
stage.addEventListener('keydown',ev=>{const mod=ev.ctrlKey||ev.metaKey,k=ev.key.toLowerCase();
 if(editing){
  if(ev.key==='Escape'){ev.preventDefault();ev.stopPropagation();const id=editing;endEdit();sel=[id];drawSel()}
  else if(mod&&['b','i','u'].includes(k)){ev.preventDefault();ev.stopPropagation();const p={b:'bold',i:'italic',u:'underline'}[k],e=getEl(editing),n=nodeOf(e.id);e[p]=!e[p];
   n.style.fontWeight=e.bold?700:400;n.style.fontStyle=e.italic?'italic':'';n.style.textDecoration=e.underline?'underline':'';renderProps()}
 }else if(cellEd){
  if(ev.key==='Escape'){ev.preventDefault();ev.stopPropagation();endCell();drawSel()}
  else if(ev.key==='Tab'){ev.preventDefault();ev.stopPropagation();cellTab(ev.shiftKey)}
 }});

/* 글자·표 칸 편집 */
function selectAllIn(el){const r=document.createRange();r.selectNodeContents(el);const s=getSelection();s.removeAllRanges();s.addRange(r)}
function startEdit(id){const e=getEl(id);if(e&&e.type==='html')return startHtmlEdit(e);if(!e||e.type!=='text')return;endEdit();endCell();editing=id;sel=[id];
 const n=nodeOf(id);n.classList.remove('ph');const tx=n.firstElementChild;tx.classList.remove('empty');tx.contentEditable='true';tx.spellcheck=false;
 drawSel();tx.focus({preventScroll:true});selectAllIn(tx);renderProps()}
function endEdit(){if(!editing)return;const id=editing;editing=null;const e=getEl(id),n=nodeOf(id);
 if(e&&n&&e.type==='html'){endHtmlEdit(e,n);drawSel();return}
 if(e&&n){const tx=n.firstElementChild;const t=getText(tx);tx.contentEditable='false';e.text=t;replaceNode(e);commit();updateThumb(cur)}drawSel()}
function startHtmlEdit(e){endEdit();endCell();const n=nodeOf(e.id),f=n&&n.querySelector('iframe');let d=null;try{d=f&&f.contentDocument}catch{}
 if(!d||!d.body||d.readyState!=='complete'){toast('장표를 불러오는 중이에요. 잠시 뒤 다시 두 번 클릭하세요');return}
 editing=e.id;sel=[e.id];f.style.pointerEvents='auto';d.body.contentEditable='true';d.body.spellcheck=false;drawSel();
 if(!f._wired){f._wired=1;
  d.addEventListener('keydown',ev=>{if(ev.key==='Escape'){ev.preventDefault();const id=editing;endEdit();if(id){sel=[id];drawSel()}}});
  d.addEventListener('paste',ev=>{ev.preventDefault();const t=(ev.clipboardData&&ev.clipboardData.getData('text/plain'))||'';d.execCommand('insertText',false,t)});
  f.contentWindow.addEventListener('blur',()=>setTimeout(()=>{if(editing===e.id&&document.activeElement!==f)endEdit()},0))}
 f.focus();d.body.focus();renderProps();toast('글자를 고친 뒤 바깥을 누르거나 Esc를 누르세요')}
function endHtmlEdit(e,n){const f=n.querySelector('iframe');try{const d=f.contentDocument;d.body.removeAttribute('contenteditable');d.querySelectorAll('.hx-flex,.hx-block').forEach(x=>x.classList.remove('hx-flex','hx-block'));
 const b=cleanHtml(d.body.innerHTML);if(b!==e.body){e.body=b;e.hed=1;commit();updateThumb(cur)}}catch{}replaceNode(e)}
function startCell(id,td){endEdit();endCell();cellEd={id,r:+td.dataset.r,c:+td.dataset.c};lastCell={...cellEd};sel=[id];td.contentEditable='true';drawSel();td.focus({preventScroll:true});selectAllIn(td);renderProps()}
function endCell(){if(!cellEd)return;const{id,r,c}=cellEd;cellEd=null;const e=getEl(id),n=nodeOf(id);const td=n&&n.querySelector(`td[data-r="${r}"][data-c="${c}"]`);
 if(e&&td){td.contentEditable='false';const t=getText(td);if(e.rows[r]&&t!==e.rows[r][c]){e.rows[r][c]=t;commit();updateThumb(cur)}}drawSel()}
function cellTab(back){const{id,r,c}=cellEd,e=getEl(id);endCell();const R=e.rows.length,C=e.rows[0].length;let nr=r,nc=c+(back?-1:1);
 if(nc>=C){nc=0;nr++}if(nc<0){nc=C-1;nr--}if(nr<0){nr=0;nc=0}
 if(nr>=R){e.rows.push(Array(C).fill(''));e.h+=Math.round(e.h/R);replaceNode(e);commit()}
 const td=nodeOf(id).querySelector(`td[data-r="${nr}"][data-c="${nc}"]`);td&&startCell(id,td)}

/* ---------- 요소 추가·조작 ---------- */
function addEl(e){endEdit();endCell();focusArea='stage';curSlide().els.push(e);sel=[e.id];renderStage();commit();updateThumb(cur);renderProps();return e}
const cascade=()=>(curSlide().els.length%6)*18;
function addText(text){const o=cascade();const e=addEl(T({x:340+o,y:290+o,w:600,h:text?clamp(60+Math.ceil(text.length/26)*42,90,460):100,text:text||'',fs:30,ph:'텍스트를 입력하세요'}));if(!text)startEdit(e.id)}
function addShape(kind){const o=cascade(),sz={line:[320,24],aline:[320,24],ellipse:[200,200],star:[200,200],arrow:[260,120],tri:[220,190]}[kind]||[280,170];
 const lineish=/line/.test(kind);addEl(mk('shape',{shape:kind,x:Math.round((W-sz[0])/2)+o,y:Math.round((H-sz[1])/2)+o,w:sz[0],h:sz[1],fill:lineish?'none':'t:accent',stroke:'t:text',sw:lineish?4:0}))}
function addTable(){const o=cascade();addEl(mk('table',{x:140+o,y:200+o,w:1000,h:280,rows:[['항목','내용','비고'],['','',''],['','',''],['','','']]}))}
function delSel(){if(!sel.length)return;const S=new Set(sel);curSlide().els=curSlide().els.filter(e=>!S.has(e.id));sel=[];commit();renderStage();renderProps();updateThumb(cur)}
function dupSel(){const add=sel.map(getEl).filter(Boolean).map(e=>Object.assign(clone(e),{id:uid(),x:e.x+20,y:e.y+20}));if(!add.length)return;curSlide().els.push(...add);sel=add.map(e=>e.id);commit();renderStage();renderProps();updateThumb(cur)}
function zOrder(kind){const s=curSlide(),a=s.els,S=new Set(sel);
 if(kind==='front')s.els=[...a.filter(e=>!S.has(e.id)),...a.filter(e=>S.has(e.id))];
 else if(kind==='back')s.els=[...a.filter(e=>S.has(e.id)),...a.filter(e=>!S.has(e.id))];
 else if(kind==='fwd'){for(let i=a.length-2;i>=0;i--)if(S.has(a[i].id)&&!S.has(a[i+1].id))[a[i],a[i+1]]=[a[i+1],a[i]]}
 else for(let i=1;i<a.length;i++)if(S.has(a[i].id)&&!S.has(a[i-1].id))[a[i],a[i-1]]=[a[i-1],a[i]];
 commit();renderStage();updateThumb(cur);renderProps()}
function alignSel(a){const els=sel.map(getEl).filter(Boolean);if(!els.length)return;const r=els.length===1?{x:0,y:0,w:W,h:H}:bbox(els);
 els.forEach(e=>{if(a==='l')e.x=r.x;if(a==='c')e.x=Math.round(r.x+r.w/2-e.w/2);if(a==='r')e.x=r.x+r.w-e.w;if(a==='t')e.y=r.y;if(a==='m')e.y=Math.round(r.y+r.h/2-e.h/2);if(a==='b')e.y=r.y+r.h-e.h;posNode(e)});
 drawSel();commit();updateThumb(cur);renderProps()}
function distSel(dir){const els=sel.map(getEl).filter(Boolean);if(els.length<3)return;const X=dir==='h'?'x':'y',Z=dir==='h'?'w':'h';els.sort((a,b)=>a[X]-b[X]);
 const f=els[0],l=els[els.length-1],gap=(l[X]+l[Z]-f[X]-els.reduce((s,e)=>s+e[Z],0))/(els.length-1);let p=f[X];els.forEach(e=>{e[X]=Math.round(p);p+=e[Z]+gap;posNode(e)});drawSel();commit();updateThumb(cur)}
function tblOp(op){const e=getEl(sel[0]);if(!e||e.type!=='table')return;endCell();const C=e.rows[0].length,R=e.rows.length,at=lastCell&&lastCell.id===e.id?lastCell:null;
 if(op==='row+'){e.rows.splice(at?at.r+1:R,0,Array(C).fill(''));e.h=Math.min(H*2,e.h+Math.round(e.h/R))}
 if(op==='row-'&&R>1){e.rows.splice(at?Math.min(at.r,R-1):R-1,1);e.h=Math.max(40,e.h-Math.round(e.h/R))}
 if(op==='col+')e.rows.forEach(r=>r.splice(at?at.c+1:C,0,''));
 if(op==='col-'&&C>1)e.rows.forEach(r=>r.splice(at?Math.min(at.c,C-1):C-1,1));
 lastCell=null;replaceNode(e);drawSel();commit();updateThumb(cur)}

/* 이미지 */
const imgInput=Object.assign(document.createElement('input'),{type:'file',accept:'image/*'});let imgTarget='new';
function pickImage(t){imgTarget=t;imgInput.value='';imgInput.multiple=t==='new';imgInput.click()}
imgInput.onchange=async()=>{for(const f of[...imgInput.files])await useImageFile(f,imgTarget)};
const fileToData=f=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(f)});
async function readImage(file){const url=URL.createObjectURL(file);try{
 const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=url});
 const w=img.naturalWidth||800,h=img.naturalHeight||600;
 if(file.type==='image/svg+xml')return{data:await fileToData(file),w,h};
 const k=Math.min(1,2000/Math.max(w,h));if(k===1&&file.size<1.5e6&&/png|jpe?g|gif|webp/.test(file.type))return{data:await fileToData(file),w,h};
 const cw=Math.round(w*k),ch=Math.round(h*k),cv=document.createElement('canvas');cv.width=cw;cv.height=ch;cv.getContext('2d').drawImage(img,0,0,cw,ch);
 return{data:cv.toDataURL(/png|gif|webp/.test(file.type)?'image/png':'image/jpeg',.88),w:cw,h:ch};
}finally{URL.revokeObjectURL(url)}}
async function useImageFile(file,target){
 if(!file||!/^image\//.test(file.type))return;let im;try{im=await readImage(file)}catch{toast('이미지를 읽지 못했어요');return}
 const id='a'+uid();assets[id]=im.data;
 if(target==='bg'){curSlide().bgImg=id;renderStage();commit();updateThumb(cur);renderProps();return}
 if(target==='logo'){deck.master.logo=id;commit();renderAll();masterRefresh&&masterRefresh();return}
 if(target==='replace'){const e=getEl(sel[0]);if(e&&e.type==='image'){e.src=id;e.ar=im.w/im.h;replaceNode(e);commit();updateThumb(cur)}return}
 const ar=im.w/im.h;let w=Math.min(W*.6,im.w),h=w/ar;if(h>H*.7){h=H*.7;w=h*ar}const o=cascade();
 addEl(mk('image',{src:id,ar,x:Math.round((W-w)/2)+o,y:Math.round((H-h)/2)+o,w:Math.round(w),h:Math.round(h)}));
}

/* 복사·붙여넣기 */
function usedAssets(d=deck,map=assets){const ids=new Set();if(d.master&&d.master.logo)ids.add(d.master.logo);d.slides.forEach(s=>{if(s.bgImg)ids.add(s.bgImg);(s.els||[]).forEach(e=>{if(e.type==='image'&&e.src)ids.add(e.src)})});const o={};ids.forEach(id=>{if(map[id])o[id]=map[id]});return o}
function copySel(){
 if(focusArea==='slides'){const s=curSlide();clip={kind:'slide',id:uid(),slide:clone(s),assets:usedAssets({slides:[s]}),hdocs:usedHdocs({slides:[s]})};return true}
 const els=sel.map(getEl).filter(Boolean);if(!els.length)return false;
 clip={kind:'els',id:uid(),els:clone(els),assets:usedAssets({slides:[{els}]}),hdocs:usedHdocs({slides:[{els}]}),n:0};return true}
function pasteClip(){if(!clip)return;Object.assign(assets,clip.assets);Object.assign(hdocs,clip.hdocs||{});
 if(clip.kind==='slide'){const s=clone(clip.slide);s.id=uid();s.els.forEach(e=>e.id=uid());deck.slides.splice(cur+1,0,s);cur++;sel=[];commit();renderAll();return}
 clip.n++;const o=clip.n*20,els=clone(clip.els).map(e=>Object.assign(e,{id:uid(),x:e.x+o,y:e.y+o}));curSlide().els.push(...els);sel=els.map(e=>e.id);commit();renderStage();renderProps();updateThumb(cur)}
const editorIdle=t=>!SH.on&&!modals.length&&!isTyping(t);
document.addEventListener('copy',ev=>{if(!editorIdle(ev.target)||!copySel())return;ev.preventDefault();ev.clipboardData.setData('text/plain','WEBSLIDE:'+clip.id)});
document.addEventListener('cut',ev=>{if(!editorIdle(ev.target)||!copySel())return;ev.preventDefault();ev.clipboardData.setData('text/plain','WEBSLIDE:'+clip.id);if(clip.kind==='slide')delSlide(cur);else delSel()});
document.addEventListener('paste',ev=>{if(!editorIdle(ev.target))return;const dt=ev.clipboardData;if(!dt)return;
 const files=[...dt.items].filter(it=>it.kind==='file'&&/^image\//.test(it.type)).map(it=>it.getAsFile()).filter(Boolean);
 if(files.length){ev.preventDefault();files.forEach(f=>useImageFile(f,'new'));return}
 const t=dt.getData('text/plain');if(clip&&t==='WEBSLIDE:'+clip.id){ev.preventDefault();pasteClip();return}
 if(t&&t.trim()){ev.preventDefault();addText(t.trim())}});

/* ---------- 슬라이드 목록 ---------- */
function setTs(){const b=thumbs.querySelector('.bx');if(b&&b.clientWidth)thumbs.style.setProperty('--ts',b.clientWidth/W)}
new ResizeObserver(setTs).observe(thumbs);
function renderThumbs(){
 const g=JSON.stringify(deck.theme)+JSON.stringify(deck.master)+deck.id,old=new Map($$('.th',thumbs).map(t=>[t.dataset.id,t]));
 if(renderThumbs.g!==g){renderThumbs.g=g;old.clear();thumbs.innerHTML=''}
 $$('.dropline',thumbs).forEach(x=>x.remove());
 deck.slides.forEach((s,i)=>{let t=old.get(s.id);old.delete(s.id);
  if(!t){t=document.createElement('div');t.dataset.id=s.id;t.tabIndex=0;t.setAttribute('role','option');t.innerHTML=`<span class="no"></span><div class="bx"></div><button class="mo" aria-label="슬라이드 메뉴">${ic('more')}</button>`}
  t.className='th'+(i===cur?' on':'')+(s.hidden?' hid':'');t.dataset.i=i;t.setAttribute('aria-label',`슬라이드 ${i+1}`);t.querySelector('.no').textContent=i+1;
  if(thumbs.children[i]!==t)thumbs.insertBefore(t,thumbs.children[i]||null);
  const sig=JSON.stringify(s)+'|'+i;if(t._sig!==sig){t._sig=sig;const bx=t.querySelector('.bx');bx.innerHTML='';const n=buildSlide(s,{deck,assets,mode:'thumb',index:i});bx.appendChild(n);fitAll(n)}});
 old.forEach(t=>t.remove());
 $('#slideCount').textContent=deck.slides.length+'장';setTs();
}
const thQ=new Set();let thT=0;
function updateThumb(i){thQ.add(i);clearTimeout(thT);thT=setTimeout(()=>{thQ.forEach(k=>{const t=$$('.th',thumbs)[k];if(!t||!deck.slides[k])return;const bx=t.querySelector('.bx');bx.innerHTML='';const n=buildSlide(deck.slides[k],{deck,assets,mode:'thumb',index:k});bx.appendChild(n);fitAll(n);t._sig=JSON.stringify(deck.slides[k])+'|'+k});thQ.clear()},150)}
function slideMenu(i){const n=deck.slides.length;return[{l:'새 슬라이드',ic:'plus',act:()=>addSlide('content',i+1)},{l:'슬라이드 복제',k:'Ctrl+D',ic:'copy',act:()=>dupSlide(i)},{l:deck.slides[i].hidden?'숨기기 해제':'발표할 때 숨기기',act:()=>toggleHidden(i)},'-',
 {l:'위로 이동',dis:i===0,act:()=>moveSlide(i,i-1)},{l:'아래로 이동',dis:i===n-1,act:()=>moveSlide(i,i+1)},'-',{l:'여기서부터 발표',ic:'play',act:()=>startShow(i)},{l:'슬라이드 삭제',k:'Delete',ic:'trash',dis:n<2,danger:true,act:()=>delSlide(i)}]}
thumbs.addEventListener('pointerdown',ev=>{
 const t=ev.target.closest('.th');if(!t)return;const i=+t.dataset.i;
 if(ev.target.closest('.mo')){ev.stopPropagation();goSlide(i);openMenu(slideMenu(i),ev.target.closest('.mo'));return}
 if(ev.button===2){goSlide(i);return}
 const x0=ev.clientX,y0=ev.clientY;let dragging=false,to=i,line=null;
 drag(thumbs,ev,e2=>{if(e2.pointerType==='touch')return;if(!dragging&&Math.hypot(e2.clientX-x0,e2.clientY-y0)<6)return;dragging=true;
  const hor=getComputedStyle(thumbs).flexDirection==='row',items=$$('.th',thumbs);to=items.length;
  for(let k=0;k<items.length;k++){const r=items[k].getBoundingClientRect();if((hor?e2.clientX:e2.clientY)<(hor?r.left+r.width/2:r.top+r.height/2)){to=k;break}}
  line=line||Object.assign(document.createElement('div'),{className:'dropline'});to<items.length?thumbs.insertBefore(line,items[to]):thumbs.appendChild(line);
 },e2=>{line&&line.remove();if(e2.type==='pointercancel')return;if(dragging){const t2=to>i?to-1:to;if(t2!==i)moveSlide(i,t2)}else goSlide(i)});
});
thumbs.addEventListener('contextmenu',ev=>{const t=ev.target.closest('.th');if(!t)return;ev.preventDefault();const i=+t.dataset.i;goSlide(i);openMenu(slideMenu(i),{x:ev.clientX,y:ev.clientY})});
$('#slides').addEventListener('pointerdown',()=>{focusArea='slides'},true);
$('#center').addEventListener('pointerdown',()=>{focusArea='stage'},true);
function goSlide(i){endEdit();endCell();cur=clamp(i,0,deck.slides.length-1);sel=[];renderStage();$$('.th',thumbs).forEach((t,k)=>t.classList.toggle('on',k===cur));
 $('#notes').value=curSlide().notes||'';renderProps();const t=$$('.th',thumbs)[cur];t&&t.scrollIntoView({block:'nearest',inline:'nearest'})}
function addSlide(layout,at=cur+1){endEdit();endCell();deck.slides.splice(at,0,mkSlide(layout));cur=at;sel=[];commit();renderAll()}
function dupSlide(i){const s=clone(deck.slides[i]);s.id=uid();s.els.forEach(e=>e.id=uid());deck.slides.splice(i+1,0,s);cur=i+1;sel=[];commit();renderAll()}
function delSlide(i){if(deck.slides.length<2){toast('슬라이드는 한 장 이상 있어야 해요');return}deck.slides.splice(i,1);if(i<cur)cur--;cur=clamp(cur,0,deck.slides.length-1);sel=[];commit();renderAll()}
function moveSlide(a,b){if(b<0||b>=deck.slides.length)return;const[s]=deck.slides.splice(a,1);deck.slides.splice(b,0,s);cur=b;commit();renderAll()}
function toggleHidden(i){deck.slides[i].hidden=!deck.slides[i].hidden;commit();renderThumbs();renderProps()}

/* ---------- 속성 패널 ---------- */
const nf=(k,l,v,o={})=>`<label class="nf"><span>${l}</span><input id="p-${k}" type="number" data-k="${k}" ${o.t?`data-t="${o.t}"`:''} value="${v}" ${o.step?`step="${o.step}"`:''} ${o.min!=null?`min="${o.min}"`:''} ${o.max!=null?`max="${o.max}"`:''} inputmode="decimal"></label>`;
function cf(k,l,v,none,scope='e'){const th=deck.theme,hex=/^#[0-9a-f]{6}$/i.test(v||'');
 return`<div class="cf" data-k="${k}" data-scope="${scope}"><div class="cfl">${l}</div><div class="sw">${TOK.map(([t,n])=>`<button type="button" data-c="t:${t}" title="테마 ${n}" aria-label="테마 ${n}" style="background:${th.c[t]}" class="${v==='t:'+t?'on':''}"></button>`).join('')}${none?`<button type="button" data-c="none" class="nonec ${!v||v==='none'?'on':''}" title="${none}" aria-label="${none}"></button>`:''}<input id="p-${k}-c" type="color" data-k="${k}" data-scope="${scope}" value="${hex?v:(/^#/.test(col(v,th))?col(v,th):'#ffffff')}" title="색 직접 고르기" class="${hex?'on':''}"></div></div>`}
const seg=(k,v,opts,scope='e')=>`<div class="seg">${opts.map(([val,lab,t])=>`<button type="button" data-set="${k}" data-v="${val}" data-scope="${scope}" class="${String(v)===String(val)?'on':''}" ${t?`title="${t}" aria-label="${t}"`:''}>${lab}</button>`).join('')}</div>`;
const ck=(k,l,v,scope='e')=>`<label class="ck"><input id="p-${k}" type="checkbox" data-k="${k}" data-scope="${scope}" ${v?'checked':''}>${l}</label>`;
const selF=(k,v,opts,scope='e')=>`<select class="s" id="p-${k}" data-k="${k}" data-scope="${scope}">${opts.map(([val,lab])=>`<option value="${val}" ${String(v)===String(val)?'selected':''}>${lab}</option>`).join('')}</select>`;
const fontOpts=[['title','테마 제목 글꼴'],['body','테마 본문 글꼴'],...Object.entries(FONTS).map(([k,f])=>[k,f.n])];
function renderProps(){
 const els=sel.map(getEl).filter(Boolean),x=`<button class="b sm nar" data-act="closeProps" aria-label="속성 닫기">${ic('x')}</button>`;let h='';
 if(!els.length){const s=curSlide();
  h=`<h3>슬라이드 ${cur+1}${x}</h3><h4>배경</h4>${cf('bg','배경색',s.bg,'테마 배경','s')}
  <div class="row"><button class="bt" data-act="bgImg">${ic('image')}배경 이미지</button>${s.bgImg?'<button class="bt dan" data-act="bgImgDel">이미지 빼기</button>':''}</div>
  <h4>전환 효과</h4>${selF('transition',s.transition,[['none','없음'],['fade','페이드'],['push','밀어내기'],['zoom','확대']],'s')}
  <div class="row" style="margin-top:6px"><button class="bt" data-act="transAll">모든 슬라이드에 적용</button></div>
  ${ck('hidden','발표할 때 이 슬라이드 숨기기',s.hidden,'s')}
  <h4>디자인</h4><div class="row"><button class="bt" data-act="theme">${ic('theme')}테마 · ${esc(deck.theme.n)}</button><button class="bt" data-act="master">${ic('master')}마스터</button></div>
  <h4>도움말</h4><p class="hint">빈 곳을 끌면 여러 요소를 한 번에 골라요. Shift로 추가 선택, Alt를 누르고 끌면 스냅이 꺼져요. 이미지·HTML 발표자료·.json 파일은 끌어다 놓으면 바로 열려요.</p><button class="bt" data-act="keys">${ic('key')}단축키 보기</button>`;
 }else{
  const one=els.length===1?els[0]:null,type=els.every(e=>e.type===els[0].type)?els[0].type:null,e=els[0];
  h=`<h3>${one?TYPE_N[one.type]:els.length+'개 선택'}${x}</h3>`;
  if(one)h+=`<h4>위치와 크기</h4><div class="g2">${nf('x','X',e.x)}${nf('y','Y',e.y)}${nf('w','너비',e.w,{min:1})}${nf('h','높이',e.h,{min:1})}${nf('rot','회전',e.rot||0,{min:-360,max:360})}${nf('op','투명도 %',Math.round((1-(e.op??1))*100),{t:'tp',min:0,max:100})}</div>`;
  h+=`<h4>${els.length>1?'선택 요소끼리 맞춤':'슬라이드에 맞춤'}</h4><div class="g6">${[['l','왼쪽'],['c','가운데'],['r','오른쪽'],['t','위'],['m','중간'],['b','아래']].map(([a,n])=>`<button class="ib" data-act="al-${a}" title="${n} 맞춤" aria-label="${n} 맞춤">${ic('al'+a.toUpperCase())}</button>`).join('')}</div>`;
  if(els.length>2)h+=`<div class="g2" style="margin-top:6px"><button class="bt" data-act="dist-h">가로 간격 같게</button><button class="bt" data-act="dist-v">세로 간격 같게</button></div>`;
  if(type==='text'){h+=`<div class="row" style="margin-top:12px"><button class="bt" data-act="edit">${ic('text')}글자 편집</button></div>
   <h4>글꼴</h4>${selF('font',e.font,fontOpts)}<div class="row" style="margin-top:6px">${nf('fs','크기',e.fs,{min:6,max:400})}<div class="seg" style="flex:1;margin:0">${[['bold','<b>B</b>','굵게'],['italic','<i>I</i>','기울임'],['underline','<u>U</u>','밑줄']].map(([k,l,t])=>`<button type="button" data-tog="${k}" class="${e[k]?'on':''}" title="${t}" aria-label="${t}">${l}</button>`).join('')}</div></div>
   ${cf('color','글자색',e.color)}<h4>문단</h4>${seg('align',e.align,[['left',ic('tL'),'왼쪽 정렬'],['center',ic('tC'),'가운데 정렬'],['right',ic('tR'),'오른쪽 정렬']])}${seg('valign',e.valign,[['top','위'],['middle','가운데'],['bottom','아래']])}
   <div class="g2">${nf('lh','줄 간격',e.lh,{step:.05,min:.8,max:3})}${nf('pad','안쪽 여백',e.pad??10,{min:0})}</div>${ck('bullet','글머리 기호',e.bullet)}${ck('autofit','넘치면 글자 자동 축소',e.autofit)}
   <h4>상자</h4>${cf('fill','채우기',e.fill,'채우기 없음')}${cf('stroke','테두리 색',e.stroke)}<div class="g2">${nf('sw','테두리 두께',e.sw||0,{min:0,max:40})}${nf('radius','모서리',e.radius||0,{min:0})}</div>`}
  else if(type==='shape'){const li=/line/.test(e.shape);h+=`<h4>도형</h4>${selF('shape',e.shape,SHAPES)}${li?'':cf('fill','채우기',e.fill,'채우기 없음')}${cf('stroke',li?'선 색':'테두리 색',e.stroke)}${nf('sw',li?'선 두께':'테두리 두께',e.sw||0,{min:0,max:60})}`}
  else if(type==='image')h+=`<h4>이미지</h4>${seg('fit',e.fit,[['cover','꽉 채우기'],['contain','전체 보이기']])}<div class="g2">${nf('radius','모서리',e.radius||0,{min:0})}${nf('sw','테두리',e.sw||0,{min:0})}</div>${cf('stroke','테두리 색',e.stroke)}<div class="row">${one?'<button class="bt" data-act="replaceImg">이미지 바꾸기</button><button class="bt" data-act="natSize">원래 비율로</button>':''}</div>`;
  else if(type==='table')h+=`<h4>표</h4>${nf('fs','글자 크기',e.fs,{min:8,max:120})}${cf('color','글자색',e.color)}${ck('head','첫 행을 머리글로',e.head)}${cf('headFill','머리글 색',e.headFill)}${ck('band','줄무늬 행',e.band)}${cf('stroke','선 색',e.stroke)}
   ${one?`<div class="g2"><button class="bt" data-act="row+">행 추가</button><button class="bt" data-act="row-">행 삭제</button><button class="bt" data-act="col+">열 추가</button><button class="bt" data-act="col-">열 삭제</button></div><p class="hint">칸을 두 번 클릭하면 고칠 수 있어요. Tab으로 다음 칸, 마지막 칸에서 Tab을 누르면 행이 늘어나요.</p>`:''}`;
  if(type==='html')h+=`<h4>HTML 장표</h4><p class="hint">가져온 HTML을 원본 디자인 그대로 보여 줘요.${e.steps?` 발표할 때 순차 등장 ${e.steps}단계가 있어요.`:''} 두 번 클릭하면 글자를 고칠 수 있어요. 움직이는 효과는 편집 화면에선 멈춰 있고 발표할 때 움직여요.</p><div class="row"><button class="bt" data-act="edit">${ic('text')}글자 고치기</button>${one?`<button class="bt" data-act="hconv">편집 가능하게 변환</button>`:''}</div>${one&&hdocs[e.doc]&&hdocs[e.doc].live?`<label class="ck" style="margin-top:8px"><input type="checkbox" data-hrun${hdocs[e.doc].norun?'':' checked'}>발표할 때 원본 스크립트 실행 (숫자 채우기·차트 같은 움직임)</label>`:''}`;
  const ord=one&&e.anim?curSlide().els.filter(z=>z.anim).indexOf(e)+1:0;
  h+=`<h4>등장 효과 (발표할 때)</h4>${selF('anim',e.anim||'',[['','없음'],['fade','나타내기'],['up','올라오기'],['zoom','확대']])}${ord?`<p class="hint">클릭 ${ord}번째에 나타나요. 순서는 정렬 순서(앞·뒤)를 따라요.</p>`:''}`;
  h+=`<h4>정렬 순서</h4><div class="g4">${[['front','맨 앞'],['fwd','앞으로'],['bwd','뒤로'],['back','맨 뒤']].map(([a,l])=>`<button class="bt" data-act="z-${a}">${l}</button>`).join('')}</div>
  <div class="row" style="margin-top:14px"><button class="bt" data-act="dup">${ic('copy')}복제</button><button class="bt dan" data-act="del">${ic('trash')}삭제</button></div>`;
 }
 props.innerHTML=h;
}
function readV(t){if(t.type==='checkbox')return t.checked;if(t.type==='number'){const v=parseFloat(t.value);if(isNaN(v))return null;return t.dataset.t==='tp'?clamp(1-v/100,0,1):v}return t.value}
function setProp(scope,k,v,done){
 if(v===null||v===undefined)return;
 if(scope==='s'){curSlide()[k]=v==='none'?'':v;renderStage();if(k==='hidden')renderThumbs()}
 else{const els=sel.map(getEl).filter(Boolean);els.forEach(e=>{if(!(k in e)&&!['fill','stroke'].includes(k))return;let val=v;if(k==='w'||k==='h')val=Math.max(1,v);if(k==='fs')val=clamp(v,4,600);e[k]=val});els.forEach(replaceNode);drawSel()}
 if(done){commit('p:'+scope+k);updateThumb(cur)}
}
props.addEventListener('input',ev=>{const t=ev.target;if(!t.dataset.k||t.type==='checkbox'||t.tagName==='SELECT')return;setProp(t.dataset.scope||'e',t.dataset.k,readV(t),false)});
props.addEventListener('change',ev=>{const t=ev.target;
 if(t.hasAttribute('data-hrun')){const e=getEl(sel[0]),d=e&&hdocs[e.doc];if(d){if(t.checked)delete d.norun;else d.norun=true;scheduleSave();toast(t.checked?'발표할 때 원본 스크립트를 실행해요':'발표할 때 스크립트 없이 CSS 움직임만 보여요')}return}
 if(!t.dataset.k)return;setProp(t.dataset.scope||'e',t.dataset.k,readV(t),true);if(t.type==='checkbox'||t.tagName==='SELECT'||t.type==='color')renderProps()});
props.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b||!props.contains(b))return;
 if(b.dataset.c!==undefined){const box=b.closest('.cf');setProp(box.dataset.scope,box.dataset.k,b.dataset.c,true);renderProps();return}
 if(b.dataset.set){setProp(b.dataset.scope,b.dataset.set,b.dataset.v,true);renderProps();return}
 if(b.dataset.tog){const e=getEl(sel[0]);if(!e)return;const p=b.dataset.tog;
  if(editing){e[p]=!e[p];const n=nodeOf(e.id);n.style.fontWeight=e.bold?700:400;n.style.fontStyle=e.italic?'italic':'';n.style.textDecoration=e.underline?'underline':'';b.classList.toggle('on',e[p]);return}
  setProp('e',p,!e[p],true);renderProps();return}
 if(b.dataset.act)act(b.dataset.act)});
function act(a){
 if(a.startsWith('al-'))return alignSel(a.slice(3));if(a.startsWith('dist-'))return distSel(a.slice(5));if(a.startsWith('z-'))return zOrder(a.slice(2));
 if(/^(row|col)[+-]$/.test(a))return tblOp(a);
 const m={closeProps:()=>props.classList.remove('open'),dup:dupSel,del:delSel,edit:()=>sel[0]&&startEdit(sel[0]),replaceImg:()=>pickImage('replace'),
  natSize:()=>{const e=getEl(sel[0]);if(e){e.h=Math.round(e.w/(e.ar||1.5));replaceNode(e);drawSel();commit();updateThumb(cur);renderProps()}},
  bgImg:()=>pickImage('bg'),bgImgDel:()=>{curSlide().bgImg='';renderStage();commit();updateThumb(cur);renderProps()},
  transAll:()=>{const t=curSlide().transition;deck.slides.forEach(s=>s.transition=t);commit();toast('모든 슬라이드에 같은 전환 효과를 적용했어요')},
  theme:themeDlg,master:masterDlg,keys:keysDlg,hconv:convertHtmlEl};
 m[a]&&m[a]();
}

/* ---------- 실행취소·저장 ---------- */
function commit(key){
 const snap=JSON.stringify(deck);if(snap===hist[hi])return;const now=Date.now();
 if(!backedUp&&hist[0]){backedUp=true;addVersion('열 때 자동 백업',true,JSON.parse(hist[0]))}
 if(key&&key===lastKey&&now-lastT<900&&hi>0)hist[hi]=snap;
 else{hist=hist.slice(0,hi+1);hist.push(snap);if(hist.length>200)hist.shift();if(snap.length>2e5){let t=hist.reduce((a,x)=>a+x.length,0);while(hist.length>5&&t>6e7)t-=hist.shift().length}hi=hist.length-1}
 lastKey=key||'';lastT=now;dirty=true;scheduleSave();updUndo();
}
function restore(){deck=JSON.parse(hist[hi]);lastKey='';cur=clamp(cur,0,deck.slides.length-1);editing=null;cellEd=null;renderAll();scheduleSave();updUndo()}
function undo(){endEdit();endCell();if(hi>0){hi--;restore()}}
function redo(){if(hi<hist.length-1){hi++;restore()}}
function updUndo(){$('#bUndo').disabled=hi<=0;$('#bRedo').disabled=hi>=hist.length-1}

const DB={db:null,ok:false,
 async open(){try{this.db=await new Promise((res,rej)=>{const r=indexedDB.open('webslide',1);r.onupgradeneeded=()=>{const d=r.result;d.createObjectStore('decks',{keyPath:'id'});d.createObjectStore('versions',{keyPath:'vid'});d.createObjectStore('kv')};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);setTimeout(()=>rej(new Error('timeout')),4000)});this.ok=true}catch{this.ok=false}},
 run(store,mode,fn){return new Promise((res,rej)=>{const t=this.db.transaction(store,mode);const r=fn(t.objectStore(store));t.oncomplete=()=>res(r&&r.result);t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)})},
 get(s,k){return this.run(s,'readonly',o=>o.get(k))},put(s,v,k){return this.run(s,'readwrite',o=>k===undefined?o.put(v):o.put(v,k))},
 del(s,k){return this.run(s,'readwrite',o=>o.delete(k))},all(s){return this.run(s,'readonly',o=>o.getAll())}};
const hhmm=d=>d.toTimeString().slice(0,5);
const fmtDate=t=>new Date(t).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'});
function setSave(t,w){const s=$('#saveState');s.textContent=t;s.classList.toggle('warn',!!w)}
let saveT=0,pending=false;
function scheduleSave(){pending=true;clearTimeout(saveT);if(DB.ok)setSave('저장 중…');saveT=setTimeout(saveNow,600)}
async function saveNow(){clearTimeout(saveT);if(!deck)return;if(!DB.ok){setSave('자동저장 꺼짐 · 파일로 저장하세요',true);return}
 try{await DB.put('decks',{id:deck.id,title:deck.title,updated:Date.now(),n:deck.slides.length,deck,assets:usedAssets(),hdocs:usedHdocs()});await DB.put('kv',deck.id,'last');pending=false;setSave('저장됨 '+hhmm(new Date()));
  if(dirty&&Date.now()-lastAuto>10*60e3){lastAuto=Date.now();dirty=false;addVersion('자동 백업',true)}}
 catch(e){setSave(e&&e.name==='QuotaExceededError'?'저장 공간 부족 · 파일로 저장하세요':'저장 실패',true)}}
async function addVersion(name,auto,d){if(!DB.ok)return;const dk=d||clone(deck);
 try{await DB.put('versions',{vid:Date.now().toString(36)+uid(),deckId:deck.id,name,auto:!!auto,t:Date.now(),n:dk.slides.length,deck:dk,assets:usedAssets(dk),hdocs:usedHdocs(dk)});
  if(auto){const autos=(await DB.all('versions')).filter(v=>v.deckId===deck.id&&v.auto).sort((a,b)=>b.t-a.t);for(const v of autos.slice(10))await DB.del('versions',v.vid)}}catch{}}
addEventListener('pagehide',()=>{if(SH.mode==='audience')return;endEdit();if(pending)saveNow()});

/* ---------- 메뉴·대화상자·알림 ---------- */
const menu=$('#menu');
function openMenu(items,at){
 menu.innerHTML='';
 items.forEach(it=>{if(it==='-'){menu.appendChild(document.createElement('hr'));return}if(it.head){const d=document.createElement('div');d.className='mh';d.textContent=it.head;menu.appendChild(d);return}
  const b=document.createElement('button');b.type='button';b.setAttribute('role','menuitem');
  if(it.node)b.appendChild(it.node);else if(it.ic)b.insertAdjacentHTML('beforeend',ic(it.ic));
  b.insertAdjacentHTML('beforeend',`<span>${esc(it.l)}</span>`+(it.k?`<kbd>${esc(it.k)}</kbd>`:''));
  if(it.dis)b.disabled=true;if(it.danger)b.classList.add('dan');b.onclick=()=>{closeMenu();it.act()};menu.appendChild(b)});
 menu.classList.add('on');menuOpen=true;
 const r=at.getBoundingClientRect?at.getBoundingClientRect():{left:at.x,top:at.y,bottom:at.y};
 const mw=menu.offsetWidth,mh=menu.offsetHeight;let x=r.left,y=r.bottom+4;
 if(x+mw>innerWidth-8)x=innerWidth-mw-8;if(y+mh>innerHeight-8)y=Math.max(8,r.top-mh-4);
 menu.style.left=Math.max(8,x)+'px';menu.style.top=y+'px';
 const f=menu.querySelector('button:not(:disabled)');f&&f.focus({preventScroll:true});
}
function closeMenu(){if(!menuOpen)return;menu.classList.remove('on');menuOpen=false;menuOwner=null}
document.addEventListener('pointerdown',ev=>{if(menuOpen&&!menu.contains(ev.target)&&!ev.target.closest('[data-menu]'))closeMenu()},true);
function modal({title,wide,foot}){
 const o=document.createElement('div');o.className='ovl';
 o.innerHTML=`<div class="dlg${wide?' wide':''}" role="dialog" aria-modal="true" aria-label="${esc(title)}"><header>${esc(title)}<button class="b" data-x aria-label="닫기">${ic('x')}</button></header><div class="bd"></div>${foot?'<footer></footer>':''}</div>`;
 document.body.appendChild(o);
 const m={el:o,body:o.querySelector('.bd'),foot:o.querySelector('footer'),onclose:null,close(){const i=modals.indexOf(m);if(i<0)return;modals.splice(i,1);o.remove();m.onclose&&m.onclose()}};
 let down=false;o.addEventListener('pointerdown',e=>{down=e.target===o});o.addEventListener('click',e=>{if(e.target===o&&down)m.close()});
 o.querySelector('[data-x]').onclick=()=>m.close();modals.push(m);setTimeout(()=>o.querySelector('[data-x]').focus({preventScroll:true}),0);return m;
}
function ask(msg,ok='확인',danger){return new Promise(res=>{const m=modal({title:'확인',foot:true});let done=false;
 m.body.innerHTML=`<p style="margin:4px 0 6px;font-size:15px;line-height:1.6">${esc(msg)}</p>`;
 m.foot.innerHTML=`<button class="bt" data-n>취소</button><button class="bt ${danger?'dan':'pri'}" data-y>${esc(ok)}</button>`;
 m.onclose=()=>{if(!done){done=true;res(false)}};m.foot.querySelector('[data-n]').onclick=()=>m.close();
 m.foot.querySelector('[data-y]').onclick=()=>{done=true;m.close();res(true)};setTimeout(()=>m.foot.querySelector('[data-y]').focus(),10)})}
/* 마우스 휠로 슬라이드 넘기기 — 휠 한 칸에 한 장, 터치패드의 관성 스크롤은 한 번으로 묶는다 */
const wheelDelta=ev=>{const k=ev.deltaMode===1?40:ev.deltaMode===2?800:1;return(Math.abs(ev.deltaY)>=Math.abs(ev.deltaX)?ev.deltaY:ev.deltaX)*k};
const wheelNav=(()=>{let acc=0,lock=0;return(dy,fn)=>{const now=performance.now();
 if(now<lock){if(Math.abs(dy)<40)lock=now+160;acc=0;return}acc+=dy;if(Math.abs(acc)<50)return;fn(acc>0?1:-1);acc=0;lock=now+300}})();
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),2800)}

const MENUS={
 file:()=>[{l:'새 프레젠테이션',ic:'plus',act:newDeck},{l:'내 프레젠테이션…',ic:'folder',act:libraryDlg},{l:'버전 기록…',ic:'clock',act:versionsDlg},'-',
  {l:'파일 열기 (.json)…',ic:'upl',act:()=>jsonInput.click()},{l:'HTML 파일 열기…',ic:'upl',act:()=>htmlInput.click()},{l:'파일로 저장 (.json)',ic:'down',act:saveJson},'-',
  {l:'PDF로 내보내기…',ic:'file',act:exportDlg},{l:'현재 슬라이드를 PNG로',ic:'image',act:savePng},'-',
  {l:'현재 슬라이드부터 발표',k:'Shift+F5',ic:'play',act:()=>startShow(cur)},{l:'이 창을 청중 화면으로',ic:'screen',act:startAudience},{l:'단축키',ic:'key',act:keysDlg},'-',
  ...(desk?[{l:`업데이트 확인 (지금 v${APP_VERSION})`,ic:'clock',act:()=>{updManual=true;toast('새 버전을 확인하는 중…');desk.update.check().then(onDeskUpdate)}}]
   :[{l:'PC 프로그램 받기 (윈도우 설치 파일)',ic:'down',act:()=>{openLink(REL);toast('설치 파일(WebSlide-Setup)을 받아 실행하세요. 새 버전은 저절로 바뀌어요')}}])],
 newslide:()=>[{head:'레이아웃을 골라 추가'},...LAYOUTS.map(([id,n])=>{const box=document.createElement('span');box.className='lp';
  const s=mkSlide(id);const node=buildSlide(s,{deck,assets,mode:'edit',index:cur+1});box.appendChild(node);return{l:n,node:box,act:()=>addSlide(id)}})],
 shape:()=>SHAPES.map(([id,n])=>({l:n,ic:'s_'+id,act:()=>addShape(id)}))
};
$$('[data-menu]').forEach(b=>b.addEventListener('click',()=>{if(menuOpen&&menuOwner===b){closeMenu();return}openMenu(MENUS[b.dataset.menu](),b);menuOwner=b}));

/* ---------- 테마·마스터·버전·보관함 ---------- */
function themeDlg(){const m=modal({title:'테마',wide:true});
 const draw=()=>{const th=deck.theme;
  m.body.innerHTML=`<div class="tg">${THEMES.map(t=>`<button class="tc ${t.id===th.id?'on':''}" data-t="${t.id}"><span class="tp" style="background:${t.c.bg};color:${t.c.text}"><b style="font-family:${FONTS[t.f.title].css}">가나다 Aa</b><i style="background:${t.c.accent}"></i><em style="color:${t.c.sub};font-family:${FONTS[t.f.body].css}">본문 글꼴 미리보기</em><s style="background:${t.c.accent2}"></s></span><span class="tn">${t.n}</span></button>`).join('')}</div>
  <h4>지금 테마 고치기</h4><div class="tcol">${TOK.map(([k,n])=>`<label class="cl"><input type="color" id="tk-${k}" data-tk="${k}" value="${th.c[k]}"><span>${n}</span></label>`).join('')}</div>
  <div class="g2" style="margin-top:12px"><label class="lb2">제목 글꼴<select class="s" id="tf">${Object.entries(FONTS).map(([k,f])=>`<option value="${k}" ${th.f.title===k?'selected':''}>${f.n}</option>`).join('')}</select></label><label class="lb2">본문 글꼴<select class="s" id="bf">${Object.entries(FONTS).map(([k,f])=>`<option value="${k}" ${th.f.body===k?'selected':''}>${f.n}</option>`).join('')}</select></label></div>
  <p class="hint">테마 색으로 지정한 요소만 함께 바뀌어요. 직접 고른 색은 그대로 남아요.</p>`};
 draw();
 m.body.addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;deck.theme=clone(THEMES.find(x=>x.id===b.dataset.t));commit();renderAll();draw()});
 m.body.addEventListener('input',e=>{const t=e.target;if(t.dataset.tk){deck.theme.c[t.dataset.tk]=t.value;renderStage()}});
 m.body.addEventListener('change',e=>{const t=e.target;if(t.dataset.tk)deck.theme.c[t.dataset.tk]=t.value;else if(t.id==='tf')deck.theme.f.title=t.value;else if(t.id==='bf')deck.theme.f.body=t.value;else return;commit();renderAll();draw()});
}
let masterRefresh=null;
function masterDlg(){const m=modal({title:'마스터 · 모든 슬라이드 공통'});
 const draw=()=>{const s=deck.master,u=urlOf(s.logo);
  m.body.innerHTML=`<h4>로고</h4><div class="row">${u?`<span style="width:120px;height:40px;background:url('${u}') left center/contain no-repeat;outline:1px solid var(--line);border-radius:4px"></span>`:''}<button class="bt" data-a="logo">${ic('image')}${u?'로고 바꾸기':'로고 올리기'}</button>${u?'<button class="bt dan" data-a="nologo">빼기</button>':''}</div>
  <div class="g2" style="margin-top:6px"><label class="lb2">위치${selF('logoPos',s.logoPos,[['tr','오른쪽 위'],['tl','왼쪽 위'],['br','오른쪽 아래'],['bl','왼쪽 아래']],'m')}</label><label class="lb2">크기<input type="range" id="m-logoH" min="20" max="140" data-k="logoH" data-scope="m" value="${s.logoH}"></label></div>
  <h4>바닥글</h4><label class="nf"><span>문구</span><input type="text" id="m-footer" data-k="footer" data-scope="m" value="${esc(s.footer)}" placeholder="예: 회사명 · 대외비"></label>
  ${ck('num','페이지 번호',s.num,'m')}${ck('onTitle','제목 슬라이드에도 표시',s.onTitle,'m')}<p class="hint">여기서 바꾼 내용은 모든 슬라이드에 한 번에 들어가요.</p>`};
 draw();masterRefresh=draw;m.onclose=()=>{masterRefresh=null};
 m.body.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(!a)return;if(a.dataset.a==='logo')pickImage('logo');else{deck.master.logo='';commit();renderAll();draw()}});
 m.body.addEventListener('input',e=>{const t=e.target;if(t.dataset.scope!=='m'||t.type==='checkbox'||t.tagName==='SELECT')return;deck.master[t.dataset.k]=t.type==='range'?+t.value:t.value;renderStage()});
 m.body.addEventListener('change',e=>{const t=e.target;if(t.dataset.scope!=='m')return;deck.master[t.dataset.k]=t.type==='checkbox'?t.checked:t.type==='range'?+t.value:t.value;commit();renderAll()});
}
function keysDlg(){const m=modal({title:'단축키'});const rows=[['처음부터 발표','F5'],['현재 슬라이드부터 발표','Shift+F5'],['실행취소 / 다시실행','Ctrl+Z / Ctrl+Y'],['복사 / 붙여넣기 / 잘라내기','Ctrl+C / V / X'],['복제','Ctrl+D'],['삭제','Delete'],['모두 선택','Ctrl+A'],['조금씩 옮기기','방향키 (Shift: 10px)'],['글자 편집 시작 / 끝','Enter / Esc'],['굵게 · 기울임 · 밑줄','Ctrl+B · I · U'],['비율 유지하며 크기 조절','Shift + 모서리 끌기'],['스냅 끄고 옮기기','Alt + 끌기'],['다음 / 이전 슬라이드','PageDown / PageUp · 방향키(요소를 안 골랐을 때) · 마우스 휠'],['첫 / 마지막 슬라이드','Home / End'],['지금 저장','Ctrl+S'],['발표 중 다음 / 이전','→ ↓ Space / ← ↑ · 마우스 휠'],['발표 중 펜 / 레이저 / 지우기','Ctrl+P / L / E'],['발표 중 검은 화면 / 흰 화면','B / W'],['발표 중 슬라이드로 이동','번호 + Enter'],['발표 끝내기','Esc']];
 m.body.innerHTML=`<table class="kt">${rows.map(([a,b])=>`<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</table><p class="hint">Mac에서는 Ctrl 대신 ⌘를 눌러요.</p><p class="hint">웹슬라이드 v${typeof APP_VERSION==='string'?APP_VERSION:''}</p>`}
async function versionsDlg(){endEdit();const m=modal({title:'버전 기록'});
 const draw=async()=>{if(!DB.ok){m.body.innerHTML='<p class="hint">이 브라우저에서는 저장소를 쓸 수 없어요. 파일 메뉴의 “파일로 저장”을 이용하세요.</p>';return}
  let list=[];try{list=(await DB.all('versions')).filter(v=>v.deckId===deck.id).sort((a,b)=>b.t-a.t)}catch{}
  m.body.innerHTML=`<div class="row"><label class="nf" style="flex:1 1 200px"><span>이름</span><input id="vName" type="text" placeholder="예: 고객 미팅 전 최종본"></label><button class="bt pri" id="vSave">지금 상태 저장</button></div>
  <p class="hint">처음 고치기 시작할 때와 10분마다 자동 백업이 쌓여요(최근 10개). 이 브라우저에만 저장돼요.</p>
  <div>${list.length?list.map(v=>`<div class="vi"><div><b>${esc(v.name)}</b><span>${fmtDate(v.t)} · 슬라이드 ${v.n}장</span></div><button class="bt" data-r="${esc(v.vid)}">되돌리기</button><button class="bt dan" data-d="${esc(v.vid)}" aria-label="삭제">${ic('trash')}</button></div>`).join(''):'<p class="hint">아직 저장된 버전이 없어요.</p>'}</div>`;
  m.body.querySelector('#vSave').onclick=async()=>{const n=m.body.querySelector('#vName').value.trim()||'수동 저장 '+hhmm(new Date());await addVersion(n,false);toast('버전을 저장했어요');draw()};
  m.body.querySelectorAll('[data-r]').forEach(b=>b.onclick=async()=>{const v=list.find(x=>x.vid===b.dataset.r);if(!v||!await ask('이 버전으로 되돌릴까요? 지금 상태는 실행취소(Ctrl+Z)로 다시 돌아올 수 있어요.','되돌리기'))return;
   Object.assign(assets,v.assets||{});Object.assign(hdocs,v.hdocs||{});const d=normalize(clone(v.deck));d.id=deck.id;deck=d;cur=0;sel=[];commit();renderAll();m.close();toast('“'+v.name+'” 버전으로 되돌렸어요')});
  m.body.querySelectorAll('[data-d]').forEach(b=>b.onclick=async()=>{if(!await ask('이 버전을 지울까요?','지우기',true))return;await DB.del('versions',b.dataset.d);draw()});
 };draw()}
async function newDeck(){endEdit();await saveNow();const d=blankDeck('새 프레젠테이션');d.theme=clone(deck.theme);loadDeck(d,{},{});await saveNow();toast('새 프레젠테이션을 만들었어요')}
function cleanHdoc(v){if(!v||typeof v.head!=='string')return null;const o={head:v.head,cls:String(v.cls||''),kind:v.kind==='page'?'page':'deck'},L=v.live;
 if(L&&typeof L.head==='string'&&typeof L.body==='string')o.live={head:L.head,body:L.body,battr:safeAttr(L.battr),hcls:String(L.hcls||''),lang:String(L.lang||'')};if(v.norun)o.norun=true;return o}
function loadDeck(d,a,h){deck=normalize(d);assets={};hdocs={};renderThumbs.g=null;Object.entries(h||{}).forEach(([k,v])=>{const o=cleanHdoc(v);if(o)hdocs[k]=o});Object.entries(a||{}).forEach(([k,v])=>{if(typeof v==='string'&&v.startsWith('data:image/'))assets[k]=v});
 cur=0;sel=[];editing=null;cellEd=null;hist=[JSON.stringify(deck)];hi=0;lastKey='';backedUp=false;dirty=false;lastAuto=Date.now();renderAll();layoutStage()}
async function libraryDlg(){endEdit();await saveNow();const m=modal({title:'내 프레젠테이션',wide:true});
 const draw=async()=>{if(!DB.ok){m.body.innerHTML='<p class="hint">이 브라우저에서는 저장소를 쓸 수 없어요. 파일로 저장하고 열어 주세요.</p>';return}
  let list=[];try{list=(await DB.all('decks')).sort((a,b)=>b.updated-a.updated)}catch{}
  m.body.innerHTML=`<div class="row"><button class="bt pri" data-a="new">${ic('plus')}새 프레젠테이션</button><button class="bt" data-a="open">${ic('upl')}파일 열기 (.json)</button></div>
  <div class="lib">${list.map((r,i)=>`<div class="li ${r.id===deck.id?'cur':''}"><button class="lt" data-o="${i}"><span class="lpv"></span><b>${esc(r.title)}</b><span>${fmtDate(r.updated)} · ${r.n}장${r.id===deck.id?' · 지금 열림':''}</span></button><div class="la"><button class="b sm" data-cp="${i}" title="복제" aria-label="복제">${ic('copy')}</button><button class="b sm" data-del="${i}" title="삭제" aria-label="삭제">${ic('trash')}</button></div></div>`).join('')}</div>`;
  $$('.lpv',m.body).forEach((box,i)=>{const r=list[i];try{const d=normalize(clone(r.deck));const n=buildSlide(d.slides[0],{deck:d,assets:r.assets||{},hdocs:r.hdocs||{},mode:'thumb',index:0});box.appendChild(n);box.style.setProperty('--ps',box.clientWidth/W);fitAll(n)}catch{}});
  m.body.querySelector('[data-a=new]').onclick=()=>{m.close();newDeck()};
  m.body.querySelector('[data-a=open]').onclick=()=>{m.close();jsonInput.click()};
  $$('[data-o]',m.body).forEach(b=>b.onclick=async()=>{const r=list[+b.dataset.o];if(r.id!==deck.id){await saveNow();loadDeck(r.deck,r.assets,r.hdocs);await saveNow()}m.close()});
  $$('[data-cp]',m.body).forEach(b=>b.onclick=async()=>{const r=clone(list[+b.dataset.cp]);r.id=uid();r.deck.id=r.id;r.title=r.deck.title=r.title+' 사본';r.updated=Date.now();await DB.put('decks',r);draw()});
  $$('[data-del]',m.body).forEach(b=>b.onclick=async()=>{const r=list[+b.dataset.del];if(!await ask(`“${r.title}”을(를) 지울까요? 버전 기록도 함께 지워져요.`,'지우기',true))return;
   await DB.del('decks',r.id);try{for(const v of(await DB.all('versions')).filter(v=>v.deckId===r.id))await DB.del('versions',v.vid)}catch{}
   if(r.id===deck.id){const rest=list.filter(x=>x.id!==r.id);if(rest.length)loadDeck(rest[0].deck,rest[0].assets,rest[0].hdocs);else loadDeck(blankDeck(),{});await saveNow()}draw()});
 };draw()}

/* ---------- 파일 저장·열기·내보내기 ---------- */
const fname=t=>(String(t).replace(/[\\/:*?"<>|#&'%]+/g,' ').replace(/\s+/g,' ').trim().slice(0,80)||'프레젠테이션');
function saveFile(name,data){
 const blob=data instanceof Blob?data:new Blob([data],{type:'application/octet-stream'}),url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),5000);toast('파일을 내려받았어요');
}
function saveJson(){endEdit();saveFile(fname(deck.title)+'.json',JSON.stringify({app:'webslide',v:1,deck,assets:usedAssets(),hdocs:usedHdocs()}))}
const jsonInput=Object.assign(document.createElement('input'),{type:'file',accept:'.json,application/json'});
jsonInput.onchange=()=>{const f=jsonInput.files[0];jsonInput.value='';f&&openJsonFile(f)};
async function openJsonFile(f){try{const o=JSON.parse(await f.text()),d=o&&(o.deck||o);if(!d||!Array.isArray(d.slides))throw 0;await saveNow();d.id=uid();loadDeck(d,o.assets||{},o.hdocs||{});await saveNow();toast('“'+deck.title+'”을(를) 열었어요')}catch{toast('웹슬라이드 파일(.json)이 아니에요')}}
function loadScript(src){return new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>rej(new Error('lib'));document.head.appendChild(s)})}
async function libs(){if(!window.html2canvas)await loadScript('vendor/html2canvas.min.js');if(!window.jspdf)await loadScript('vendor/jspdf.umd.min.js')}
async function rasterSlide(i,q){
 const s=deck.slides[i],hr={};for(const e of s.els)if(e.type==='html'){try{hr[e.id]=await rasterHtml(e,q,hdocs)}catch{}}
 const xh=$('#xhost');xh.innerHTML='';const n=buildSlide(s,{deck,assets,mode:'export',index:i,hraster:hr});xh.appendChild(n);fitAll(n);
 try{return await window.html2canvas(n,{scale:q,backgroundColor:null,logging:false,useCORS:true,scrollX:0,scrollY:0,windowWidth:Math.max(innerWidth,1300),windowHeight:Math.max(innerHeight,760),
  ignoreElements:el=>el.id==='app'||el.id==='show'||el.id==='pv'||el.id==='menu'||(el.classList&&el.classList.contains('ovl'))})}finally{xh.innerHTML=''}}
const PF="'Pretendard Variable',Pretendard,'Apple SD Gothic Neo','Malgun Gothic',sans-serif";
function wrapLines(c,text,maxW){const out=[];String(text).split('\n').forEach(par=>{if(!par){out.push('');return}let line='';
 for(const word of par.split(/(\s+)/)){if(!word)continue;const t=line+word;if(c.measureText(t).width<=maxW){line=t;continue}if(line.trim()){out.push(line.trimEnd());line=''}
  let w=word.trimStart();while(w&&c.measureText(w).width>maxW){let k=w.length;while(k>1&&c.measureText(w.slice(0,k)).width>maxW)k--;out.push(w.slice(0,k));w=w.slice(k)}line=w}
 out.push(line.trimEnd())});return out}
function measureLines(text,size,weight,width){const c=document.createElement('canvas').getContext('2d');c.font=`${weight} ${size*3}px ${PF}`;return wrapLines(c,text,width*3)}
function linesImg(lines,size,weight,width,color,lh=1.6){const S=3,cv=document.createElement('canvas'),lp=size*lh*S;cv.width=Math.ceil(width*S);cv.height=Math.max(2,Math.ceil(lines.length*lp));
 const c=cv.getContext('2d');c.font=`${weight} ${size*S}px ${PF}`;c.fillStyle=color;c.textBaseline='middle';lines.forEach((l,i)=>c.fillText(l,0,i*lp+lp/2));return{url:cv.toDataURL('image/png'),h:cv.height/S}}
async function runPdf(o,prog){
 prog(0,'PDF 도구를 불러오는 중…');await libs();try{await document.fonts.ready}catch{}
 const{jsPDF}=window.jspdf,idx=deck.slides.map((s,i)=>i).filter(i=>o.hidden||!deck.slides[i].hidden);if(!idx.length)throw new Error('none');
 const imgs=[];for(let k=0;k<idx.length;k++){prog(k/idx.length,`슬라이드 ${k+1} / ${idx.length} 그리는 중…`);const cv=await rasterSlide(idx[k],o.q);imgs.push({i:idx[k],url:cv.toDataURL('image/jpeg',.92)})}
 prog(1,'PDF로 묶는 중…');let pdf;
 if(o.fmt==='slides'){pdf=new jsPDF({orientation:'landscape',unit:'pt',format:[720,405],compress:true});imgs.forEach((im,k)=>{if(k)pdf.addPage([720,405],'landscape');pdf.addImage(im.url,'JPEG',0,0,720,405)})}
 else{
  pdf=new jsPDF({orientation:'portrait',unit:'pt',format:'a4',compress:true});const PW=595.28,PH=841.89,M=40,top=70,bot=48;
  const head=linesImg(measureLines(deck.title,10,600,PW-2*M-110).slice(0,1),10,600,PW-2*M-110,'#333333',1.4),date=new Date().toLocaleDateString('ko-KR');
  const pageDeco=(p,total)=>{pdf.addImage(head.url,'PNG',M,30,PW-2*M-110,head.h);pdf.setFont('helvetica','normal');pdf.setFontSize(9);pdf.setTextColor(120);pdf.text(date,PW-M,40,{align:'right'});pdf.setDrawColor(210);pdf.setLineWidth(.6);pdf.line(M,52,PW-M,52);pdf.text(`${p} / ${total}`,PW/2,PH-24,{align:'center'})};
  const frame=(im,x,y,w,h)=>{pdf.addImage(im.url,'JPEG',x,y,w,h);pdf.setDrawColor(170);pdf.setLineWidth(.6);pdf.rect(x,y,w,h)};
  if(o.fmt==='handout'){
   const n=+o.n,aw=PW-2*M,ah=PH-top-bot,pages=Math.ceil(imgs.length/n);
   const cells=n===2?(()=>{const w=aw*.8,h=w*9/16,g=(ah-2*h)/3;return[0,1].map(k=>({x:(PW-w)/2,y:top+g+k*(h+g),w,h}))})()
    :n===3?(()=>{const w=aw*.5,h=w*9/16,g=(ah-3*h)/4;return[0,1,2].map(k=>({x:M,y:top+g+k*(h+g),w,h,ln:true}))})()
    :(()=>{const gx=20,w=(aw-gx)/2,h=w*9/16,rows=n/2,g=(ah-rows*h)/(rows+1);return Array.from({length:n},(_,k)=>({x:M+(k%2)*(w+gx),y:top+g+Math.floor(k/2)*(h+g),w,h}))})();
   for(let p=0;p<pages;p++){if(p)pdf.addPage('a4','portrait');pageDeco(p+1,pages);
    imgs.slice(p*n,p*n+n).forEach((im,k)=>{const c=cells[k];frame(im,c.x,c.y,c.w,c.h);pdf.setFontSize(8);pdf.setTextColor(140);pdf.text(String(im.i+1),c.x,c.y+c.h+10);
     if(c.ln){pdf.setDrawColor(205);pdf.setLineWidth(.5);for(let j=1;j<=6;j++){const y=c.y+j*c.h/7;pdf.line(c.x+c.w+22,y,PW-M,y)}}})}
  }else{
   const sw=PW-2*M,sh=sw*9/16,ny=top+sh+26,fs=11,lh=1.6,per=Math.max(1,Math.floor((PH-bot-ny)/(fs*lh))),perC=Math.floor((PH-bot-top)/(fs*lh));
   const pages=[];imgs.forEach(im=>{const lines=measureLines(deck.slides[im.i].notes||'',fs,400,sw);pages.push({im,lines:lines.slice(0,per)});let rest=lines.slice(per);while(rest.length){pages.push({lines:rest.slice(0,perC)});rest=rest.slice(perC)}});
   pages.forEach((pg,p)=>{if(p)pdf.addPage('a4','portrait');pageDeco(p+1,pages.length);let y=top;
    if(pg.im){frame(pg.im,M,top,sw,sh);y=ny}
    const ls=pg.lines.filter((l,i,a)=>!(i===a.length-1&&!l));if(ls.length){const im=linesImg(ls,fs,400,sw,'#222222',lh);pdf.addImage(im.url,'PNG',M,y,sw,im.h)}})
  }
 }
 return pdf.output('blob');
}
function exportDlg(){endEdit();const m=modal({title:'PDF로 내보내기',foot:true});
 m.body.innerHTML=`<label class="rd"><input type="radio" name="xf" value="slides" checked><span><b>슬라이드</b><em>한 페이지에 한 장씩, 16:9</em></span></label>
 <label class="rd"><input type="radio" name="xf" value="handout"><span><b>유인물 (A4)</b><em>한 페이지에 여러 장을 모아서</em></span></label>
 <label class="rd"><input type="radio" name="xf" value="notes"><span><b>노트 페이지 (A4)</b><em>슬라이드 아래에 발표자 노트</em></span></label>
 <div class="g2"><label class="lb2">유인물 한 페이지에<select class="s" id="xn"><option value="2">2장</option><option value="3">3장 (메모 줄 포함)</option><option value="4">4장</option><option value="6" selected>6장</option></select></label><label class="lb2">화질<select class="s" id="xq"><option value="1.5">표준</option><option value="2.5">고화질 (파일이 커져요)</option></select></label></div>
 <label class="ck" style="margin-top:8px"><input type="checkbox" id="xh">숨긴 슬라이드도 넣기</label>
 <div class="prog" id="xp" hidden><div><i></i></div><span></span></div>`;
 m.foot.innerHTML=`<button class="bt" data-c>닫기</button><button class="bt pri" data-go>${ic('down')}PDF 만들기</button>`;
 m.foot.querySelector('[data-c]').onclick=()=>m.close();
 const go=m.foot.querySelector('[data-go]');
 go.onclick=async()=>{const o={fmt:m.body.querySelector('[name=xf]:checked').value,n:m.body.querySelector('#xn').value,q:+m.body.querySelector('#xq').value,hidden:m.body.querySelector('#xh').checked};
  const xp=m.body.querySelector('#xp'),bar=xp.querySelector('i'),lab=xp.querySelector('span');xp.hidden=false;go.disabled=true;
  try{const blob=await runPdf(o,(f,t)=>{bar.style.width=Math.round(f*100)+'%';lab.textContent=t});lab.textContent='다 됐어요. 저장 창을 확인하세요.';
   await saveFile(fname(deck.title)+(o.fmt==='slides'?'':o.fmt==='handout'?' 유인물':' 노트')+'.pdf',blob)}
  catch(e){lab.textContent=e&&e.message==='none'?'내보낼 슬라이드가 없어요 (모두 숨김).':e&&e.message==='lib'?'PDF 도구를 불러오지 못했어요. 인터넷 연결을 확인하세요.':'PDF를 만들지 못했어요.'}
  finally{go.disabled=false}};
}
async function savePng(){endEdit();toast('그리는 중…');try{await libs();try{await document.fonts.ready}catch{}const cv=await rasterSlide(cur,2);const blob=await new Promise(r=>cv.toBlob(r,'image/png'));await saveFile(`${fname(deck.title)} ${cur+1}.png`,blob)}catch{toast('PNG를 만들지 못했어요')}}

/* ---------- HTML 파일 열기 (디자인 그대로 / 편집 가능하게 변환) ---------- */
const htmlInput=Object.assign(document.createElement('input'),{type:'file',accept:'.html,.htm,text/html'});
htmlInput.onchange=()=>{const f=htmlInput.files[0];htmlInput.value='';f&&importHtmlDlg(f)};
async function readHtmlText(file){const buf=await file.arrayBuffer(),head=new TextDecoder('latin1').decode(buf.slice(0,4096)),m=/charset\s*=\s*["']?([\w-]+)/i.exec(head);
 try{return new TextDecoder(m?m[1].toLowerCase():'utf-8').decode(buf)}catch{return new TextDecoder('utf-8').decode(buf)}}
const HX_BAD='script,iframe,frame,frameset,object,embed,form,input,button,textarea,select,link,meta,base,noscript,template,dialog,portal,applet,style,title';
function cleanTree(root){root.querySelectorAll(HX_BAD).forEach(x=>x.remove());
 [root,...root.querySelectorAll('*')].forEach(x=>{for(const a of[...x.attributes]){const n=a.name.toLowerCase(),v=a.value.replace(/\s+/g,'');
  if(n.startsWith('on')||['srcdoc','formaction','ping','srcset','contenteditable','autofocus'].includes(n)){x.removeAttribute(a.name);continue}
  if(/^(href|xlink:href|src|action|poster|background|data)$/.test(n)){if(/^(javascript|vbscript|data:text\/html)/i.test(v)){x.removeAttribute(a.name);continue}
   if((n==='src'||n==='poster'||n==='background')&&!/^(data:image\/|https:\/\/)/i.test(v))x.removeAttribute(a.name)}}})}
function cleanHtml(html){const d=new DOMParser().parseFromString('<!doctype html><body>'+html,'text/html');cleanTree(d.body);return d.body.innerHTML}
const fixUrl=u=>String(u||'').replace(/^\/\//,'https://').replace(/cdn\.jsdelivr\.net\/gh\/orioncactus\/pretendard@v?([\d.]+)\//gi,'cdn.jsdelivr.net/npm/pretendard@$1/');
/* 발표 때 스크립트까지 돌릴 원본 문서 — 샌드박스(출처 분리·인터넷 요청 차단)에서만 쓰므로 스크립트와 버튼 동작은 남기고 다른 창·외부 문서를 여는 것만 뺀다 */
const HX_LBAD='iframe,frame,frameset,object,embed,portal,applet,meta,base,title,noscript';
function liteClean(root){root.querySelectorAll(HX_LBAD).forEach(x=>x.remove());
 root.querySelectorAll('link').forEach(l=>{const u=fixUrl(l.getAttribute('href'));if(/stylesheet/i.test(l.getAttribute('rel')||'')&&/^https:\/\//i.test(u))l.setAttribute('href',u);else l.remove()});
 root.querySelectorAll('style').forEach(x=>{x.textContent=fixUrl(x.textContent)});
 root.querySelectorAll('script[src]').forEach(x=>{const u=fixUrl(x.getAttribute('src'));if(/^https:\/\//i.test(u))x.setAttribute('src',u);else x.remove()});
 root.querySelectorAll('*').forEach(x=>{for(const a of[...x.attributes]){const n=a.name.toLowerCase();if(n==='srcdoc'||n==='ping'){x.removeAttribute(a.name);continue}
  if(/^(src|poster|background)$/.test(n)&&x.tagName!=='SCRIPT'&&!/^(data:|blob:|https:\/\/)/i.test(a.value.trim()))x.removeAttribute(a.name)}})}
function parseHtmlFile(text,name){
 const raw=String(text),bm=/<body\b([^>]*)>/i.exec(raw);
 text=raw.replace(/<(body|frameset)\b[^>]*>/gi,m=>m.replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi,''));   // body onload 등은 파싱만 해도 창에 걸려 미리 뺀다
 const doc=new DOMParser().parseFromString(text,'text/html');
 const css=fixUrl([...doc.querySelectorAll('style')].map(x=>x.textContent).join('\n')).replace(/<\/style/gi,'<\\/style');
 const links=[...doc.querySelectorAll('link[rel~="stylesheet"][href]')].map(l=>fixUrl(l.getAttribute('href'))).filter(u=>/^https:\/\//i.test(u));
 const head=links.map(u=>`<link rel="stylesheet" href="${esc(u)}">`).join('')+(css.trim()?`<style>${css}</style>`:'');
 const title=(doc.title||'').trim()||String(name||'').replace(/\.html?$/i,'')||'HTML 발표자료';
 const cls=doc.body?String(doc.body.className||''):'';
 const js=[...doc.querySelectorAll('script')],jsText=js.map(x=>x.textContent).join('\n');
 const hasJs=js.some(x=>x.hasAttribute('src')?/^https:\/\//i.test(fixUrl(x.getAttribute('src'))):!!x.textContent.trim()&&!/json|template|text\/(?!javascript)/i.test(x.type||''));
 const base=/\bbaseStep\b/.test(jsText)?1:0;   // html-slide-deck 발표용: 장표에 들어가면 첫 단계가 바로 보인다
 const secs=[...doc.querySelectorAll('.slide')].filter(x=>!x.parentElement||!x.parentElement.closest('.slide'));
 const slides=secs.map(x=>{const c=x.cloneNode(true);let notes=c.getAttribute('data-notes')||'';
  c.querySelectorAll('aside.notes').forEach(a=>{notes+=(notes?'\n':'')+a.textContent.trim();a.remove()});
  c.classList.add('active');cleanTree(c);
  const ds=+c.getAttribute('data-steps')||0,steps=Math.max(ds,0,...[...c.querySelectorAll('[data-step]')].map(z=>+z.getAttribute('data-step')||0));
  return{body:c.outerHTML,steps:Math.min(steps,60),s0:base&&ds>0?1:0,notes:notes.trim()}});
 const b=doc.body?doc.body.cloneNode(true):doc.createElement('body');cleanTree(b);
 let live=null;
 if(hasJs){const h=doc.head?doc.head.cloneNode(true):doc.createElement('head'),bb=doc.body?doc.body.cloneNode(true):doc.createElement('body');liteClean(h);liteClean(bb);
  live={head:h.innerHTML,body:bb.innerHTML,battr:safeAttr(bm?bm[1].replace(/\/\s*$/,''):''),hcls:String(doc.documentElement.className||''),lang:String(doc.documentElement.lang||'')}}
 return{title,head,cls,slides,page:b.innerHTML,live};
}
function rgbHex(c){const m=/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?/.exec(c||'');if(!m)return'';
 if(m[4]!==undefined&&parseFloat(m[4])/(m[4].endsWith('%')?100:1)<.05)return'';return'#'+[m[1],m[2],m[3]].map(v=>clamp(Math.round(+v),0,255).toString(16).padStart(2,'0')).join('')}
const mapFont=ff=>{const f=String(ff||'').split(',')[0].replace(/["']/g,'').trim().toLowerCase();
 return/serif kr|myeongjo|명조|batang|바탕|serif$/.test(f)&&!/sans/.test(f)?'serif':/black han/.test(f)?'black':/gowun/.test(f)?'gowun':/nanum pen/.test(f)?'pen':/^inter/.test(f)?'inter':'pretendard'};
function loadFrame(e,hd){return new Promise(res=>{const f=document.createElement('iframe');f.setAttribute('sandbox','allow-same-origin');
 f.style.cssText=`position:absolute;left:0;top:0;width:${e.nw}px;height:${HX_VH}px;border:0`;let done=false;
 const fin=async()=>{if(done)return;done=true;prepFrame(f);try{await Promise.race([f.contentDocument.fonts.ready,new Promise(r=>setTimeout(r,4000))])}catch{}await new Promise(r=>setTimeout(r,80));res(f)};
 f.addEventListener('load',fin);f.srcdoc=composeDoc(e,{mode:'export',hdocs:hd});$('#xhost').appendChild(f);setTimeout(fin,9000)})}
async function rasterHtml(e,q,hd){const f=await loadFrame(e,hd);try{const d=f.contentDocument;
 const cv=await window.html2canvas(d.documentElement,{scale:q,width:e.nw,height:e.nh,windowWidth:e.nw,windowHeight:HX_VH,x:0,y:0,scrollX:0,scrollY:0,backgroundColor:'#ffffff',logging:false,useCORS:true});
 return cv.toDataURL('image/jpeg',.92)}finally{f.remove()}}
async function pageChunks(e,hd){const f=await loadFrame(e,hd);try{const d=f.contentDocument,w=f.contentWindow;
 const Ht=Math.max(d.documentElement.scrollHeight,d.body.scrollHeight,1),bottoms=[],heads=[];
 d.body.querySelectorAll('*').forEach(el=>{const r=el.getBoundingClientRect();if(r.height<=0||r.width<=0)return;const t=el.tagName.toUpperCase();
  if(/^(H1|H2|H3|SECTION|ARTICLE|HR|HEADER|FOOTER)$/.test(t))heads.push(r.top);
  if(!el.firstElementChild||/^(P|LI|H[1-6]|TR|IMG|FIGURE|PRE|BLOCKQUOTE|TABLE|UL|OL|DL)$/.test(t))bottoms.push(r.bottom)});
 const br=[0];let s=0,g=0;
 while(Ht-s>HX_VH+8&&g++<40){const lim=s+HX_VH;let nb=0,hb=0;bottoms.forEach(b=>{if(b>s+240&&b<=lim&&b>nb)nb=b});heads.forEach(t=>{if(t>s+HX_VH*.55&&t<=lim&&t>hb)hb=t});
  if(hb&&hb>=nb-200)nb=hb;if(!nb||nb<=s+40)nb=lim;nb=Math.round(nb);br.push(nb);s=nb}
 br.push(Math.round(Math.min(Ht,s+HX_VH)));
 const bg=rgbHex(w.getComputedStyle(d.body).backgroundColor)||rgbHex(w.getComputedStyle(d.documentElement).backgroundColor)||'#ffffff';
 return{br,bg}}finally{f.remove()}}
async function convertPage(e,hd,am){const f=await loadFrame(e,hd);try{
 const d=f.contentDocument,w=f.contentWindow,nh=e.nh,texts=[],tables=[],imgs=[],out=[];
 const vis=el=>{const cs=w.getComputedStyle(el);return cs.display!=='none'&&cs.visibility!=='hidden'&&parseFloat(cs.opacity)>.05};
 const isInline=el=>el.tagName==='BR'||(w.getComputedStyle(el).display==='inline'&&!/^img$/i.test(el.tagName));
 const walk=el=>{if(!vis(el))return;const t=el.tagName.toUpperCase();
  if(/^(SCRIPT|STYLE|SVG|CANVAS|VIDEO|AUDIO|IFRAME|OBJECT|EMBED|MATH)$/.test(t))return;
  if(t==='TABLE'){tables.push(el);return}if(t==='IMG'){imgs.push(el);return}
  if(![...el.children].some(c=>!isInline(c))){if(el.textContent.trim())texts.push(el);return}
  let run=[];const flush=()=>{if(run.some(n=>n.textContent.trim())){const sp=d.createElement('span');run[0].before(sp);run.forEach(n=>sp.appendChild(n));texts.push(sp)}run=[]};
  for(const c of[...el.childNodes]){if(c.nodeType===3||(c.nodeType===1&&isInline(c)))run.push(c);else{flush();if(c.nodeType===1)walk(c)}}flush()};
 walk(d.body);
 const toText=x=>{const cs=w.getComputedStyle(x),rg=d.createRange();rg.selectNodeContents(x);
  const rects=[...rg.getClientRects()].filter(r=>r.width>.5&&r.height>.5);if(!rects.length)return null;
  const fs=parseFloat(cs.fontSize)||16;let lh=cs.lineHeight==='normal'?fs*1.3:parseFloat(cs.lineHeight);if(!(lh>0))lh=fs*1.3;
  const tops=[];rects.forEach(r=>{if(!tops.some(t=>Math.abs(t-r.top)<lh*.5))tops.push(r.top)});
  const minTop=Math.min(...rects.map(r=>r.top)),first=rects.find(r=>Math.abs(r.top-minTop)<1)||rects[0];
  let x0=Math.min(...rects.map(r=>r.left)),x1=Math.max(...rects.map(r=>r.right));
  if(cs.display!=='inline'){const b=x.getBoundingClientRect(),cl=b.left+parseFloat(cs.paddingLeft)+parseFloat(cs.borderLeftWidth),cr=b.right-parseFloat(cs.paddingRight)-parseFloat(cs.borderRightWidth);if(cr-cl>=x1-x0-1){x0=Math.min(x0,cl);x1=Math.max(x1,cr)}}
  let text=(x.innerText||x.textContent||'').replace(/ /g,' ').split('\n').map(l=>l.replace(/[ \t]+/g,' ').trim()).join('\n').replace(/\n{3,}/g,'\n\n').trim();if(!text)return null;
  const ta=cs.textAlign,flexC=/flex/.test(cs.display)&&cs.justifyContent==='center';
  let bullet=false;if(x.tagName==='LI'&&cs.listStyleType!=='none'){if(x.parentElement&&x.parentElement.tagName==='OL'){text=([...x.parentElement.children].filter(c=>c.tagName==='LI').indexOf(x)+(+x.parentElement.getAttribute('start')||1))+'. '+text;x0-=fs*1.5}else{bullet=true;x0-=fs*1.1}}
  return T({x:Math.round(x0)-1,y:Math.round(minTop-(lh-first.height)/2),w:Math.round(x1-x0)+3,h:Math.max(Math.round(tops.length*lh),Math.round(lh)),text,fs:Math.round(fs*10)/10,color:rgbHex(cs.color)||'#111111',font:mapFont(cs.fontFamily),
   bold:parseInt(cs.fontWeight)>=600,italic:cs.fontStyle==='italic',underline:/underline/.test(cs.textDecorationLine||''),align:flexC||/center/.test(ta)?'center':/right|end/.test(ta)?'right':'left',valign:'top',lh:Math.round(lh/fs*100)/100,pad:0,autofit:true,bullet})};
 const toTable=t=>{const r=t.getBoundingClientRect(),rows=[...t.rows].map(tr=>[...tr.cells].map(c=>(c.innerText||'').replace(/ /g,' ').trim()));if(!rows.length)return null;
  const C=Math.max(...rows.map(x=>x.length),1);rows.forEach(x=>{while(x.length<C)x.push('')});
  const c0=t.rows[0].cells[0],cb=(t.rows[1]&&t.rows[1].cells[0])||c0;if(!c0)return null;const cs0=w.getComputedStyle(c0),csb=w.getComputedStyle(cb),head=!!t.tHead||c0.tagName==='TH',hf=rgbHex(cs0.backgroundColor);
  return mk('table',{x:Math.round(r.left),y:Math.round(r.top),w:Math.round(r.width),h:Math.round(r.height),rows,fs:Math.round((parseFloat(csb.fontSize)||14)*10)/10,color:rgbHex(csb.color)||'#111111',head,headFill:head&&hf?hf:'t:accent',band:false,
   stroke:rgbHex(csb.borderBottomColor)||rgbHex(csb.borderTopColor)||'#cfd6dd'})};
 const toImg=im=>{const src=im.getAttribute('src')||'';if(!/^data:image\//i.test(src))return null;const r=im.getBoundingClientRect();if(r.width<2||r.height<2)return null;
  const id='a'+uid(),cs=w.getComputedStyle(im);am[id]=src;
  return mk('image',{src:id,ar:(im.naturalWidth/im.naturalHeight)||r.width/r.height,x:Math.round(r.left),y:Math.round(r.top),w:Math.round(r.width),h:Math.round(r.height),fit:cs.objectFit==='contain'?'contain':'cover',radius:parseFloat(cs.borderTopLeftRadius)||0})};
 const inside=z=>z&&z.y>=-4&&z.y<nh-4&&z.x<W&&z.x+z.w>0;
 const hideI=[],hideT=[];
 imgs.forEach(im=>{const z=toImg(im);if(inside(z)){out.push(z);hideI.push(im)}});
 tables.forEach(t=>{const z=toTable(t);if(inside(z)){out.push(z);hideI.push(t)}});
 texts.forEach(x=>{const z=toText(x);if(inside(z))out.push(z);hideT.push(x)});
 hideI.forEach(x=>x.style.setProperty('visibility','hidden','important'));
 hideT.forEach(x=>{const svgs=[...x.querySelectorAll('svg')].map(v=>[v,w.getComputedStyle(v).color]);
  [x,...x.querySelectorAll('*')].forEach(y=>{if(y.closest('svg'))return;y.style.setProperty('color','transparent','important');y.style.setProperty('text-shadow','none','important')});
  svgs.forEach(([v,c])=>v.style.setProperty('color',c,'important'))});
 const cv=await window.html2canvas(d.documentElement,{scale:1.5,width:e.nw,height:nh,windowWidth:e.nw,windowHeight:HX_VH,x:0,y:0,scrollX:0,scrollY:0,backgroundColor:'#ffffff',logging:false,useCORS:true});
 const kind=(hd[e.doc]||{}).kind,sec=d.body.firstElementChild;
 const bg=(kind!=='page'&&sec&&rgbHex(w.getComputedStyle(sec).backgroundColor))||rgbHex(w.getComputedStyle(d.body).backgroundColor)||rgbHex(w.getComputedStyle(d.documentElement).backgroundColor)||'#ffffff';
 return{bg,bgData:cv.toDataURL('image/jpeg',.9),els:out}}finally{f.remove()}}
async function buildFromHtml(P,o,prog){
 const key='h'+uid(),hd={[key]:{head:P.head,cls:P.cls,kind:o.asPage?'page':'deck'}},am={},slides=[];let pages;
 if(o.run&&P.live&&o.mode==='design')hd[key].live=P.live;
 if(!o.asPage)pages=P.slides.map((x,i)=>({body:x.body,nh:H,oy:0,steps:x.steps,s0:x.s0||0,si:i,notes:x.notes}));
 else{prog(0,'페이지 길이를 재는 중…');const ck=await pageChunks({type:'html',doc:key,body:P.page,nw:W,nh:H,oy:0},hd);
  pages=ck.br.slice(0,-1).map((b,i)=>({body:P.page,nh:clamp(ck.br[i+1]-b,40,H),oy:b,steps:0,notes:'',bg:ck.bg}))}
 if(o.mode==='convert')await libs();
 for(let i=0;i<pages.length;i++){const p=pages[i];prog(i/pages.length,`슬라이드 ${i+1} / ${pages.length} 만드는 중…`);
  const sl=mkSlide('blank');sl.notes=p.notes||'';const s0=o.mode==='design'?p.s0||0:0,he=mk('html',{doc:key,body:p.body,nw:W,nh:p.nh,oy:p.oy,steps:o.mode==='design'?Math.max(0,p.steps-s0):0,s0,si:p.si??-1,x:0,y:0,w:W,h:p.nh});
  if(o.mode==='design'){sl.els=[he];if(p.bg)sl.bg=p.bg}
  else{const r=await convertPage(he,hd,am),id='a'+uid();am[id]=r.bgData;sl.bg=r.bg;sl.els=r.els;
   if(p.nh>=H-1)sl.bgImg=id;else sl.els.unshift(mk('image',{src:id,ar:W/p.nh,x:0,y:0,w:W,h:p.nh,fit:'cover'}))}
  slides.push(sl)}
 prog(1,'마무리하는 중…');return{slides,assets:am,hdocs:o.mode==='design'?hd:{}}}
async function importHtmlDlg(file){endEdit();endCell();closeMenu();let P;
 try{P=parseHtmlFile(await readHtmlText(file),file.name)}catch{toast('HTML 파일을 읽지 못했어요');return}
 const isDeck=P.slides.length>0,m=modal({title:'HTML 파일 열기',foot:true});let target='new';
 m.body.innerHTML=`<p style="margin:2px 0 12px;font-size:15px;line-height:1.6"><b>${esc(P.title)}</b><br>${isDeck?`발표자료 장표 <b>${P.slides.length}장</b>을 찾았어요.`:'일반 웹페이지예요. 16:9 화면 크기로 나눠 슬라이드를 만들어요.'}</p>
 <label class="rd"><input type="radio" name="hm" value="design" checked><span><b>디자인 그대로</b><em>원본 모양 그대로 보기·발표·PDF. 두 번 클릭하면 글자를 고칠 수 있어요. 움직이는 효과${isDeck?'·순차 등장':''}은 발표할 때 그대로 움직여요.</em></span></label>
 <label class="rd"><input type="radio" name="hm" value="convert"><span><b>편집 가능하게 변환</b><em>제목·글·표·이미지를 웹슬라이드 요소로 바꿔요. 상자·선·배경 같은 장식은 슬라이드 배경 그림이 돼요.</em></span></label>
 ${P.live?'<label class="ck" id="hrunL"><input type="checkbox" id="hrun" checked>발표할 때 원본 스크립트도 실행 (숫자 채우기·차트·버튼 같은 움직임)</label>':''}
 ${isDeck?'<label class="ck"><input type="checkbox" id="hpage">장표 대신 화면 크기(16:9)로 나누기</label>':''}
 <div class="seg" style="margin-top:10px"><button type="button" data-ht="new" class="on">새 프레젠테이션으로</button><button type="button" data-ht="append">지금 프레젠테이션 뒤에 추가</button></div>
 <p class="hint">${P.live?'원본 스크립트는 발표할 때만, 앱과 분리된 칸 안에서 인터넷 요청 없이 실행돼요. 편집 화면과 PDF에서는 멈춘 모습으로 보여요. ':'편집 화면과 PDF에서는 움직임이 멈춘 모습으로 보여요. '}HTML 파일 옆에 따로 있던 이미지 파일은 들어오지 않고, HTML 안에 넣어 둔 이미지만 보여요.</p>
 <div class="prog" id="hp" hidden><div><i></i></div><span></span></div>`;
 const syncRun=()=>{const r=m.body.querySelector('#hrunL');if(r)r.style.display=m.body.querySelector('[name=hm]:checked').value==='design'?'':'none'};
 m.body.querySelectorAll('[name=hm]').forEach(x=>x.onchange=syncRun);
 m.body.querySelectorAll('[data-ht]').forEach(b=>b.onclick=()=>{target=b.dataset.ht;m.body.querySelectorAll('[data-ht]').forEach(x=>x.classList.toggle('on',x===b))});
 m.foot.innerHTML=`<button class="bt" data-c>취소</button><button class="bt pri" data-go>열기</button>`;m.foot.querySelector('[data-c]').onclick=()=>m.close();
 const go=m.foot.querySelector('[data-go]');
 go.onclick=async()=>{const mode=m.body.querySelector('[name=hm]:checked').value,hp=m.body.querySelector('#hpage'),asPage=!isDeck||!!(hp&&hp.checked);
  const xp=m.body.querySelector('#hp'),bar=xp.querySelector('i'),lab=xp.querySelector('span');xp.hidden=false;go.disabled=true;
  try{const hr=m.body.querySelector('#hrun'),r=await buildFromHtml(P,{mode,asPage,run:!hr||hr.checked},(f,t)=>{bar.style.width=Math.round(f*100)+'%';lab.textContent=t});if(!r.slides.length)throw new Error('empty');
   if(target==='new'){await saveNow();const d=blankDeck(P.title);d.theme=clone(deck.theme);d.master.num=false;d.slides=r.slides;loadDeck(d,r.assets,r.hdocs);await saveNow()}
   else{Object.assign(assets,r.assets);Object.assign(hdocs,r.hdocs);const at=deck.slides.length;deck.slides.push(...r.slides);cur=at;sel=[];commit();renderAll()}
   m.close();toast(`슬라이드 ${r.slides.length}장으로 열었어요`)}
  catch(err){lab.textContent=err&&err.message==='lib'?'변환 도구를 불러오지 못했어요. 인터넷 연결을 확인하세요.':'열지 못했어요. 다른 방식으로 열어 보세요.';go.disabled=false}};
}
async function convertHtmlEl(){const e=getEl(sel[0]);if(!e||e.type!=='html')return;endEdit();toast('편집 가능한 요소로 바꾸는 중…');
 try{await libs();const am={},r=await convertPage(Object.assign({},e),hdocs,am);Object.assign(assets,am);const s=curSlide(),kx=e.w/e.nw,ky=e.h/e.nh;
  r.els.forEach(z=>{z.x=Math.round(e.x+z.x*kx);z.y=Math.round(e.y+z.y*ky);z.w=Math.round(z.w*kx);z.h=Math.round(z.h*ky);if(z.fs)z.fs=Math.round(z.fs*Math.min(kx,ky)*10)/10});
  const id='a'+uid();assets[id]=r.bgData;const add=[...r.els];
  if(e.x===0&&e.y===0&&e.w===W&&e.h===H&&!s.bgImg){s.bgImg=id;s.bg=r.bg}else add.unshift(mk('image',{src:id,ar:e.nw/e.nh,x:e.x,y:e.y,w:e.w,h:e.h,fit:'cover'}));
  s.els.splice(s.els.indexOf(e),1,...add);sel=[];commit();renderStage();updateThumb(cur);renderProps();toast('편집 가능한 요소로 바꿨어요')}catch{toast('바꾸지 못했어요')}}
/* 파일 끌어다 놓기 — 화면 어디에 놓아도 연다 */
const hasFiles=ev=>[...((ev.dataTransfer&&ev.dataTransfer.types)||[])].includes('Files');let dragN=0;
function handleFiles(fs){const h=fs.find(f=>/\.html?$/i.test(f.name)||f.type==='text/html');if(h){importHtmlDlg(h);return}
 const j=fs.find(f=>/\.json$/i.test(f.name));if(j){openJsonFile(j);return}
 const im=fs.filter(f=>/^image\//.test(f.type));if(im.length)im.forEach(f=>useImageFile(f,'new'));else toast('HTML·이미지·웹슬라이드(.json) 파일을 열 수 있어요')}
document.addEventListener('dragenter',ev=>{if(SH.on||!hasFiles(ev))return;dragN++;document.body.classList.add('dragging')});
document.addEventListener('dragleave',ev=>{if(!hasFiles(ev))return;dragN=Math.max(0,dragN-1);if(!dragN)document.body.classList.remove('dragging')});
document.addEventListener('dragover',ev=>{if(SH.on||!hasFiles(ev))return;ev.preventDefault();ev.dataTransfer.dropEffect='copy'});
document.addEventListener('drop',ev=>{dragN=0;document.body.classList.remove('dragging');if(SH.on)return;const fs=[...((ev.dataTransfer&&ev.dataTransfer.files)||[])];if(!fs.length)return;ev.preventDefault();handleFiles(fs)});

/* ---------- 발표 ---------- */
const bc='BroadcastChannel' in window?new BroadcastChannel('webslide-show'):null;
const SH={on:false,mode:'',deck:null,assets:{},hdocs:{},i:0,step:0,end:false,black:'',tool:'',ink:{},views:[],fsAuto:false};
const animCount=s=>s?s.els.reduce((c,e)=>c+(e.anim?1:0)+(e.type==='html'?(+e.steps||0):0),0):0;
function nextVis(d,i){for(let k=Math.max(0,i);k<d.slides.length;k++)if(!d.slides[k].hidden)return k;return null}
function prevVis(d,i){for(let k=Math.min(i,d.slides.length-1);k>=0;k--)if(!d.slides[k].hidden)return k;return null}
function makeView(box,opt={}){
 box.innerHTML='';const host=document.createElement('div');host.className='vhost';const ink=document.createElement('canvas');ink.className='ink';const dot=document.createElement('div');dot.className='laser';box.append(host,ink,dot);
 const v={box,host,ink,dot,opt,i:-1,step:-1,node:null,ox:0,oy:0,w:0,h:0};
 v.fit=()=>{const r=box.getBoundingClientRect();if(!r.width||!r.height)return;const s=Math.min(r.width/W,r.height/H),w=W*s,h=H*s,ox=(r.width-w)/2,oy=(r.height-h)/2;
  Object.assign(v,{ox,oy,w,h});host.style.left=ox+'px';host.style.top=oy+'px';host.style.transform=`scale(${s})`;
  Object.assign(ink.style,{left:ox+'px',top:oy+'px',width:w+'px',height:h+'px'});const dpr=devicePixelRatio||1;ink.width=Math.max(1,Math.round(w*dpr));ink.height=Math.max(1,Math.round(h*dpr));v.drawInk()};
 v.ro=new ResizeObserver(()=>v.fit());v.ro.observe(box);
 v.show=(d,as,i,step,dir,anim=true)=>{
  if(i==null||!d){host.innerHTML='';v.node=null;v.i=-1;v.drawInk();return}
  if(v.i===i&&v.node){v.setStep(step,anim);return}
  const sl=d.slides[i],n=buildSlide(sl,{deck:d,assets:as,hdocs:SH.hdocs,mode:'show',index:i,step,ghost:opt.ghost,live:!opt.preview}),old=v.node;
  host.appendChild(n);fitAll(n);v.node=n;v.i=i;v.step=step;const tr=sl.transition||'none';
  const frames=$$('iframe',n);if(old&&anim&&frames.length){n.style.visibility='hidden';Promise.race([Promise.all(frames.map(f=>new Promise(r=>f.addEventListener('load',r,{once:true})))),new Promise(r=>setTimeout(r,700))]).then(()=>{n.style.visibility='';run()})}else run();
  function run(){hxGo(n);if(old){if(!anim||tr==='none'||RM.matches||!n.animate)old.remove();else{const ez={duration:tr==='fade'?420:500,easing:'cubic-bezier(.3,.7,.2,1)'};
   const fr=tr==='push'?[{transform:`translateX(${dir<0?-W:W}px)`},{transform:'translateX(0)'}]:tr==='zoom'?[{opacity:0,transform:'scale(.92)'},{opacity:1,transform:'scale(1)'}]:[{opacity:0},{opacity:1}];
   if(tr==='push')old.animate([{transform:'translateX(0)'},{transform:`translateX(${dir<0?W:-W}px)`}],Object.assign({fill:'forwards'},ez));
   const a=n.animate(fr,ez);a.onfinish=()=>old.remove();setTimeout(()=>old.isConnected&&old.remove(),900)}}}
  v.drawInk()};
 v.setStep=(step,anim=true)=>{if(!v.node)return;v.step=step;v.node.classList.toggle('noanim',!anim);
  $$('[data-k]',v.node).forEach(n=>{n.classList.remove('pre','ghost');if(+n.dataset.k>=step)n.classList.add(opt.ghost?'ghost':'pre')});
  $$('.t-html[data-kb]',v.node).forEach(n=>{n.dataset.cur=step;applySteps(n)});
  if(!anim)requestAnimationFrame(()=>requestAnimationFrame(()=>v.node&&v.node.classList.remove('noanim')))};
 v.drawInk=()=>{const c=ink.getContext('2d');c.clearRect(0,0,ink.width,ink.height);c.lineCap='round';c.lineJoin='round';
  (SH.ink[v.i]||[]).forEach(s=>{c.strokeStyle=s.c;c.lineWidth=s.w*ink.height;c.beginPath();s.p.forEach(([x,y],j)=>{const X=x*ink.width,Y=y*ink.height;j?c.lineTo(X,Y):c.moveTo(X,Y)});if(s.p.length===1)c.lineTo(s.p[0][0]*ink.width+.5,s.p[0][1]*ink.height);c.stroke()})};
 v.laser=(x,y,on)=>{dot.style.display=on?'block':'none';if(on){dot.style.left=v.ox+x*v.w+'px';dot.style.top=v.oy+y*v.h+'px'}};
 v.norm=ev=>{const r=host.getBoundingClientRect();return[clamp((ev.clientX-r.left)/r.width,0,1),clamp((ev.clientY-r.top)/r.height,0,1)]};
 v.destroy=()=>{v.ro.disconnect();box.innerHTML=''};
 if(opt.main)bindView(v);
 return v;
}
let inkRaf=0,lzRaf=0;
function redrawInk(){SH.views.forEach(v=>v.drawInk());if(!inkRaf)inkRaf=requestAnimationFrame(()=>{inkRaf=0;bc&&bc.postMessage({t:'ink',i:SH.i,s:SH.ink[SH.i]||[]})})}
function sendLaser(x,y,on){SH.views.forEach(v=>v.opt.main&&v.laser(x,y,on));cancelAnimationFrame(lzRaf);lzRaf=requestAnimationFrame(()=>bc&&bc.postMessage({t:'laser',x,y,on}))}
function bindView(v){const b=v.box;
 b.addEventListener('pointerdown',ev=>{if(SH.mode==='audience'||ev.button===2)return;
  if(SH.tool==='pen'){ev.preventDefault();const st={c:'#ff2a1a',w:.006,p:[v.norm(ev)]};(SH.ink[SH.i]=SH.ink[SH.i]||[]).push(st);redrawInk();drag(b,ev,e2=>{st.p.push(v.norm(e2));redrawInk()});return}
  if(SH.tool==='laser'){const[x,y]=v.norm(ev);sendLaser(x,y,true);return}
  const x0=ev.clientX;drag(b,ev,()=>{},e2=>{if(e2.type==='pointercancel')return;const dx=e2.clientX-x0;
   if(Math.abs(dx)>60&&e2.pointerType!=='mouse'){go(dx<0?'next':'prev');return}if(Math.abs(dx)<10){if(SH.end&&SH.mode==='present')exitShow();else go('next')}})});
 b.addEventListener('pointermove',ev=>{if(SH.tool==='laser'){const[x,y]=v.norm(ev);sendLaser(x,y,true)}});
 b.addEventListener('pointerleave',()=>{if(SH.tool==='laser')sendLaser(0,0,false)});
 b.addEventListener('contextmenu',ev=>{ev.preventDefault();if(SH.mode!=='audience')go('prev')});
 b.addEventListener('wheel',ev=>{ev.preventDefault();if(SH.mode==='audience'||SH.tool==='pen')return;const dy=wheelDelta(ev);if(dy)wheelNav(dy,d=>go(d>0?'next':'prev'))},{passive:false});
}
function destroyViews(){SH.views.forEach(v=>v.destroy());SH.views=[]}
function openShowUI(){
 destroyViews();const pres=SH.mode==='presenter',aud=SH.mode==='audience';
 $('#show').classList.toggle('on',!pres);$('#pv').classList.toggle('on',pres);
 SH.views=pres?[makeView($('#pvCur'),{ghost:true,main:true}),makeView($('#pvNext'),{preview:true})]:[makeView($('#showBox'),{main:!aud})];
 $('#audWait').style.display=aud&&!SH.deck?'grid':'none';$('#showBar').style.display=aud?'none':'';
 setTool(SH.tool,true);requestAnimationFrame(()=>{SH.views.forEach(v=>v.fit());paint(0,false)});
}
function paint(dir=1,anim=true){
 const d=SH.deck;$('#showEnd').style.display=SH.end?'grid':'none';$('#showBlk').className='blk'+(SH.black?' '+SH.black:'');$('#pvCur').classList.toggle('k',SH.black==='k');$('#pvCur').classList.toggle('w',SH.black==='w');
 if(!d){SH.views.forEach(v=>v.show(null));return}
 const[cv,nv]=SH.views,s=d.slides[SH.i];cv.show(d,SH.assets,SH.i,SH.step,dir,anim);
 if(nv){const left=animCount(s)-SH.step;let lbl;
  if(left>0){lbl=`다음: 같은 슬라이드에서 ${left}개 더 나타나요`;nv.show(d,SH.assets,SH.i,SH.step+1,1,false)}
  else{const n=nextVis(d,SH.i+1);if(n==null){lbl='마지막 슬라이드예요';nv.show(null)}else{lbl=`다음 슬라이드 · ${n+1}`;nv.show(d,SH.assets,n,animCount(d.slides[n]),1,false)}}
  $('#pvNextLbl').textContent=lbl;$('#pvNotes').textContent=s.notes||'(이 슬라이드에는 노트가 없어요)'}
 const t=`${SH.i+1} / ${d.slides.length}`;$('#showCnt').textContent=t;$('#pvCnt').textContent=t;
}
function sync(){if(bc&&SH.on&&SH.mode!=='audience')bc.postMessage({t:'go',i:SH.i,step:SH.step,end:SH.end,black:SH.black})}
function go(kind){const d=SH.deck;if(!d||SH.mode==='audience')return;const s=d.slides[SH.i];
 if(kind==='next'){if(SH.black){SH.black='';sync();paint(0);return}if(SH.end)return;
  if(SH.step<animCount(s))SH.step++;else{const n=nextVis(d,SH.i+1);if(n==null)SH.end=true;else{SH.i=n;SH.step=0;sync();paint(1);return}}}
 else{if(SH.end)SH.end=false;else if(SH.step>0)SH.step--;else{const p=prevVis(d,SH.i-1);if(p==null)return;SH.i=p;SH.step=animCount(d.slides[p]);sync();paint(-1);return}}
 sync();paint(0)}
function gotoSlide(i){const d=SH.deck;if(!d)return;i=clamp(i,0,d.slides.length-1);const dir=i>=SH.i?1:-1;Object.assign(SH,{i,step:0,end:false});sync();paint(dir)}
function setTool(t,keep){if(!keep)SH.tool=SH.tool===t?'':t;SH.views.forEach(v=>{if(!v.opt.main)return;v.box.classList.toggle('pen',SH.tool==='pen');v.box.classList.toggle('las',SH.tool==='laser')});
 if(SH.tool!=='laser')sendLaser(0,0,false);$$('[data-sa=pen]').forEach(b=>b.classList.toggle('on',SH.tool==='pen'));$$('[data-sa=laser]').forEach(b=>b.classList.toggle('on',SH.tool==='laser'))}
function setBlack(x){SH.black=SH.black===x?'':x;$$('[data-sa=black]').forEach(b=>b.classList.toggle('on',SH.black==='k'));sync();paint(0,false)}
function erase(){SH.ink[SH.i]=[];redrawInk()}
async function fsOn(){try{if(!document.fullscreenElement&&document.documentElement.requestFullscreen){await document.documentElement.requestFullscreen();SH.fsAuto=true}}catch{SH.fsAuto=false}}
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&SH.on&&SH.fsAuto&&SH.mode!=='audience'){SH.fsAuto=false;exitShow()}});
function broadcastDeck(){bc&&SH.on&&SH.mode!=='audience'&&bc.postMessage({t:'deck',deck:SH.deck,assets:usedAssets(SH.deck),hdocs:usedHdocs(SH.deck,SH.hdocs),i:SH.i,step:SH.step,end:SH.end,black:SH.black,ink:SH.ink})}
function startShow(i=cur,presenter=false){
 endEdit();endCell();closeMenu();props.classList.remove('open');saveNow();
 const st=nextVis(deck,i)??prevVis(deck,i);if(st==null){toast('발표할 슬라이드가 없어요 (모두 숨김)');return}
 Object.assign(SH,{on:true,mode:presenter?'presenter':'present',deck,assets,hdocs,i:st,step:0,end:false,black:'',tool:'',ink:{}});
 timerReset();openShowUI();fsOn();broadcastDeck();
}
function exitShow(){if(!SH.on)return;const last=SH.i,wasAud=SH.mode==='audience';SH.on=false;destroyViews();$('#show').classList.remove('on');$('#pv').classList.remove('on');
 if(document.fullscreenElement){SH.fsAuto=false;document.exitFullscreen().catch(()=>{})}clearInterval(timerT);
 if(!wasAud){bc&&bc.postMessage({t:'end'});if(deck.slides[last])goSlide(last)}else if(location.hash==='#audience')history.replaceState(null,'',location.pathname+location.search);
 SH.mode='';SH.deck=null}
function startAudience(){endEdit();endCell();closeMenu();Object.assign(SH,{on:true,mode:'audience',deck:null,assets:{},hdocs:{},i:0,step:0,end:false,black:'',tool:'',ink:{}});openShowUI();
 if(bc)bc.postMessage({t:'hello'});else toast('이 브라우저는 창 사이 연결을 지원하지 않아요')}
if(bc)bc.onmessage=({data:m})=>{if(!m||!m.t)return;
 if(SH.on&&SH.mode==='audience'){
  if(m.t==='deck'){SH.deck=normalize(m.deck);SH.assets=m.assets||{};SH.hdocs=m.hdocs&&typeof m.hdocs==='object'?m.hdocs:{};Object.assign(SH,{i:m.i|0,step:m.step|0,end:!!m.end,black:m.black||'',ink:m.ink||{}});$('#audWait').style.display='none';SH.views.forEach(v=>{v.host.innerHTML='';v.node=null;v.i=-1});paint(0,false)}
  else if(!SH.deck)return;
  else if(m.t==='go'){const dir=m.i>SH.i?1:m.i<SH.i?-1:0;Object.assign(SH,{i:m.i|0,step:m.step|0,end:!!m.end,black:m.black||''});paint(dir)}
  else if(m.t==='ink'){SH.ink[m.i]=Array.isArray(m.s)?m.s:[];SH.views.forEach(v=>v.drawInk())}
  else if(m.t==='laser')SH.views[0]&&SH.views[0].laser(+m.x||0,+m.y||0,!!m.on);
  else if(m.t==='end'){SH.deck=null;SH.ink={};paint();$('#audWait').style.display='grid'}
 }else if(SH.on&&m.t==='hello')broadcastDeck()};
let tStart=0,tAcc=0,tRun=false,timerT=0;
function timerTick(){const ms=tAcc+(tRun?Date.now()-tStart:0),s=Math.floor(ms/1000);$('#pvTimer').textContent=(s>=3600?Math.floor(s/3600)+':':'')+String(Math.floor(s/60)%60).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
 $('#pvClock').textContent=new Date().toLocaleTimeString('ko-KR',{hour:'2-digit',minute:'2-digit'})}
function timerReset(){tAcc=0;tStart=Date.now();tRun=true;$('#pvPause').textContent='일시정지';clearInterval(timerT);timerT=setInterval(timerTick,500);timerTick()}
$('#pvPause').onclick=()=>{if(tRun){tAcc+=Date.now()-tStart;tRun=false;$('#pvPause').textContent='계속'}else{tStart=Date.now();tRun=true;$('#pvPause').textContent='일시정지'}timerTick()};
$('#pvReset').onclick=timerReset;
let nfs=22;$('#pvFm').onclick=()=>{nfs=Math.max(14,nfs-2);$('#pv').style.setProperty('--nfs',nfs+'px')};$('#pvFp').onclick=()=>{nfs=Math.min(44,nfs+2);$('#pv').style.setProperty('--nfs',nfs+'px')};
$('#pvAud').onclick=()=>{let w=null;try{w=window.open(location.href.split('#')[0]+'#audience','webslide-audience','popup,width=1280,height=760')}catch{}
 if(w)toast('청중 창을 열었어요. 프로젝터 화면으로 옮긴 뒤 전체 화면을 누르세요');
 else{const m=modal({title:'청중 창 열기'});m.body.innerHTML=`<p style="font-size:15px;line-height:1.65;margin:4px 0">이 화면에서는 새 창을 바로 열 수 없어요. 대신 이렇게 하면 돼요.</p><ol style="line-height:1.8;padding-left:20px;margin:6px 0 4px"><li>같은 브라우저에서 이 앱 주소를 새 창으로 한 번 더 열어요.</li><li>그 창에서 <b>파일 → 이 창을 청중 화면으로</b>를 눌러요.</li><li>그 창을 프로젝터 화면으로 옮기고 <b>전체 화면</b>을 눌러요.</li></ol><p class="hint">청중 창은 이 발표자 창의 슬라이드 이동·펜·레이저를 그대로 따라가요.</p>`}};
$$('[data-sa]').forEach(b=>b.addEventListener('click',()=>{const a=b.dataset.sa;b.blur();
 if(a==='next')go('next');else if(a==='prev')go('prev');else if(a==='pen'||a==='laser')setTool(a);else if(a==='erase')erase();else if(a==='black')setBlack('k');
 else if(a==='exit')exitShow();else if(a==='swap'){SH.mode=SH.mode==='presenter'?'present':'presenter';openShowUI()}}));
let uiT=0;const showUi=()=>{$('#show').classList.add('ui');clearTimeout(uiT);uiT=setTimeout(()=>$('#show').classList.remove('ui'),2500)};$('#show').addEventListener('pointermove',showUi);
/* 스크립트를 실행하는 HTML 장표(샌드박스)에서 온 신호 — 준비됨·키·빈 곳 클릭·밀기 */
addEventListener('message',ev=>{const m=ev.data;if(!m||typeof m!=='object'||m.hx!==1||typeof m.t!=='string')return;
 const f=$$('iframe.hxl').find(x=>x.contentWindow===ev.source);if(!f||!f._hx)return;
 if(m.t==='ready'){f._hx.ready=true;clearTimeout(f._hx.t);hxState(f);return}
 if(!SH.on)return;const v=SH.views.find(x=>x.box.contains(f));if(!v)return;
 if(m.t==='move'){if(SH.mode!=='presenter')showUi();return}
 if(m.t==='key'){showKey({key:String(m.key||''),ctrlKey:!!m.ctrl,metaKey:!!m.meta,shiftKey:!!m.shift,altKey:!!m.alt,preventDefault(){},target:document.body});return}
 if(!v.opt.main||SH.mode==='audience')return;
 if(m.t==='click'){if(SH.end&&SH.mode==='present')exitShow();else go('next')}
 else if(m.t==='ctx')go('prev');else if(m.t==='swipe')go(m.d<0?'next':'prev');
 else if(m.t==='wheel'&&SH.tool!=='pen'){const dy=+m.dy||0;if(dy)wheelNav(dy,d=>go(d>0?'next':'prev'))}});
$('#audFs').onclick=()=>{try{document.documentElement.requestFullscreen().catch(()=>{})}catch{}};
$('#audExit').onclick=exitShow;
let numBuf='',numT=0;
function showKey(ev){const k=ev.key,kl=k.toLowerCase(),mod=ev.ctrlKey||ev.metaKey;
 if(SH.mode==='audience'){if(k==='Escape')exitShow();else if(kl==='f')$('#audFs').click();return}
 if(mod&&kl==='p'){ev.preventDefault();setTool('pen');return}if(mod&&kl==='l'){ev.preventDefault();setTool('laser');return}if(mod)return;
 if(/^[0-9]$/.test(k)){numBuf+=k;clearTimeout(numT);numT=setTimeout(()=>numBuf='',1600);return}
 if(k==='Enter'&&numBuf){ev.preventDefault();gotoSlide(+numBuf-1);numBuf='';return}
 if(['ArrowRight','ArrowDown','PageDown',' ','Enter','n','N'].includes(k)){ev.preventDefault();go('next');return}
 if(['ArrowLeft','ArrowUp','PageUp','Backspace','p','P'].includes(k)){ev.preventDefault();go('prev');return}
 if(k==='Home'){ev.preventDefault();gotoSlide(nextVis(SH.deck,0)??0);return}if(k==='End'){ev.preventDefault();gotoSlide(prevVis(SH.deck,SH.deck.slides.length-1)??0);return}
 if(kl==='b'||k==='.'){setBlack('k');return}if(kl==='w'||k===','){setBlack('w');return}
 if(kl==='l'){setTool('laser');return}if(kl==='e'){erase();return}
 if(k==='Escape'){ev.preventDefault();if(SH.tool)setTool(SH.tool);else exitShow()}}

/* ---------- 키보드 ---------- */
document.addEventListener('keydown',ev=>{
 if(SH.on){showKey(ev);return}
 if(menuOpen){if(ev.key==='Escape'){ev.preventDefault();closeMenu()}else if(ev.key==='ArrowDown'||ev.key==='ArrowUp'){ev.preventDefault();const bs=$$('button:not(:disabled)',menu);let k=bs.indexOf(document.activeElement);k=(k+(ev.key==='ArrowDown'?1:-1)+bs.length)%bs.length;bs[k]&&bs[k].focus()}return}
 if(modals.length){if(ev.key==='Escape')modals[modals.length-1].close();return}
 const mod=ev.ctrlKey||ev.metaKey,k=ev.key,kl=k.toLowerCase(),typing=isTyping(ev.target);
 if(mod&&kl==='s'){ev.preventDefault();endEdit();endCell();saveNow().then(()=>toast(DB.ok?'저장했어요':'이 브라우저에는 저장할 수 없어요. 파일로 저장하세요'));return}
 if(k==='F5'){ev.preventDefault();startShow(ev.shiftKey?cur:0);return}
 if(editing||cellEd||typing)return;
 if(mod&&kl==='z'){ev.preventDefault();ev.shiftKey?redo():undo();return}
 if(mod&&kl==='y'){ev.preventDefault();redo();return}
 if(k==='PageDown'){ev.preventDefault();goSlide(cur+1);return}if(k==='PageUp'){ev.preventDefault();goSlide(cur-1);return}
 if(!mod&&(!sel.length||focusArea==='slides')){if(k==='Home'){ev.preventDefault();goSlide(0);return}if(k==='End'){ev.preventDefault();goSlide(deck.slides.length-1);return}}
 if(!mod&&!sel.length&&focusArea!=='slides'&&k.startsWith('Arrow')){ev.preventDefault();goSlide(cur+(k==='ArrowDown'||k==='ArrowRight'?1:-1));return}   // 고른 요소가 없으면 방향키로 슬라이드 넘기기
 if(focusArea==='slides'){
  if(k==='Delete'||k==='Backspace'){ev.preventDefault();delSlide(cur);return}
  if(k==='ArrowDown'||k==='ArrowRight'){ev.preventDefault();goSlide(cur+1);return}
  if(k==='ArrowUp'||k==='ArrowLeft'){ev.preventDefault();goSlide(cur-1);return}
  if(mod&&kl==='d'){ev.preventDefault();dupSlide(cur);return}
  if(k==='Enter'){ev.preventDefault();addSlide('content');return}
  return}
 if(mod&&kl==='a'){ev.preventDefault();sel=curSlide().els.map(e=>e.id);drawSel();renderProps();return}
 if(!sel.length)return;
 if(k==='Delete'||k==='Backspace'){ev.preventDefault();delSel();return}
 if(k==='Escape'){sel=[];drawSel();renderProps();return}
 if(mod&&kl==='d'){ev.preventDefault();dupSel();return}
 if((k==='Enter'||k==='F2')&&sel.length===1){const e=getEl(sel[0]);if(e.type==='text'){ev.preventDefault();startEdit(e.id)}return}
 if(k.startsWith('Arrow')){ev.preventDefault();const d=ev.shiftKey?10:1,[dx,dy]={ArrowLeft:[-d,0],ArrowRight:[d,0],ArrowUp:[0,-d],ArrowDown:[0,d]}[k];
  sel.forEach(id=>{const e=getEl(id);e.x+=dx;e.y+=dy;posNode(e)});drawSel();commit('nudge');updateThumb(cur);return}
 if(mod&&['b','i','u'].includes(kl)){const els=sel.map(getEl).filter(e=>e.type==='text');if(!els.length)return;ev.preventDefault();const p={b:'bold',i:'italic',u:'underline'}[kl];setProp('e',p,!els[0][p],true);renderProps()}
});

/* ---------- 연결 ---------- */
function renderAll(){$('#deckTitle').value=deck.title;renderThumbs();renderStage();renderProps();$('#notes').value=curSlide().notes||'';updUndo()}
$$('[data-ic]').forEach(b=>b.insertAdjacentHTML('afterbegin',ic(b.dataset.ic)));
$('#bUndo').onclick=undo;$('#bRedo').onclick=redo;$('#bText').onclick=()=>addText('');$('#bImage').onclick=()=>pickImage('new');$('#bTable').onclick=addTable;
$('#bTheme').onclick=themeDlg;$('#bMaster').onclick=masterDlg;$('#bPlay').onclick=()=>startShow(0);$('#bPresenter').onclick=()=>startShow(cur,true);
$('#bProps').onclick=()=>props.classList.toggle('open');
$('#deckTitle').addEventListener('input',e=>{deck.title=e.target.value||'제목 없음';commit('title')});
$('#notes').addEventListener('input',e=>{curSlide().notes=e.target.value;commit('notes'+cur)});
$('#zIn').onclick=()=>{zoom=clamp(scale*1.25,.1,4);layoutStage()};$('#zOut').onclick=()=>{zoom=clamp(scale/1.25,.1,4);layoutStage()};$('#zFit').onclick=()=>{zoom='fit';layoutStage()};
$('#canvasArea').addEventListener('wheel',ev=>{if(ev.ctrlKey||ev.metaKey){ev.preventDefault();zoom=clamp(scale*(ev.deltaY<0?1.1:1/1.1),.1,4);layoutStage();return}
 if(editing||cellEd||SH.on)return;const a=$('#canvasArea'),dy=wheelDelta(ev);if(!dy)return;
 if(dy>0?a.scrollTop+a.clientHeight<a.scrollHeight-1:a.scrollTop>0)return;   // 크게 확대했으면 먼저 화면을 굴리고, 끝에 닿으면 다음 슬라이드로
 ev.preventDefault();wheelNav(dy,d=>goSlide(cur+d))},{passive:false});
new ResizeObserver(layoutStage).observe($('#canvasArea'));
try{document.execCommand('defaultParagraphSeparator',false,'div')}catch{}

/* ---------- PC 앱·새 버전 ----------
   PC 앱(Electron): 연 파일 받기, 닫기 전 저장, GitHub 릴리스 자동 업데이트 안내
   웹앱(PWA): 새 버전이 깔리면 새로고침 안내 · 확장앱: 새 버전이 나오면 받기 안내 */
const REL='https://github.com/todayplus/webslide/releases/latest',desk=window.desk||null;let updManual=false;
function openLink(u){if(desk){desk.openExternal(u);return}const a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove()}
const verNewer=(a,b)=>{const p=v=>String(v).split('.').map(x=>parseInt(x,10)||0),x=p(a),y=p(b);for(let i=0;i<3;i++)if((x[i]||0)!==(y[i]||0))return(x[i]||0)>(y[i]||0);return false};
function updPill(text,fn,title){const b=$('#updBtn');if(!b)return;if(!text){b.hidden=true;return}b.textContent=text;b.title=title||'';b.disabled=!fn;b.onclick=fn||null;b.hidden=false}
async function saveBeforeLeave(){endEdit();endCell();try{await saveNow()}catch{}}
function onDeskUpdate(u){if(!u)return;const man=updManual;
 if(u.state==='ready'){updManual=false;updPill(`새 버전 ${u.version} · 다시 시작`,async()=>{await saveBeforeLeave();desk.update.restart()},'지금 다시 시작해 새 버전으로 바꿔요. 그냥 닫아도 다음에 켤 때 새 버전이에요.');if(man)toast(`새 버전 ${u.version}을 받아 두었어요`);return}
 if(u.state==='downloading'){updPill(`새 버전 받는 중 ${u.percent||0}%`,null);return}
 if(u.state==='checking')return;
 updPill('');if(!man)return;updManual=false;
 if(u.state==='latest')toast(`최신 버전이에요 (v${u.current})`);else if(u.state==='error')toast('새 버전을 확인하지 못했어요: '+(u.error||'인터넷 연결을 확인하세요'));else toast('설치한 PC 앱에서만 자동 업데이트돼요')}
function openDeskFiles(list){const ty=n=>/\.html?$/i.test(n)?'text/html':/\.json$/i.test(n)?'application/json':/\.png$/i.test(n)?'image/png':/\.jpe?g$/i.test(n)?'image/jpeg':/\.gif$/i.test(n)?'image/gif':/\.webp$/i.test(n)?'image/webp':'';
 const fs=(list||[]).filter(f=>f&&f.data&&f.name).map(f=>new File([f.data],String(f.name),{type:ty(f.name)}));if(fs.length)handleFiles(fs)}
function deskInit(){if(!desk)return;
 desk.onFlush(async()=>{if(SH.mode!=='audience')await saveBeforeLeave();desk.flushed()});
 desk.onOpenFiles(openDeskFiles);desk.update.onChange(onDeskUpdate);desk.update.status().then(onDeskUpdate).catch(()=>{});
 desk.ready().then(openDeskFiles).catch(()=>{})}
function swWatch(reg){let had=!!navigator.serviceWorker.controller;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!had){had=true;return}updPill('새 버전이 나왔어요 · 새로고침',async()=>{await saveBeforeLeave();location.reload()},'새로고침하면 새 버전으로 바뀌어요. 슬라이드는 그대로예요.')});
 setInterval(()=>reg.update().catch(()=>{}),6*3600e3)}
async function extCheck(){if(!HX_PLAYER)return;   // 압축 풀어 설치한 확장앱은 스스로 바뀌지 않아 새 버전이 있으면 알려 준다
 try{const t=await(await fetch('https://todayplus.github.io/webslide/js/config.js',{cache:'no-store'})).text(),v=(/APP_VERSION\s*=\s*'([0-9.]+)'/.exec(t)||[])[1];
  if(v&&verNewer(v,APP_VERSION)){const z=`https://todayplus.github.io/webslide/extension/dist/webslide-${/Whale\//.test(navigator.userAgent)?'whale':'chrome'}.zip`;
   updPill(`새 버전 ${v} 받기`,()=>{openLink(z);toast('받은 zip을 지금 확장앱 폴더에 덮어 풀고, 확장 프로그램 화면에서 새로고침하세요')},'확장앱 새 버전이 나왔어요')}}catch{}}
async function start(hot){
 setSave('불러오는 중…');
 await DB.open();let rec=null;
 if(DB.ok){try{const last=await DB.get('kv','last');if(last)rec=await DB.get('decks',last)}catch{}}
 if(rec&&rec.deck)loadDeck(rec.deck,rec.assets,rec.hdocs);else{loadDeck(sampleDeck(),{});await saveNow()}
 if(hot&&Number.isInteger(hot.cur))goSlide(hot.cur);
 if(DB.ok)setSave('저장됨');else setSave('자동저장 꺼짐 · 파일로 저장하세요',true);
 if(location.hash==='#audience')startAudience();
 deskInit();extCheck();
}
start({});
// 오프라인 캐시(PWA) — 확장앱·파일로 열었을 때는 쓰지 않는다
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(swWatch).catch(()=>{}));
}
