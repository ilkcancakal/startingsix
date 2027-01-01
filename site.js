// Starting Six website. No trackers, nothing leaves the page: club name and signature stay in memory.
{
// Fill these in on release day; the closing section then shows the store buttons.
const STORE={ios:'',android:''};

// Until the stores open the button says what really happens: follow and play first.
const AL=STORE.ios||STORE.android;
const TR={al:AL?'Oyunu indir':'İlk oynayan ol',mac1:'Maç sayısı.',mac2:'Karar senin.',sert:'Sert servis',guvenli:'Güvenli servis',hedef:"Özkan'a servis",
 soz:'Her karar maçı değiştirir.',yeniden:'Yeniden servis',nedir:'Starting Six, iPhone ve Android için bir voleybol menajerlik oyunu.',
 renk1:'Formanı seç.',renk2:'Zeminini seç.',ad:'Kulübüne ad ver',tak1:'Taktiğini',tak2:'sen kur.',
 takm:'24-24. Karşıda çift blok bekliyor. En iyi smaçörüne yüksek top mu, ortadan hızlı pas mı?',
 kam1:'Kulübünü',kam2:'büyüt.',buyut:'Geliştir',bastan:'Baştan kur',
 imza:'Burayı imzala.',imzam:"Formanın göğsünü üç sponsor istiyor. Bugün imzala ya da %12 fazlasını iste ve masadan kalkmalarını göze al.",
 aka:'Altyapıdan.',akam:'Kasada tek yıldıza yetecek para var. Onu mu alırsın, yoksa yeri kendi altyapındaki 16 yaşındaki oyuncuya mı verirsin?',
 destek:'Destek',gizlilik:'Gizlilik',bekliyor:'{k} menajerini bekliyor.',kulubun:'Kulübün',yakinda:"iPhone ve Android'de yakında.",izle:"Instagram'da takip et",ios:"App Store'dan indir",android:"Google Play'den indir",
 ace:'Ace.',aut:'Filede.',kazan:'Sayı bizim.',takalt:'Oyunun taktik ekranı: sahada altı oyuncu ve hücum ayarları',akaalt:'Oyunun akademi ekranı: 16 yaşındaki oyuncunun kartı'};
const EN={bastan:'Start over',al:AL?'Get the game':'Be first to play',bekliyor:'{k} needs a manager.',kulubun:'Your club',yakinda:'Coming to iPhone and Android.',izle:'Follow on Instagram',ios:'Download on the App Store',android:'Get it on Google Play',ace:'Ace.',aut:'Into the net.',kazan:'Point.',
 takalt:'The tactics screen of the game: six players on court and the attack settings',akaalt:'The academy screen of the game: the card of a 16-year-old player'};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
for(const e of $$('[data-t]'))EN[e.dataset.t]??=e.textContent;
let dil='en';const t=k=>(dil==='tr'?TR:EN)[k]??EN[k];

// ---------- match point
const mac=$('#mac'),bekle=$('#v-bekle'),son=$('#v-sonuc'),yaz=$('#sonuc');
const dik=matchMedia('(max-aspect-ratio: 1/1)'),sakin=matchMedia('(prefers-reduced-motion: reduce)');
// an: second when the point is decided (medya/mac/mac.json, pointDecided). Nothing here depends on the
// moment of the hit, which the safe serve does not show on screen (contact is null there).
const SAHNE={sert:{f:'sert',an:5.9,y:'ace',h:25,a:23},aut:{f:'sert-aut',an:5.47,y:'aut',h:24,a:24,kotu:1},guvenli:{f:'guvenli',an:5.63,y:'kazan',h:25,a:23},hedef:{f:'hedef',an:6.25,y:'kazan',h:25,a:23}};
// where the loop may be left (mac.json, cutPoints): the ball is at the top of a bounce, as in frame 0 of every
// serve clip. [second, dissolve in ms]; the loop end is a hard cut.
const KES=[[0,0],[.867,100],[1.733,190],[2.633,190],[3.5,190],[4.367,100]];
const yol=f=>`medya/mac/${f}-${dik.matches?'d':'g'}`;
let sertler=0,secilen=null,zaman=0,kare=0;
const dongu=()=>{bekle.poster=yol('bekle')+'.webp';bekle.src=yol('bekle')+'.mp4';if(!sakin.matches)bekle.play().catch(()=>{});};
bekle.addEventListener('playing',()=>{bekle.classList.add('acik');if(!son.src)son.src=yol('sert')+'.mp4',son.preload='auto';},{once:true});
const skor=(h,a)=>{$('#sk-h').textContent=h;$('#sk-a').textContent=a;};
const dur=()=>{clearTimeout(zaman);cancelAnimationFrame(kare);son.removeEventListener('playing',goster);};
const karara=()=>{secilen=null;dur();mac.dataset.durum='karar';son.pause();son.style.transition='none';son.classList.remove('acik');yaz.hidden=true;$('#bitti').hidden=true;$('#secim').hidden=false;skor(24,23);if(bekle.readyState)bekle.currentTime=0;if(!sakin.matches)bekle.play().catch(()=>{});};
const acikla=()=>{if(!secilen||!yaz.hidden)return;const s=SAHNE[secilen];yaz.textContent=t(s.y);yaz.classList.toggle('kotu',!!s.kotu);yaz.hidden=false;skor(s.h,s.a);};
const bitir=()=>{if(!secilen||mac.dataset.durum==='bitti')return;dur();if(!son.classList.contains('acik'))son.pause();bekle.pause();acikla();mac.dataset.durum='bitti';$('#secim').hidden=true;$('#bitti').hidden=false;
  // the button that had focus is gone now
  if(document.activeElement===document.body)$('#yeniden').focus({preventScroll:true});};
let erime=0;
// timeupdate fires only four times a second, so the point is also watched frame by frame
const izle=()=>{if(!secilen||!yaz.hidden)return;if(son.currentTime>=SAHNE[secilen].an)acikla();else kare=requestAnimationFrame(izle);};
function goster(){son.style.transition=erime?`opacity ${erime}ms linear`:'none';son.classList.add('acik');bekle.pause();izle();}
// run `is` when the loop reaches its next cut point
const kesimde=is=>{const t0=bekle.currentTime;if(bekle.paused){is(t0<.05?0:190);return;}
  const i=KES.findIndex(k=>k[0]>t0),[c,ms]=KES[i]??[bekle.duration,0];
  const bak=()=>{const t=bekle.currentTime;if(t<c-.02&&t>=t0){kare=requestAnimationFrame(bak);return;}bekle.pause();bekle.currentTime=i<0?0:c;is(ms);};bak();};
const oyna=k=>{dur();
  // the hard serve is the risky one: every second try goes wrong, as it can in the game
  secilen=k==='sert'&&sertler++%2?'aut':k;const u=yol(SAHNE[secilen].f)+'.mp4';mac.dataset.durum='oyun';yaz.hidden=true;
  if(!son.src.endsWith(u)||son.error){son.preload='auto';son.src=u;}
  zaman=setTimeout(()=>{if(!son.classList.contains('acik'))bitir();},6000);
  kesimde(ms=>{erime=ms;son.currentTime=0;son.addEventListener('playing',goster,{once:true});son.play().catch(bitir);});};
son.addEventListener('timeupdate',()=>{if(secilen&&son.currentTime>=SAHNE[secilen].an)acikla();});
son.addEventListener('ended',bitir);son.addEventListener('error',bitir);
for(const b of $$('[data-sec]'))b.addEventListener('click',()=>oyna(b.dataset.sec));
$('#yeniden').addEventListener('click',()=>{karara();$('#secim button').focus({preventScroll:true});});
dik.addEventListener('change',()=>{son.removeAttribute('src');dongu();karara();});

// ---------- kit and floor
const KIT=[{id:'marti',ad:'White and navy',k1:'#16223F',k2:'#F2B01E'},{id:'kirmizi',ad:'Red and white',k1:'#B3202B',k2:'#F2F4F8'},{id:'sari',ad:'Yellow and navy',k1:'#F2C230',k2:'#1B2A55'},
 {id:'zumrut',ad:'Emerald and gold',k1:'#0F3D33',k2:'#E3B341'},{id:'sampiyon',ad:'Purple and gold',k1:'#4B2596',k2:'#E0B040'}];
const ZEMIN=[{id:'gece',ad:'Night blue',saha:'#1D3B6E',yan:'#1F7A7A'},{id:'bordo',ad:'Burgundy and gold',saha:'#7A1F2E',yan:'#D4A53A'},{id:'sultan',ad:'Purple and lilac',saha:'#5B3FA0',yan:'#B59CE6'},
 {id:'zumrut',ad:'Emerald and orange',saha:'#1F7A5A',yan:'#D27A3A'},{id:'klasik',ad:'Parquet',saha:'#E9AE62',yan:'#C4632F'}];
let kit=KIT[0],zem=ZEMIN[0];
const isik=h=>{const c=[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2];};
const fark=(a,b)=>{const x=isik(a),y=isik(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
const ink=h=>fark(h,'#0B1330')>fark(h,'#FFFFFF')?'#0B1330':'#FFFFFF';
const sahne=$('#sahne');
const resim=()=>{const g=!matchMedia('(max-width: 900px)').matches,i=new Image();i.alt='';i.src=`medya/kit/${kit.id}-${zem.id}-${g?'g':'d'}.webp`;const ben=i.src;sahne.dataset.son=ben;
  i.decode().catch(()=>{}).then(()=>{if(sahne.dataset.son!==ben)return;if(sahne.children.length)i.className='yeni';sahne.append(i);setTimeout(()=>{while(sahne.children.length>1&&sahne.lastChild===i)sahne.firstChild.remove();},650);});};
const boya=()=>{const r=document.documentElement.style,s=(k,v)=>r.setProperty(k,v);
  s('--k1',kit.k1);s('--k1-ink',ink(kit.k1));s('--k2',kit.k2);s('--saha',zem.saha);s('--saha-ink',ink(zem.saha));s('--yan',zem.yan);s('--yan-ink',ink(zem.yan));
  // the giant club name takes the kit colour that stands out best on the surround
  s('--dev-renk',[kit.k1,kit.k2,'#FFFFFF','#0B1330'].sort((a,b)=>fark(b,zem.yan)-fark(a,zem.yan)).find((c,i)=>i===0||fark(c,zem.yan)>3.2));
  $('#alti').src=`medya/alti/${kit.id}.webp`;resim();
  $$('#kitler button').forEach((b,i)=>{b.ariaChecked=KIT[i]===kit;b.tabIndex=KIT[i]===kit?0:-1;});$$('#zeminler button').forEach((b,i)=>{b.ariaChecked=ZEMIN[i]===zem;b.tabIndex=ZEMIN[i]===zem?0:-1;});};
const sec=(kutu,liste,ciz,ata)=>{liste.forEach(o=>{const b=document.createElement('button');b.type='button';b.role='radio';b.ariaLabel=o.ad;b.innerHTML=ciz(o);b.addEventListener('click',()=>{ata(o);boya();});kutu.append(b);});
  kutu.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();const B=[...kutu.children],n=B[(B.indexOf(document.activeElement)+d+B.length)%B.length];n.focus();n.click();});};
sec($('#kitler'),KIT,o=>`<img src="medya/kit/${o.id}.jpg" alt="" width="180" height="180">`,o=>kit=o);
sec($('#zeminler'),ZEMIN,o=>`<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="4" fill="${o.yan}"/><path d="M5 11h30v18H5z" fill="${o.saha}" stroke="#fff" stroke-width="1.4"/><path d="M20 8v24M15 11v18M25 11v18" stroke="#fff" stroke-width="1.1"/></svg>`,o=>zem=o);

// ---------- campus: thirty angles of the real model, three sizes of club
{const k=$('#maket'),cv=k.firstElementChild,g=cv.getContext('2d'),A=30,K=[[],[],[]];let b=0,a=0,hiz=0,tut=null,is=0;
const yukle=n=>K[n].length?K[n]:(K[n]=Array.from({length:A},(_,i)=>{const r=new Image();r.src=`medya/kampus/${n}-${String(i).padStart(2,'0')}.webp`;r.onload=()=>{if(n===b)ciz();};return r;}));
const ciz=()=>{const L=K[b];if(!L.length)return;const i=((Math.round(a)%A)+A)%A;let r=L[i];for(let d=1;!(r.complete&&r.naturalWidth)&&d<A;d++)r=L[(i+d)%A];if(!r.complete||!r.naturalWidth)return;g.clearRect(0,0,1280,940);g.drawImage(r,0,0,1280,940);k.ariaValueNow=i;};
const don=()=>{is=0;if(tut)return;a+=hiz;hiz*=.94;ciz();if(Math.abs(hiz)>.02)is=requestAnimationFrame(don);};
const it=h=>{hiz=h;if(!is)is=requestAnimationFrame(don);};
k.addEventListener('pointerdown',e=>{k.setPointerCapture(e.pointerId);tut={x:e.clientX,a,z:e.timeStamp,v:0};});
k.addEventListener('pointermove',e=>{if(!tut)return;const y=tut.a-(e.clientX-tut.x)/k.clientWidth*A*.75,dz=Math.max(8,e.timeStamp-tut.z);tut.v=(y-a)/dz*16;tut.z=e.timeStamp;a=y;ciz();});
for(const o of['pointerup','pointercancel'])k.addEventListener(o,e=>{if(!tut)return;const v=e.timeStamp-tut.z>90?0:tut.v;tut=null;if(!sakin.matches)it(Math.max(-1.6,Math.min(1.6,v)));});
k.addEventListener('keydown',e=>{const d={ArrowLeft:1,ArrowRight:-1}[e.key];if(d){e.preventDefault();a+=d;ciz();}});
const sev=()=>{$('#seviye').innerHTML=[0,1,2].map(i=>`<i class="${i<=b?'dolu':''}"></i>`).join('');$('#seviye').ariaLabel=`${b+1} / 3`;const d=$('#buyut');d.dataset.t=b===2?'bastan':'buyut';d.textContent=t(d.dataset.t);};
$('#buyut').addEventListener('click',async()=>{const n=(b+1)%3,L=yukle(n),i=((Math.round(a)%A)+A)%A;try{await L[i].decode();}catch(e){}b=n;sev();ciz();cv.classList.remove('pat');void cv.offsetWidth;cv.classList.add('pat');if(!sakin.matches)it(.75);if(n<2)yukle(n+1);});
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();yukle(0);ciz();},{rootMargin:'900px'}).observe(k);
// one slow turn when it first comes into view, so it is clear that it can be turned
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();if(!sakin.matches)it(.55);yukle(1);},{threshold:.55}).observe(k);
window.__sev=sev;}

// ---------- club name
const alan=$('#kulup'),dev=$('#dev');
const adla=()=>{const a=alan.value.trim();dev.textContent=a||'STARTING SIX';dev.lang=dil;$('#bekliyor').textContent=t('bekliyor').replace('{k}',a||t('kulubun'));sigdir();};
const sigdir=()=>{dev.style.fontSize='100px';const w=dev.scrollWidth;dev.style.fontSize=Math.min(innerWidth*.2,innerWidth*.94/w*100)+'px';};
alan.addEventListener('input',adla);addEventListener('resize',sigdir);

// ---------- signature
const ALAN={x:.545,y:.285,w:.33,h:.3};
const c=$('#kalem'),x=c.getContext('2d');let yol2=null,bitti=0,uzun=0;
Object.assign(c.style,{left:ALAN.x*100+'%',top:ALAN.y*100+'%',width:ALAN.w*100+'%',height:ALAN.h*100+'%'});
const kur=()=>{const r=c.getBoundingClientRect(),d=Math.min(3,devicePixelRatio||1);if(!r.width||!r.height||(Math.abs(c.width-r.width*d)<2&&Math.abs(c.height-r.height*d)<2))return;c.width=r.width*d;c.height=r.height*d;x.scale(d,d);x.lineCap=x.lineJoin='round';x.strokeStyle='#1B2C66';};
new ResizeObserver(kur).observe(c);
const nok=e=>{const r=c.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top,z:e.timeStamp};};
const imzalandi=()=>{$('.gogus').classList.add('imzali');const k=$('#imza-kopya');k.width=c.width;k.height=c.height;const y=k.getContext('2d');y.drawImage(c,0,0);y.globalCompositeOperation='source-in';y.fillStyle='#F2EEE8';y.fillRect(0,0,k.width,k.height);$('#imzan').hidden=false;};
c.addEventListener('pointerdown',e=>{kur();c.parentNode.classList.add('alindi');c.setPointerCapture(e.pointerId);if(bitti&&uzun>0&&e.timeStamp-bitti>2500){x.clearRect(0,0,c.width,c.height);uzun=0;}yol2=nok(e);});
c.addEventListener('pointermove',e=>{if(!yol2)return;for(const q of e.getCoalescedEvents?.()??[e]){const p=nok(q),d=Math.hypot(p.x-yol2.x,p.y-yol2.y),v=d/Math.max(1,p.z-yol2.z);if(d<1)continue;x.lineWidth=Math.max(1.3,Math.min(3.6,3.6-v*1.4));x.beginPath();x.moveTo(yol2.x,yol2.y);x.lineTo(p.x,p.y);x.stroke();uzun+=d;yol2=p;}});
const kalk=e=>{if(!yol2)return;yol2=null;bitti=e.timeStamp;if(uzun>c.clientWidth*.5)imzalandi();};
c.addEventListener('pointerup',kalk);c.addEventListener('pointercancel',kalk);

// ---------- store buttons
const dukkan=()=>{const m=$('#magaza');m.replaceChildren();const btn=(h,s,cl='dugme')=>{const a=document.createElement('a');a.className=cl;a.href=h;a.textContent=s;m.append(a);};
  if(STORE.ios)btn(STORE.ios,t('ios'));if(STORE.android)btn(STORE.android,t('android'));
  if(!STORE.ios&&!STORE.android){const p=document.createElement('p');p.textContent=t('yakinda');m.append(p);btn('https://www.instagram.com/startingsixmanager/',t('izle'));}};

// ---------- language
const dile=d=>{dil=d;document.documentElement.lang=d;for(const e of $$('[data-t]'))e.textContent=t(e.dataset.t);for(const e of $$('[data-alt]'))e.alt=t(e.dataset.alt);$('#dil-en').ariaPressed=d==='en';$('#dil-tr').ariaPressed=d==='tr';if(!yaz.hidden&&secilen)yaz.textContent=t(SAHNE[secilen].y);dukkan();window.__sev();adla();};
$('#dil-en').addEventListener('click',()=>dile('en'));$('#dil-tr').addEventListener('click',()=>dile('tr'));

dile((navigator.language||'en').toLowerCase().startsWith('tr')?'tr':'en');boya();dongu();
document.fonts?.ready.then(sigdir);
// pause the loop when it is off screen
new IntersectionObserver(([g])=>{if(mac.dataset.durum!=='karar'||sakin.matches)return;g.isIntersecting?bekle.play().catch(()=>{}):bekle.pause();}).observe(mac);
}
