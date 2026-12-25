(()=>{
const ZAP="5516988100054",$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const PARADO=matchMedia("(prefers-reduced-motion: reduce)").matches;
const lim=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t,suave=t=>(t=lim(t,0,1),t*t*t*(t*(t*6-15)+10)),f=n=>n.toFixed(1);

/* WhatsApp */
const zap=(el,msg)=>{if(!ZAP)return;el.href=`https://wa.me/${ZAP}?text=${encodeURIComponent(msg)}`;el.target="_blank";el.rel="noopener"};
$$("[data-wa]").forEach(a=>zap(a,"Olá! Vi o site do Espaço Levida e quero marcar uma aula de pilates."));
$("[data-ano]").textContent=new Date().getFullYear();

/* A figura da logo: uma linha só. mao = ponta do braço; na posição REPOUSO o desenho é exatamente o da logo. */
const REPOUSO=[790,151.5];
function pose(H){
  const u=lim((790-H[0])/360,-.3,1.1),g=Math.max(0,u)*.1,L=[581.5+30*Math.max(0,u),435],d=[Math.sin(g),-Math.cos(g)];
  const c2=[L[0]+d[0]*111,L[1]+d[1]*111],c1=[H[0]+.42*(c2[0]-H[0])-7.4,H[1]+.42*(c2[1]-H[1])-8.9],c3=[L[0]-d[0]*121,L[1]-d[1]*121];
  return{corpo:[H,c1,c2,L,c3,[741,628],[902,698]],perna:PERNA.map((p,i)=>i?p:[604+13*Math.max(0,u),517]),cab:cabeca(H,c1,c2,L)};
}
const PERNA=[[604,517],[567,517],[542,508],[512,508],[495,508],[487,512],[484,527],[476,576],[462,636],[447,697]];
const bez=(a,b,c,d,t)=>{const m=1-t;return[0,1].map(i=>m*m*m*a[i]+3*m*m*t*b[i]+3*m*t*t*c[i]+t*t*t*d[i])};
const tan=(a,b,c,d,t)=>{const m=1-t,v=[0,1].map(i=>m*m*(b[i]-a[i])+2*m*t*(c[i]-b[i])+t*t*(d[i]-c[i])),l=Math.hypot(...v)||1;return[v[0]/l,v[1]/l]};
let desvio=null;const T0=.56;
function cabeca(...c){const p=bez(...c,T0),t=tan(...c,T0);if(!desvio){const x=591.8-p[0],y=275.6-p[1];desvio=[x*t[0]+y*t[1],-x*t[1]+y*t[0]]}return[p[0]+desvio[0]*t[0]-desvio[1]*t[1],p[1]+desvio[0]*t[1]+desvio[1]*t[0]]}
{const L=[581.5,435];cabeca(REPOUSO,[694.6,215],[581.5,324],L)}
/* recolhida, como no começo de um rolamento da coluna */
const BOLA={corpo:[[452,686],[486,640],[540,574],[640,566],[742,558],[846,618],[902,698]],perna:[[668,598],[620,592],[578,590],[546,594],[526,597],[516,604],[510,618],[498,644],[480,672],[447,697]],cab:[520,652]};
const lerpP=(a,b,t)=>({corpo:a.corpo.map((p,i)=>[mix(p[0],b.corpo[i][0],t),mix(p[1],b.corpo[i][1],t)]),perna:a.perna.map((p,i)=>[mix(p[0],b.perna[i][0],t),mix(p[1],b.perna[i][1],t)]),cab:[mix(a.cab[0],b.cab[0],t),mix(a.cab[1],b.cab[1],t)]});
const curva=p=>"M"+p.map((q,i)=>(i%3==1?"C":"")+f(q[0])+" "+f(q[1])).join(" ");
const pinta=(svg,p)=>{$(".s-corpo",svg).setAttribute("d",curva(p.corpo));$(".s-perna",svg).setAttribute("d",curva(p.perna));const c=$(".s-cab",svg);c.setAttribute("cx",f(p.cab[0]));c.setAttribute("cy",f(p.cab[1]))};

/* Abertura: a figura desenrola a coluna, as paredes sobem, o arco fecha e o nome se levanta do chão */
const topo=$(".topo__l"),logos=$$(".logo",topo),txt=$(".topo__t"),FIM=3.1;
const traco=(el,v)=>{if(v>=1){el.removeAttribute("stroke-dasharray");el.removeAttribute("stroke-dashoffset");el.style.visibility="";return}el.style.visibility=v<=0?"hidden":"";const n=+(el.dataset.n||(el.dataset.n=el.getTotalLength()));el.setAttribute("stroke-dasharray",`${n*v} ${n*2}`);el.setAttribute("stroke-dashoffset",-n*(1-v)/2)};
function quadro(t){logos.forEach(s=>{
  const arco=$(".s-arco",s),base=$(".s-base",s);
  traco(base,suave(t/1.5));
  /* o arco cresce das duas paredes para o alto */
  const a=suave((t-1.05)/1.35);if(a>=1){traco(arco,1)}else{const n=+(arco.dataset.n||(arco.dataset.n=arco.getTotalLength()));arco.style.visibility=a<=0?"hidden":"";arco.setAttribute("stroke-dashoffset",0);arco.setAttribute("stroke-dasharray",`${n*a/2} ${n*(1-a)} ${n*a/2} ${n}`)}
  const e=suave((t-.35)/2.15),bal=Math.sin(e*Math.PI);
  const alvo=pose([mix(560,REPOUSO[0],suave((t-.9)/1.6)),mix(330,REPOUSO[1],e)]);
  const p=lerpP(BOLA,alvo,e);p.cab[0]-=34*bal;p.cab[1]-=16*bal;pinta(s,p);
  $(".s-corpo",s).style.opacity=$(".s-perna",s).style.opacity=$(".s-cab",s).style.opacity=suave(t/.6);
  $$(".s-l",s).forEach((l,i)=>l.setAttribute("transform",`translate(0 ${f(300*(1-suave((t-1.35-i*.1)/1.15)))})`));
  const x=suave((t-2.2)/.8);$(".s-esp",s).style.opacity=x;const q=$(".s-pil",s);if(q)q.style.opacity=x})}
let ini=0,vendoTopo=true,rodando=false;
function anda(ms){if(!vendoTopo){rodando=false;return}rodando=true;if(!ini)ini=ms;const t=(ms-ini)/1000;
  if(t<FIM)quadro(t);else{if(!anda.ok){anda.ok=true;quadro(FIM)}
    /* depois de pronta, ela respira: 8 s por ciclo, começando do repouso */
    const r=(1-Math.cos((t-FIM)/8*2*Math.PI))/2;logos.forEach(s=>pinta(s,pose([REPOUSO[0]-26*r,REPOUSO[1]-34*r])))}
  if(t>2.3)txt.classList.add("v");requestAnimationFrame(anda)}
if(PARADO){quadro(FIM);topo.classList.add("pronta");txt.classList.add("v")}else{quadro(0);topo.classList.add("pronta");requestAnimationFrame(anda);
  topo.addEventListener("click",()=>{if(anda.ok){ini=0;anda.ok=false}});
  new IntersectionObserver(([e])=>{vendoTopo=e.isIntersecting;if(vendoTopo&&!rodando){if(!anda.ok)ini=0;requestAnimationFrame(anda)}}).observe(topo)}

/* Estenda a mão: mola entre a mão e o arco */
const arco=$(".arco"),mao=$("[data-mao]"),mola=$("[data-mola]"),C=[656,286],R=337.5,ANG=[160,125,90,55,20],NS="http://www.w3.org/2000/svg";
const noArco=(g,r)=>[C[0]+r*Math.cos(g*Math.PI/180),C[1]-r*Math.sin(g*Math.PI/180)];
const abas=$$("[data-ap]"),fichas=$$("[data-f]"),quero=$("[data-quero]");
const nos=ANG.map((g,i)=>{const G=document.createElementNS(NS,"g"),[x,y]=noArco(g,R),[a,b]=noArco(g,R+44);G.setAttribute("class","no");G.innerHTML=`<circle class="pt" cx="${f(x)}" cy="${f(y)}" r="11"/><text x="${f(a)}" y="${f(b+(i==2?0:8))}" text-anchor="${i<2?"end":i>2?"start":"middle"}">${abas[i].textContent}</text>`;return G});
nos.forEach(n=>arco.insertBefore(n,mao));
const alvoDe=i=>noArco(ANG[i],[196,226,212,206,214][i]);
let sel=2,h=[...REPOUSO],vh=[0,0],ang=55,va=0,alvo=alvoDe(2),alvoA=90,pega=null,vendo=false,vivo=false,ult=0,espera=true;
function escolhe(i){sel=i;abas.forEach((b,k)=>b.setAttribute("aria-pressed",k==i));fichas.forEach((e,k)=>e.classList.toggle("on",k==i));nos.forEach((n,k)=>n.classList.toggle("on",k==i));
  const fr=fichas[i].dataset.frase;quero.textContent=`Quero uma aula ${fr}`;zap(quero,`Olá! Vi o site do Espaço Levida e quero marcar uma aula de pilates. Fiquei com vontade de começar ${fr}.`)}
function vai(i){escolhe(i);alvo=alvoDe(i);alvoA=ANG[i];if(PARADO){h=[...alvo];ang=alvoA;desenha()}}
function desenha(t=0){const b=PARADO||pega?0:Math.sin(t*2*Math.PI/7),H=[h[0]+5*b,h[1]-9*b];pinta(arco,pose(H));mao.setAttribute("transform",`translate(${f(H[0])} ${f(H[1])})`);
  const P=noArco(ang,R),dx=H[0]-P[0],dy=H[1]-P[1],n=Math.hypot(dx,dy)||1,ux=dx/n,uy=dy/n,m=lim(n*.12,4,18),am=lim(1700/n,6,15),voltas=9;
  let d=`M${f(P[0])} ${f(P[1])}`;for(let i=0;i<=voltas*14;i++){const k=i/(voltas*14),q=k*voltas*2*Math.PI,l=m+k*(n-2*m)-Math.cos(q)*am*.4+am*.4,s=Math.sin(q)*am;d+=`L${f(P[0]+ux*l-uy*s)} ${f(P[1]+uy*l+ux*s)}`}
  mola.setAttribute("d",d+`L${f(H[0])} ${f(H[1])}`)}
function passo(ms){if(!vendo){vivo=false;return}vivo=true;let dt=Math.min(.05,(ms-(ult||ms))/1000);ult=ms;
  const k=pega?170:15,am=pega?24:2.3;for(let n=0;n<4;n++){const s=dt/4;for(const i of[0,1]){vh[i]+=((alvo[i]-h[i])*k-vh[i]*am)*s;h[i]+=vh[i]*s}va+=((alvoA-ang)*22-va*8)*s;ang+=va*s}
  desenha(ms/1000);requestAnimationFrame(passo)}
const ponto=e=>{const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(arco.getScreenCTM().inverse());return[p.x,p.y]};
const grau=p=>{let g=Math.atan2(C[1]-p[1],p[0]-C[0])*180/Math.PI;if(g<-90)g+=360;return lim(g,ANG[4],ANG[0])};
const perto=g=>ANG.reduce((m,a,i)=>Math.abs(a-g)<Math.abs(ANG[m]-g)?i:m,0);
function puxa(e){const p=ponto(e),x=p[0]-pega.dx,y=p[1]-pega.dy;let q=[x-C[0],y-C[1]],r=Math.hypot(...q),mx=286;if(r>mx)q=q.map(v=>v*mx/r);const P=[C[0]+q[0],Math.min(C[1]+q[1],470)];
  alvo=P;const g=grau([x,y]);if(r>40)alvoA=g;const i=perto(alvoA);if(i!=sel)escolhe(i);if(PARADO){h=[...P];ang=alvoA;desenha()}}
mao.addEventListener("pointerdown",e=>{if(e.button)return;e.preventDefault();const p=ponto(e);pega={id:e.pointerId,dx:p[0]-h[0],dy:p[1]-h[1]};mao.setPointerCapture(e.pointerId);mao.classList.add("pega")});
mao.addEventListener("pointermove",e=>{if(pega&&e.pointerId==pega.id)puxa(e)});
const solta=e=>{if(!pega||e.pointerId!=pega.id)return;pega=null;mao.classList.remove("pega");vai(sel)};
["pointerup","pointercancel","lostpointercapture"].forEach(n=>mao.addEventListener(n,solta));
mao.addEventListener("touchstart",e=>e.preventDefault(),{passive:false});
arco.addEventListener("click",e=>{if(!e.target.closest(".mao"))vai(perto(grau(ponto(e))))});
abas.forEach((b,i)=>b.addEventListener("click",()=>vai(i)));
escolhe(2);if(PARADO)vai(2);else{desenha();new IntersectionObserver(([e])=>{vendo=e.isIntersecting;if(vendo&&!vivo){ult=0;requestAnimationFrame(passo)}},{threshold:.15}).observe(arco)}

/* Horário no fuso de Araraquara. ?quando=2026-12-28T10:00 simula */
const HR={1:[7,21],2:[7,21],3:[6.5,21],4:[7,21],5:[6.5,21],6:[7,12]},NOME=["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
const teste=new URLSearchParams(location.search).get("quando");
const agora=()=>{if(teste)return new Date(teste+":00Z");const p=Object.fromEntries(new Intl.DateTimeFormat("en-CA",{timeZone:"America/Sao_Paulo",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));return new Date(`${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:00Z`)};
const feriado=d=>{const a=d.getUTCFullYear(),k=d.toISOString().slice(5,10);if(["01-01","04-21","05-01","09-07","10-12","11-02","11-15","11-20","12-25"].includes(k))return true;
  const c=Math.floor(a/100),g=a%19,e=(c-Math.floor(c/4)-Math.floor((8*c+13)/25)+19*g+15)%30,i=e-Math.floor(e/28)*(1-Math.floor(29/(e+1))*Math.floor((21-g)/11)),j=(a+Math.floor(a/4)+i+2-c+Math.floor(c/4))%7,l=i-j,m=3+Math.floor((l+40)/44),pas=Date.UTC(a,m-1,l+28-31*Math.floor(m/4));
  return Date.UTC(a,d.getUTCMonth(),d.getUTCDate())==pas-2*864e5};
const hora=v=>Math.floor(v)+"h"+(v%1?"30":"");
const linhas=$$(".dias li"),X=v=>(v-5)/17*1000;
/* reta até abrir, sobe, fica, desce: k = quanto da curva já se ergueu */
const altura=(a,b,v)=>{const s=1.15;return a==b?0:suave((v-a+s*.5)/s)*suave((b+s*.5-v)/s)};
const risca=(li,k)=>{const a=+li.dataset.a,b=+li.dataset.b;let d="";for(let x=0;x<=1000;x+=8)d+=(x?"L":"M")+x+" "+f(98-72*k*altura(a,b,5+x/1000*17));$("path",li).setAttribute("d",d)};
function relogio(){const d=agora(),dia=d.getUTCDay(),v=d.getUTCHours()+d.getUTCMinutes()/60,H=HR[dia],fer=feriado(d),st=$("[data-st]"),s2=$("[data-st2]");
  if(fer){st.textContent="Hoje é feriado";s2.textContent="confirme pelo WhatsApp"}
  else if(H&&v>=H[0]&&v<H[1]){st.textContent="Aberto agora";s2.textContent=`até as ${hora(H[1])}, com hora marcada`}
  else{let n=0;if(!(H&&v<H[0]))do{n++}while(!HR[(dia+n)%7]||feriado(new Date(+d+n*864e5)));const q=(dia+n)%7;st.textContent="Fechado agora";s2.textContent=`abre ${n==0?"hoje":n==1?"amanhã":q==6||q==0?"no "+NOME[q]:"na "+NOME[q]}, às ${hora(HR[q][0])}`}
  linhas.forEach(li=>{const hj=li.dataset.dias.split(",").includes(""+dia);li.classList.toggle("hoje",hj);const b=$(".agora",li),s=$("svg",li);if(hj&&v>=5&&v<=22&&!fer){b.style.display="block";b.style.left=s.parentNode===li?s.getBoundingClientRect().left-li.getBoundingClientRect().left+X(v)/1000*s.getBoundingClientRect().width+"px":"";b.dataset.v=v;const r=s.getBoundingClientRect(),k=+(li.dataset.k||0);b.style.top=r.top-li.getBoundingClientRect().top+(98-72*k*altura(+li.dataset.a,+li.dataset.b,v))/110*r.height+"px"}else b.style.display="none"})}
linhas.forEach(li=>{li.dataset.k=PARADO?1:0;risca(li,+li.dataset.k)});relogio();setInterval(relogio,30000);addEventListener("resize",relogio);
if(!PARADO){const o=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;o.unobserve(e.target);const li=e.target,i=linhas.indexOf(li);let t0=0;const g=ms=>{t0=t0||ms;const k=suave((ms-t0-i*160)/2200);li.dataset.k=k;risca(li,k);relogio();if(k<1)requestAnimationFrame(g)};requestAnimationFrame(g)}),{threshold:.4});linhas.forEach(l=>o.observe(l))}

/* entradas e barra */
const v=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("v");v.unobserve(e.target)}}),{threshold:.18});$$("[data-v]").forEach(e=>PARADO?e.classList.add("v"):v.observe(e));
const barra=$(".barra"),rola=()=>{const on=scrollY>innerHeight*.72;barra.classList.toggle("on",on);$$(".barra__l,.barra__b").forEach(a=>on?a.removeAttribute("tabindex"):a.tabIndex=-1)};
addEventListener("scroll",rola,{passive:true});rola();
window.levida={quadro,estado:()=>({sel,h:h.map(Math.round),ang:Math.round(ang)})};
})();
