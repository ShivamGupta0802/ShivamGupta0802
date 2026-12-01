// Termfolio generator, adapted for headless use. See LICENSE.
import fs from 'node:fs';
const accent='#3fb950'; const values={"t_skills":"Java: 50\nReact: 50\nJavaScript: 50\nSwing: 50\nVite: 50\nHTML: 50\nCSS: 50\nGit: 100","t_perf":"Desktop: 33\nWeb: 33\nDSA: 33\nLinked: 100","handle":"ShivamGupta0802","art":"inv","plan":"[x] Turn banking workflows into a Java desktop app\n[x] Build small useful React tools\n[~] Sharpen algorithms and software fundamentals","t_stats":"3 | Featured repositories\n3 | React mini apps\n1 | Java desktop app\n2 | Application stacks","t_traits":"BUILD | From idea to app\nDEBUG | Find the why\nLEARN | Algorithms and Java\nCREATE | Interfaces that work","t_idh":"DEVELOPER ID","t_id":"DEV-0001","t_bsub":"Projects and technologies I explore.","t_build":"</> | Web Apps | React and Vite\nJ | Desktop Apps | Java and Swing\n{ } | Algorithms | Coding practice\nDB | Persistence | Java file storage\nUI | Interfaces | Practical design\n+ | Next project | Keep exploring","c_sel0":"0","c_sel1":"1","c_sel2":"2","c_sel3":"3","l1":"","l2":"","l3":"","l4":""}; const rows=[["Name","Shivam Gupta"],["Role","Developer"],["Stack","Java / React / JavaScript"],["Focus","Software development"],["Status","Building and learning"]]; const enabled=new Set(['on_stats','on_traits','on_id','on_build']); const document={querySelectorAll:()=>rows.map(([k,v])=>({children:[{value:k},{value:v}],dataset:{}}))}; const $=id=>({value:values[id]||'',checked:enabled.has(id)}); const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); const ascii=s=>Array.from(s).map(c=>c.codePointAt(0)>127?'&#'+c.codePointAt(0)+';':c).join('');
const ARTS={
inv:[["..#.....#..","...#...#...","..#######..",".##.###.##.","###########","#.#######.#","#.#.....#.#","...##.##..."],["..#.....#..","#..#...#..#","#.#######.#","###.###.###","###########",".#########.","..#.....#..",".#.......#."]],
rocket:[["....#....","...###...","..#####..","..#.#.#..","..#####..",".#######.",".#######.","#.#####.#","#.#####.#","..#...#..","...###...","....#...."],["....#....","...###...","..#####..","..#.#.#..","..#####..",".#######.",".#######.","#.#####.#","#.#####.#","..#.#.#..","...###...","...###..."]],
ghost:[["...#####...","..#######..",".#########.",".#..###..#.",".#..###..#.",".#########.",".#########.",".#########.",".##.###.##.",".#...#...#."],["...#####...","..#######..",".#########.",".#..###..#.",".#..###..#.",".#########.",".#########.",".#########.",".#.#####.#.","...#...#..."]],
robot:[[".....#.....","....###....","..#######..",".#########.",".##.###.##.",".#########.",".##.....##.",".#########.","..#.....#..",".##.....##."],["......#....",".....###...","..#######..",".#########.",".##.###.##.",".#########.",".##.....##.",".#########.",".#.......#.","##.......##"]],
heart:[["..###.###..",".#########.","###########","###########",".#########.","..#######..","...#####...","....###....",".....#....."],["...........","..##...##..",".#########.",".#########.",".#########.","..#######..","...#####...","....###....",".....#....."]],
coffee:[["...#...#....","....#...#...","...#...#....","............",".#########..",".#########.#",".#########.#","..#######.#.","..#######...","...#####...."],["....#...#...","...#...#....","....#...#...","............",".#########..",".#########.#",".#########.#","..#######.#.","..#######...","...#####...."]],
ufo:[[".....###.....","....#####....",".###########.","#############","#.##.##.##.##",".###########.","...#.....#...","..#.......#.."],[".....###.....","....#####....",".###########.","#############","##.##.##.##.#",".###########.","...#.....#...",".#.........#."]]
};
function anim(k,N){if(N<2)return'';let v,kt;if(k==0){v='1;0;0';kt=`0;${1/N};1`}else if(k==N-1){v='0;1';kt=`0;${k/N}`}else{v='0;1;0;0';kt=`0;${k/N};${(k+1)/N};1`}return `<animate attributeName="opacity" calcMode="discrete" values="${v}" keyTimes="${kt}" dur="${N*.5}s" repeatCount="indefinite"/>`}
function parseGrid(){
  const fr=$('grid').value.replace(/\r/g,'').split(/\n\s*\n/).map(b=>b.split('\n').map(l=>l.trimEnd()).filter(l=>l.length)).filter(f=>f.length).slice(0,4);
  const f=fr.length?fr:[['#']];
  const C=Math.min(24,Math.max(...f.flat().map(l=>l.length))),R=Math.min(24,Math.max(...f.map(x=>x.length)));
  return f.map(x=>Array.from({length:R},(_,r)=>(x[r]||'').slice(0,C).padEnd(C,'.')));
}
function pix(n,A){
  const fr=n=='custom'?parseGrid():ARTS[n],R=fr[0].length,C=fr[0][0].length,st=Math.min(22,Math.floor(260/Math.max(R,C))),px=st-2;
  const x0=50+Math.floor((240-C*st)/2),y0=100+Math.floor((250-R*st)/2);
  let g='';
  fr.forEach((f,k)=>{
    let d='';
    f.forEach((row,r)=>{[...row].forEach((ch,c)=>{if('#Xx1█■*'.includes(ch))d+=`M${x0+c*st} ${y0+r*st}h${px}v${px}h-${px}z`})});
    g+=`<g opacity="${k?0:1}"><path fill="${A}" d="${d}"/>${anim(k,fr.length)}</g>`;
  });
  return [g,y0+R*st];
}

function build(){
  const A=accent,handle=($('handle').value.trim()||'your-username').replace(/\s+/g,'');
  const rows=[...document.querySelectorAll('.frow')].map(r=>[r.children[0].value.trim(),r.children[1].value.trim()||r.dataset.ph||'']).filter(r=>r[0]||r[1]);
  const plan=$('plan').value.split('\n').filter(l=>l.trim());
  const art=$('art').value;
  const [artSvg,artEnd]=art=='none'?['',0]:pix(art,A);
  const ix=art=='none'?60:340;
  const maxL=Math.max(1,...rows.map(r=>r[0].length+1));
  const vx=Math.round(ix+(maxL+1)*9.2);
  let y=156,info=`<text x="${ix}" y="110" fill="${A}" font-weight="bold">${esc(handle)}@github</text><text x="${ix}" y="128" fill="#8b949e">${'-'.repeat(handle.length+7)}</text>`;
  rows.forEach(r=>{info+=`<text x="${ix}" y="${y}" fill="${A}" font-weight="bold">${esc(r[0])}:</text><text x="${vx}" y="${y}" fill="#c9d1d9">${esc(r[1])}</text>`;y+=26});
  const barY=y-4,bc=['#ff7b72','#ffa657','#e3b341','#3fb950','#56d4dd','#79c0ff','#d2a8ff','#c9d1d9'];
  const bar=bc.map((c,i)=>`<rect x="${ix+i*36}" y="${barY}" width="36" height="22" fill="${c}"/>`).join('');
  const py=Math.max(artEnd,barY+22)+40;
  let pl=`<text x="30" y="${py}" fill="${A}" font-weight="bold">${esc(handle)}@github<tspan fill="#8b949e">:~$</tspan><tspan fill="#c9d1d9"> cat ~/.plan</tspan></text>`;
  let yy=py+24;
  plan.forEach(l=>{const m=l.match(/^\s*\[(.?)\]\s*(.*)$/);pl+=m?`<text x="30" y="${yy}" fill="#c9d1d9"><tspan fill="#8b949e">[${esc(m[1]||' ')}]</tspan> ${esc(m[2])}</text>`:`<text x="30" y="${yy}" fill="#c9d1d9">${esc(l)}</text>`;yy+=22});
  yy+=8;
  const cx=30+(handle.length+10)*9+8;
  pl+=`<text x="30" y="${yy}" fill="${A}" font-weight="bold">${esc(handle)}@github<tspan fill="#8b949e">:~$</tspan></text><rect x="${cx}" y="${yy-14}" width="9" height="17" fill="${A}"><animate attributeName="opacity" values="1;1;0;0" keyTimes="0;.5;.5;1" dur="1.1s" repeatCount="indefinite"/></rect>`;
  const H=yy+32;
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="${H}" viewBox="0 0 900 ${H}" font-family="'SF Mono','Fira Code',Consolas,Menlo,monospace" font-size="15"><rect width="900" height="${H}" rx="12" fill="#0d1117" stroke="#30363d"/><path d="M0 12a12 12 0 0 1 12-12h876a12 12 0 0 1 12 12v28H0z" fill="#161b22"/><circle cx="26" cy="20" r="7" fill="#ff5f56"/><circle cx="50" cy="20" r="7" fill="#ffbd2e"/><circle cx="74" cy="20" r="7" fill="#27c93f"/><text x="450" y="25" text-anchor="middle" fill="#8b949e" font-size="13">${esc(handle)}@github: ~ — zsh</text><text x="30" y="72" fill="${A}" font-weight="bold">${esc(handle)}@github<tspan fill="#8b949e">:~$</tspan><tspan fill="#c9d1d9"> neofetch</tspan></text>${artSvg}${info}${bar}${pl}</svg>`;
  return ascii(svg);
}
const FF="'SF Mono','Fira Code',Consolas,Menlo,monospace";
const svgw=(w,h,b)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="${FF}" font-size="14"><rect width="${w}" height="${h}" rx="12" fill="#0d1117" stroke="#30363d"/>${b}</svg>`;
const tx=(x,y,s,f,z,b,a)=>`<text x="${x}" y="${y}" fill="${f||'#c9d1d9'}" font-size="${z||14}"${b?' font-weight="bold"':''} text-anchor="${a||'start'}">${esc(s)}</text>`;
const rc=(x,y,w,h,f,e,i)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e||''}>${i||''}</rect>`;
const an=(a,v,d,kt,b)=>`<animate attributeName="${a}" values="${v}"${kt?` keyTimes="${kt}"`:''} dur="${d}s" begin="${b||0}s" repeatCount="indefinite"/>`;
const bar=t=>`<path d="M0 12a12 12 0 0 1 12-12h876a12 12 0 0 1 12 12v28H0z" fill="#161b22"/><circle cx="26" cy="20" r="7" fill="#ff5f56"/><circle cx="50" cy="20" r="7" fill="#ffbd2e"/><circle cx="74" cy="20" r="7" fill="#27c93f"/>`+tx(450,25,t,'#8b949e',13,0,'middle');
const lines=id=>$(id).value.split('\n').map(l=>l.trim()).filter(Boolean);
const num=(s,d)=>{const n=parseFloat(s);return isNaN(n)?d:Math.max(0,Math.min(100,n))};
const kv=(id,max)=>lines(id).slice(0,max).map(l=>{const i=l.lastIndexOf(':');return i<0?[l,80]:[l.slice(0,i).trim(),num(l.slice(i+1),80)]});
const pipe=(id,max)=>lines(id).slice(0,max).map(l=>l.split('|').map(s=>s.trim()));

function skillsSVG(A){
  let b=bar('skills.sh - project coverage')+tx(30,70,'$ ./skills --coverage',A,14,1);
  kv('t_skills',8).forEach(([n,v],i)=>{const x=40+(i>>2)*430,y=104+(i&3)*42,W=Math.round(230*v/100);
    b+=tx(x,y+10,n.slice(0,16))+rc(x+140,y,230,10,'#21262d','rx="5"')+rc(x+140,y,0,10,A,'rx="5"',an('width',`0;${W};${W}`,7,'0;.25;1',(i*.15).toFixed(2)))+tx(x+380,y+10,v+'%','#8b949e',13)});
  return svgw(900,280,b);
}
function ring(cx,cy,r,sw,v,col,lab,big){
  const C=+(2*Math.PI*r).toFixed(1),off=+(C*(1-v/100)).toFixed(1);
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#21262d" stroke-width="${sw}"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C}" transform="rotate(-90 ${cx} ${cy})">${an('stroke-dashoffset',`${C};${off};${off}`,7,'0;.3;1')}</circle>`
   +tx(cx,cy+(big?9:7),Math.round(v)+'%','#c9d1d9',big?26:20,1,'middle')+tx(cx,cy+r+34,lab.slice(0,14),big?col:'#8b949e',14,big,'middle');
}
function perfSVG(A){
  const L=kv('t_perf',4);while(L.length<4)L.push(['Project',0]);
  const avg=Math.round(L.reduce((s,x)=>s+x[1],0)/4),cols=[A,'#56d4dd','#d2a8ff','#ffa657'];
  let b=bar('projects.sh - breakdown')+tx(30,70,'$ ./projects --breakdown',A,14,1);
  [L[0],L[1],['LINKED',100],L[2],['App repos',67]].forEach(([n,v],i)=>{const cx=100+175*i;
    b+=i==2?ring(cx,170,62,12,v,'#e3b341',n,true):ring(cx,170,46,10,v,cols[i<2?i:i-1],n,false)});
  return svgw(900,300,b);
}
function statsSVG(A){
  let b='';
  pipe('t_stats',4).forEach(([n,t],i)=>{const x=30+i*215;
    b+=rc(x,20,195,130,'#161b22','rx="10" stroke="#30363d"')+rc(x,20,0,3,A,'rx="1"',an('width','0;195;195;0',5,'0;.3;.8;1',(i*.25).toFixed(2)))
     +`<text x="${x+97}" y="82" fill="${A}" font-size="44" font-weight="bold" text-anchor="middle">${esc(n||'')}${an('fill-opacity','.65;1;.65',3,0,(i*.4).toFixed(2))}</text>`+tx(x+97,118,(t||'').slice(0,24),'#8b949e',13,0,'middle')});
  return svgw(900,170,b);
}
/* ---- pixel sprite engine ---- */
const SKIN='#f2b88c',EYE='#1b1b2f',R=(x,y,w,h)=>['r',x,y,w,h],E=(x,y,a,b)=>['e',x,y,a,b],Pg=p=>['p',p];
function shade(h,f){h=h.slice(1);if(h.length==3)h=[...h].map(c=>c+c).join('');const t=f>0?255:0,a=Math.abs(f);return '#'+[0,2,4].map(i=>Math.round(parseInt(h.substr(i,2),16)*(1-a)+t*a).toString(16).padStart(2,'0')).join('')}
function cl(s){const k=s[0],o=[];
  if(k=='r'){const[,x,y,w,h]=s;for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)o.push([i,j]);return o}
  if(k=='e'){const[,cx,cy,rx,ry]=s;for(let j=Math.floor(cy-ry)-1;j<=Math.floor(cy+ry)+1;j++)for(let i=Math.floor(cx-rx)-1;i<=Math.floor(cx+rx)+1;i++)if(((i+.5-cx)/rx)**2+((j+.5-cy)/ry)**2<=1)o.push([i,j]);return o}
  const p=s[1],xs=p.map(q=>q[0]),ys=p.map(q=>q[1]);
  for(let j=Math.min(...ys);j<=Math.max(...ys);j++)for(let i=Math.min(...xs);i<=Math.max(...xs);i++){const px=i+.5,py=j+.5;let n=false;
    for(let a=0;a<p.length;a++){const[x1,y1]=p[a],[x2,y2]=p[(a+1)%p.length];if((y1>py)!=(y2>py)&&px<(x2-x1)*(py-y1)/(y2-y1)+x1)n=!n}if(n)o.push([i,j])}
  return o}
function spr(P,D,x0,y0){const st=5,c={},f={};
  P.forEach(([col,sh],idx)=>sh.forEach(s=>cl(s).forEach(([x,y])=>c[x+','+y]=[idx,col])));
  for(const k in c){const[x,y]=k.split(',').map(Number),[idx,col]=c[k],up=c[x+','+(y-1)],dn=c[x+','+(y+1)],rt=c[(x+1)+','+y];
    f[k]=(!up||up[0]!=idx)?shade(col,.25):(!dn||dn[0]!=idx||!rt||rt[0]!=idx)?shade(col,-.25):col}
  D.forEach(([x,y,col])=>f[x+','+y]=col);
  Object.keys(f).forEach(k=>{const[x,y]=k.split(',').map(Number);[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{const n=(x+a)+','+(y+b);if(!(n in f))f[n]='#12121c'})});
  const by={};for(const k in f){const[x,y]=k.split(',').map(Number);(by[f[k]]=by[f[k]]||[]).push([y,x])}
  let out='';
  for(const col in by){const l=by[col].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let d='',i=0;
    while(i<l.length){const[y,x]=l[i];let n=1;while(i+n<l.length&&l[i+n][0]==y&&l[i+n][1]==x+n)n++;d+=`M${x0+x*st} ${y0+y*st}h${n*st}v${st}h-${n*st}z`;i+=n}
    out+=`<path fill="${col}" d="${d}"/>`}
  return out}
const CH=[
 t=>{const b=t;return[[['#3a4a7a',[R(9,27,4,6),R(13,27,4,6)]],['#e6edf3',[R(8,33,5,3),R(13,33,5,3)]],['#2ec4b6',[R(8,17+b,10,10)]],['#2ec4b6',[R(5,18+b,3,6),R(18,18+b,3,6)]],['#8b949e',[R(7,20+b,12,6)]],[SKIN,[R(5,24+b,3,2),R(18,24+b,3,2)]],[SKIN,[E(13,11+b,5,5.5)]],
  ['#2a3b8f',[Pg([[7,10+b],[7,5+b],[9,3+b],[13,2+b],[17,3+b],[19,5+b],[19,10+b],[17,8+b],[13,6+b],[9,8+b]]),Pg([[10,3+b],[11,0+b],[13,3+b]]),Pg([[14,3+b],[16,0+b],[17,3+b]])]],['#ffd166',[R(6,9+b,2,4),R(18,9+b,2,4)]]],
  [[10,11+b,EYE],[15,11+b,EYE],[13,14+b,'#c0504d'],[13,22+b,'#3fb950']]]},
 t=>{const b=t;const P=[['#59636e',[R(9,26,8,5)]],[SKIN,[R(9,31,3,2),R(14,31,3,2)]],['#e63946',[R(8,33,5,3),R(13,33,5,3)]],['#2b2f3a',[R(8,17+b,10,9)]],[SKIN,[R(5,17+b,3,9),R(5,26+b,3,3)]],['#fff',[R(5,23+b,3,2)]]];
  if(t==0)P.push([SKIN,[R(18,17,3,9),R(18,26,3,3)]],['#fff',[R(18,23,3,2)]],['#8b949e',[R(17,30,6,1)]],['#ff7b72',[R(16,29,2,3),R(22,29,2,3)]]);
  else P.push([SKIN,[R(18,18,3,3),R(18,12,3,7),R(18,9,3,3)]],['#fff',[R(18,14,3,2)]],['#8b949e',[R(17,8,6,1)]],['#ff7b72',[R(16,7,2,3),R(22,7,2,3)]]);
  P.push([SKIN,[E(13,11+b,5,5.5)]],['#e63946',[Pg([[7,9+b],[6,4+b],[9,6+b],[9,1+b],[12,5+b],[14,0+b],[16,5+b],[19,2+b],[19,8+b],[20,9+b]]),R(8,6+b,10,3)]],['#ffffff',[R(7,8+b,12,2)]]);
  return[P,[[9,11+b,'#fff'],[10,11+b,EYE],[15,11+b,EYE],[16,11+b,'#fff'],[9,10+b,EYE],[10,10+b,EYE],[15,10+b,EYE],[16,10+b,EYE],[12,14+b,'#fff'],[13,14+b,'#fff'],[14,14+b,'#fff']]]},
 t=>{const b=t;return[[['#c5cfe0',[Pg([[6,8+b],[7,3+b],[13,1+b],[19,3+b],[20,8+b],[21,25+b],[5,25+b]])]],['#2d3b7a',[E(13,29+b,9,3.5),E(6,28+b,2.5,2),E(20,28+b,2.5,2)]],['#3a4fa8',[R(8,17+b,10,10),R(5,18+b,3,9),R(18,18+b,3,9)]],['#e6edf3',[R(8,23+b,10,2)]],[SKIN,[R(6,27+b,3,2),R(17,27+b,3,2)]],[SKIN,[E(13,11+b,5,5.5)]],
  ['#dfe6f0',[Pg([[7,10+b],[7,5+b],[13,2+b],[19,5+b],[19,10+b],[17,7+b],[13,6+b],[9,7+b]])]]],
  [9,10,15,16].map(x=>[x,11+b,EYE]).concat([[13,6+b,'#7aa2ff'],[13,14+b,'#c0504d']])]},
 t=>{const b=t,liq=t?'#d2a8ff':'#56d4dd';return[[['#2b2f3a',[R(9,28,4,5),R(13,28,4,5)]],['#111',[R(8,33,5,3),R(13,33,5,3)]],['#f0f3f8',[R(7,17+b,12,12)]],['#56d4dd',[R(12,17+b,2,10)]],['#f0f3f8',[R(4,18+b,3,9)]],[SKIN,[R(4,27+b,3,2)]],['#f0f3f8',[R(19,17+b,3,4),R(19,12+b,3,6)]],[SKIN,[R(19,9+b,3,3)]],
  ['#9fe8f0',[R(21,2+b,2,3),Pg([[21,5+b],[23,5+b],[25,9+b],[19,9+b]])]],[liq,[R(20,7+b,5,2)]],[SKIN,[E(13,11+b,5,5.5)]],
  ['#2ecc71',[Pg([[7,10+b],[6,5+b],[9,4+b],[10,1+b],[13,4+b],[16,1+b],[17,4+b],[20,5+b],[19,10+b],[17,7+b],[13,6+b],[9,7+b]])]],['#333',[R(7,6+b,12,2)]],['#56d4dd',[R(8,5+b,3,3),R(15,5+b,3,3)]]],
  [[9,11+b,'#fff'],[10,11+b,EYE],[15,11+b,'#fff'],[16,11+b,EYE],[13,14+b,'#c0504d']]]}];
const star=(x,y,s,c,b)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -6Q0 0 6 0Q0 0 0 6Q0 0 -6 0Q0 0 0 -6Z" fill="${c}">${an('opacity','0;1;0',2,0,b||0)}</path></g>`;
const shadow='<ellipse cx="97" cy="196" rx="32" ry="5" fill="#000" opacity=".4"/>';
function fx(i){
  if(i==0){let f=`<ellipse cx="97" cy="110" rx="58" ry="80" fill="#2ec4b6" opacity=".12">${an('opacity','.08;.2;.08',2)}</ellipse>`+shadow;
    [[30,'1'],[52,'0'],[150,'1'],[170,'0'],[40,'1'],[160,'0']].forEach(([x,c],k)=>f+=`<text x="${x}" y="180" fill="#3fb950" font-size="13" opacity="0">${c}${an('y','180;40',3,0,k*.5)}${an('opacity','0;.9;0',3,0,k*.5)}</text>`);return f}
  if(i==1){const fa='M26 192Q8 120 58 84Q52 130 97 20Q142 130 136 84Q186 120 168 192Z',fb='M26 192Q4 126 60 76Q56 126 97 8Q138 126 134 76Q190 126 168 192Z';
    let f=`<path d="${fa}" fill="#ff7b3a" opacity=".6">${an('d',`${fa};${fb};${fa}`,.7)}</path><path d="M52 192Q44 140 97 56Q150 140 142 192Z" fill="#ffd166" opacity=".4">${an('opacity','.25;.6;.25',.7)}</path>`+shadow;
    [[14,90],[20,120],[10,150],[181,100],[175,130],[185,160]].forEach(([x,y],k)=>f+=`<line x1="${x}" y1="${y}" x2="${x+(x<90?14:-14)}" y2="${y}" stroke="#ffd166" stroke-width="2" stroke-linecap="round">${an('opacity','0;.9;0',.9,0,k*.15)}</line>`);
    [62,134].forEach((x,k)=>f+=`<circle cx="${x}" cy="52" r="2.6" fill="#56d4dd">${an('cy','52;88',1.2,0,k*.5)}${an('opacity','1;0',1.2,0,k*.5)}</circle>`);return f}
  if(i==2){let f='';[44,60,76].forEach((r,k)=>f+=`<circle cx="97" cy="110" r="${r}" fill="none" stroke="#7aa2ff" stroke-width="2" stroke-opacity=".5">${an('r',`${r};${r+8};${r}`,2.4,0,k*.4)}${an('stroke-opacity','.6;.1;.6',2.4,0,k*.4)}</circle>`);
    return f+'<g><circle cx="97" cy="42" r="3.5" fill="#7aa2ff"/><circle cx="165" cy="110" r="2.6" fill="#d2a8ff"/><circle cx="97" cy="178" r="3" fill="#56d4dd"/><animateTransform attributeName="transform" type="rotate" from="0 97 110" to="360 97 110" dur="6s" repeatCount="indefinite"/></g>'+shadow+star(36,60,1.3,'#7aa2ff',.3)+star(160,72,1.1,'#d2a8ff',1.1)+star(152,165,1,'#56d4dd',.7)}
  let f=`<ellipse cx="97" cy="110" rx="58" ry="80" fill="#a855f7" opacity=".12">${an('opacity','.08;.2;.08',2)}</ellipse>`+shadow;
  [150,156,152].forEach((x,k)=>f+=`<circle cx="${x}" cy="48" r="2.4" fill="#fff">${an('cy','48;14',2,0,k*.6)}${an('opacity','1;0',2,0,k*.6)}</circle>`);
  return f+star(30,62,1.2,'#d2a8ff')+star(48,36,.9,'#fff',.9)+star(172,90,1.1,'#56d4dd',.5)}
function frameAnim(fr){const N=fr.length;return fr.map((s,k)=>{if(N<2)return s;let v,kt;
  if(k==0){v='1;0;0';kt=`0;${1/N};1`}else if(k==N-1){v='0;1';kt=`0;${k/N}`}else{v='0;1;0;0';kt=`0;${k/N};${(k+1)/N};1`}
  return `<g opacity="${k?0:1}">${s}<animate attributeName="opacity" calcMode="discrete" values="${v}" keyTimes="${kt}" dur="${N*.5}s" repeatCount="indefinite"/></g>`}).join('')}
function customSpr(txt,pal){
  const fr=txt.replace(/\r/g,'').split(/\n\s*\n/).map(b=>b.split('\n').map(l=>l.trimEnd()).filter(l=>l.length)).filter(f=>f.length).slice(0,4);
  const f=fr.length?fr:[['.']],rows=Math.min(36,Math.max(...f.map(x=>x.length))),cols=Math.min(34,Math.max(...f.flat().map(l=>l.length)));
  return {rows,cols,fr:f.map(x=>{const by={},D=[];
    x.slice(0,36).forEach((row,y)=>[...row.slice(0,34)].forEach((ch,xx)=>{const k=ch.toUpperCase();if(!pal[k])return;if(k=='E'||k=='W')D.push([xx,y,pal[k]]);else(by[k]=by[k]||[]).push(R(xx,y,1,1))}));
    return [Object.keys(by).map(k=>[pal[k],by[k]]),D]})}}
function slotFig(i,A){
  const sel=$('c_sel'+i).value;
  if(sel=='c'){
    const g=k=>$('c_'+i+'_'+k).value,pal={H:g('H'),S:g('S'),C:g('C'),P:g('P'),B:g('B'),E:EYE,W:'#fff',A:A,'#':A};
    const c=customSpr($('c_grid'+i).value,pal),x0=97-Math.floor(c.cols*5/2),y0=192-c.rows*5;
    return `<ellipse cx="97" cy="110" rx="58" ry="80" fill="${A}" opacity=".1">${an('opacity','.06;.16;.06',2)}</ellipse>`+shadow+frameAnim(c.fr.map(([P,D])=>spr(P,D,x0,y0)))+star(34,60,1.2,A,.3)+star(162,80,1,'#fff',1)}
  const k=+sel;
  return fx(k)+frameAnim([0,1].map(t=>{const[P,D]=CH[k](t);return spr(P,D,33,12)}))}
function traitsSVG(A){
  const T=pipe('t_traits',4);let b='';
  for(let i=0;i<4;i++){const[t,s]=T[i]||['',''];
    b+=`<g transform="translate(${30+i*215} 15)">`+rc(0,0,195,250,'#161b22','rx="10" stroke="#30363d"')+slotFig(i,A)+tx(97,218,t||'',A,15,1,'middle')+tx(97,238,s||'','#8b949e',12,0,'middle')+'</g>'}
  return svgw(900,280,b);
}
const AV=['............','....HHHH....','...HHHHHH...','..HHHHHHHH..','..HSSSSSSH..','..SSESSESS..','..SSSSSSSS..','..SSSSSSSS..','...SSMMSS...','....SSSS....','.TTTTTTTTTT.','TTTTTTTTTTTT','TTTTTTTTTTTT','TTTTTTTTTTTT'];
function idSVG(A,rows){return "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"900\" height=\"430\" viewBox=\"0 0 900 430\" font-family=\"'SF Mono','Fira Code',Consolas,Menlo,monospace\"><defs><linearGradient id=\"bg\" x2=\"1\" y2=\"1\"><stop stop-color=\"#15271f\"/><stop offset=\"1\" stop-color=\"#10151c\"/></linearGradient><pattern id=\"grid\" width=\"28\" height=\"28\" patternUnits=\"userSpaceOnUse\"><path d=\"M28 0H0V28\" fill=\"none\" stroke=\"#3fb950\" stroke-opacity=\".08\"/></pattern><clipPath id=\"frame\"><rect x=\"1\" y=\"1\" width=\"898\" height=\"428\" rx=\"18\"/></clipPath><linearGradient id=\"shine\"><stop stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\".5\" stop-color=\"#fff\" stop-opacity=\".08\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient></defs><rect x=\"1\" y=\"1\" width=\"898\" height=\"428\" rx=\"18\" fill=\"url(#bg)\" stroke=\"#3fb950\"/><rect x=\"1\" y=\"1\" width=\"898\" height=\"428\" rx=\"18\" fill=\"url(#grid)\"/><text x=\"36\" y=\"43\" fill=\"#3fb950\" font-size=\"19\" letter-spacing=\"2\" font-weight=\"bold\">SG / DEVELOPER ID</text><text x=\"864\" y=\"43\" text-anchor=\"end\" fill=\"#8b949e\" font-size=\"14\">ID: DEV-0001</text><path d=\"M36 64H864M36 362H864\" stroke=\"#3fb950\" opacity=\".35\"/><rect x=\"36\" y=\"85\" width=\"224\" height=\"254\" rx=\"12\" fill=\"#0d1117\" stroke=\"#2c533b\"/><g transform=\"translate(52 101) scale(1.6) translate(-190 -82)\"><rect x=\"190\" y=\"82\" width=\"120\" height=\"140\" fill=\"#21262d\" rx=\"6\" />\n    <rect x=\"230\" y=\"92\" width=\"10\" height=\"10\" fill=\"#2d2a26\" />\n    <rect x=\"240\" y=\"92\" width=\"10\" height=\"10\" fill=\"#2d2a26\" />\n    <rect x=\"250\" y=\"92\" width=\"10\" height=\"10\" fill=\"#2d2a26\" />\n    <rect x=\"260\" y=\"92\" width=\"10\" height=\"10\" fill=\"#2d2a26\" />\n    <rect x=\"220\" y=\"102\" width=\"10\" height=\"10\" fill=\"#2d2a26\" />\n    <rect x=\"230\" y=\"102\" width=\"10\" height=\"10\" fill=\"#2d2a26\" />\n    <rect x=\"240\" y=\"102\" width=\"10\" height=\"10\" fill=\"#2d2a26\" />\n    <rect x=\"250\" y=\"102\" width=\"10\" height=\"10\" fill=\"#2d2a26\" />\n    <rect x=\"260\" y=\"102\" width=\"10\" height=\"10\" fill=\"#2d2a26\" />\n    <rect x=\"270\" y=\"102\" width=\"10\" height=\"10\" fill=\"#2d2a26\" />\n    <rect x=\"210\" y=\"112\" width=\"10\" height=\"10\" fill=\"#2d2a26\" />\n    <rect x=\"220\" y=\"112\" width=\"10\" height=\"10\" fill=\"#2d2a26\" />\n    <rect x=\"230\" y=\"112\" width=\"10\" height=\"10\" fill=\"#2d2a26\" />\n    <rect x=\"240\" y=\"112\" width=\"10\" height=\"10\" fill=\"#2d2a26\" />\n    <rect x=\"250\" y=\"112\" width=\"10\" height=\"10\" fill=\"#2d2a26\" />\n    <rect x=\"260\" y=\"112\" width=\"10\" height=\"10\" fill=\"#2d2a26\" />\n    <rect x=\"270\" y=\"112\" width=\"10\" height=\"10\" fill=\"#2d2a26\" />\n    <rect x=\"280\" y=\"112\" width=\"10\" height=\"10\" fill=\"#2d2a26\" />\n    <rect x=\"210\" y=\"122\" width=\"10\" height=\"10\" fill=\"#2d2a26\" />\n    <rect x=\"220\" y=\"122\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"230\" y=\"122\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"240\" y=\"122\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"250\" y=\"122\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"260\" y=\"122\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"270\" y=\"122\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"280\" y=\"122\" width=\"10\" height=\"10\" fill=\"#2d2a26\" />\n    <rect x=\"210\" y=\"132\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"220\" y=\"132\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"230\" y=\"132\" width=\"10\" height=\"10\" fill=\"#111\" />\n    <rect x=\"240\" y=\"132\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"250\" y=\"132\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"260\" y=\"132\" width=\"10\" height=\"10\" fill=\"#111\" />\n    <rect x=\"270\" y=\"132\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"280\" y=\"132\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"210\" y=\"142\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"220\" y=\"142\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"230\" y=\"142\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"240\" y=\"142\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"250\" y=\"142\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"260\" y=\"142\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"270\" y=\"142\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"280\" y=\"142\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"210\" y=\"152\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"220\" y=\"152\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"230\" y=\"152\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"240\" y=\"152\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"250\" y=\"152\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"260\" y=\"152\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"270\" y=\"152\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"280\" y=\"152\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"220\" y=\"162\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"230\" y=\"162\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"240\" y=\"162\" width=\"10\" height=\"10\" fill=\"#b9854f\" />\n    <rect x=\"250\" y=\"162\" width=\"10\" height=\"10\" fill=\"#b9854f\" />\n    <rect x=\"260\" y=\"162\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"270\" y=\"162\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"230\" y=\"172\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"240\" y=\"172\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"250\" y=\"172\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"260\" y=\"172\" width=\"10\" height=\"10\" fill=\"#f2b88c\" />\n    <rect x=\"200\" y=\"182\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"210\" y=\"182\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"220\" y=\"182\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"230\" y=\"182\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"240\" y=\"182\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"250\" y=\"182\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"260\" y=\"182\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"270\" y=\"182\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"280\" y=\"182\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"290\" y=\"182\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"190\" y=\"192\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"200\" y=\"192\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"210\" y=\"192\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"220\" y=\"192\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"230\" y=\"192\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"240\" y=\"192\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"250\" y=\"192\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"260\" y=\"192\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"270\" y=\"192\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"280\" y=\"192\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"290\" y=\"192\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"300\" y=\"192\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"190\" y=\"202\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"200\" y=\"202\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"210\" y=\"202\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"220\" y=\"202\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"230\" y=\"202\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"240\" y=\"202\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"250\" y=\"202\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"260\" y=\"202\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"270\" y=\"202\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"280\" y=\"202\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"290\" y=\"202\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"300\" y=\"202\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"190\" y=\"212\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"200\" y=\"212\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"210\" y=\"212\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"220\" y=\"212\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"230\" y=\"212\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"240\" y=\"212\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"250\" y=\"212\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"260\" y=\"212\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"270\" y=\"212\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"280\" y=\"212\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"290\" y=\"212\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    <rect x=\"300\" y=\"212\" width=\"10\" height=\"10\" fill=\"#3fb950\" />\n    </g><text x=\"148\" y=\"330\" text-anchor=\"middle\" fill=\"#8b949e\" font-size=\"11\">SG / DEV</text><text x=\"298\" y=\"100\" fill=\"#8b949e\" font-size=\"12\" letter-spacing=\"2\">NAME</text><text x=\"298\" y=\"139\" fill=\"#e6edf3\" font-size=\"37\" font-weight=\"bold\">SHIVAM GUPTA</text><text x=\"298\" y=\"169\" fill=\"#3fb950\" font-size=\"18\">DEVELOPER</text><text x=\"298\" y=\"208\" fill=\"#8b949e\" font-size=\"12\">STACK</text><text x=\"298\" y=\"232\" fill=\"#c9d1d9\" font-size=\"19\">Java / React / JavaScript</text><text x=\"298\" y=\"265\" fill=\"#8b949e\" font-size=\"12\">FOCUS</text><text x=\"298\" y=\"289\" fill=\"#c9d1d9\" font-size=\"19\">Software development</text><g transform=\"translate(-202 91)\"><defs>\n      <filter id=\"barcodeGlow\" x=\"-20%\" y=\"-50%\" width=\"140%\" height=\"200%\">\n        <feGaussianBlur stdDeviation=\"1.5\" result=\"glow\" />\n        <feMerge>\n          <feMergeNode in=\"glow\" />\n          <feMergeNode in=\"SourceGraphic\" />\n        </feMerge>\n      </filter>\n    </defs>\n    <g filter=\"url(#barcodeGlow)\">\n      <rect x=\"500\" y=\"225\" width=\"2\" height=\"36\" fill=\"#ff456b\" />\n      <rect x=\"505\" y=\"225\" width=\"5\" height=\"36\" fill=\"#ff9f43\" />\n      <rect x=\"510\" y=\"225\" width=\"4\" height=\"36\" fill=\"#ffe66d\" />\n      <rect x=\"515\" y=\"225\" width=\"3\" height=\"36\" fill=\"#4cff91\" />\n      <rect x=\"520\" y=\"225\" width=\"2\" height=\"36\" fill=\"#32e6ff\" />\n      <rect x=\"525\" y=\"225\" width=\"5\" height=\"36\" fill=\"#5795ff\" />\n      <rect x=\"530\" y=\"225\" width=\"4\" height=\"36\" fill=\"#b77aff\" />\n      <rect x=\"535\" y=\"225\" width=\"3\" height=\"36\" fill=\"#ff70dc\" />\n      <rect x=\"540\" y=\"225\" width=\"2\" height=\"36\" fill=\"#ff456b\" />\n      <rect x=\"545\" y=\"225\" width=\"5\" height=\"36\" fill=\"#ff9f43\" />\n      <rect x=\"550\" y=\"225\" width=\"4\" height=\"36\" fill=\"#ffe66d\" />\n      <rect x=\"555\" y=\"225\" width=\"3\" height=\"36\" fill=\"#4cff91\" />\n      <rect x=\"560\" y=\"225\" width=\"2\" height=\"36\" fill=\"#32e6ff\" />\n      <rect x=\"565\" y=\"225\" width=\"5\" height=\"36\" fill=\"#5795ff\" />\n      <rect x=\"570\" y=\"225\" width=\"4\" height=\"36\" fill=\"#b77aff\" />\n      <rect x=\"575\" y=\"225\" width=\"3\" height=\"36\" fill=\"#ff70dc\" />\n      <rect x=\"580\" y=\"225\" width=\"2\" height=\"36\" fill=\"#ff456b\" />\n      <rect x=\"585\" y=\"225\" width=\"5\" height=\"36\" fill=\"#ff9f43\" />\n      <rect x=\"590\" y=\"225\" width=\"4\" height=\"36\" fill=\"#ffe66d\" />\n      <rect x=\"595\" y=\"225\" width=\"3\" height=\"36\" fill=\"#4cff91\" />\n      <rect x=\"600\" y=\"225\" width=\"2\" height=\"36\" fill=\"#32e6ff\" />\n      <rect x=\"605\" y=\"225\" width=\"5\" height=\"36\" fill=\"#5795ff\" />\n      <rect x=\"610\" y=\"225\" width=\"4\" height=\"36\" fill=\"#b77aff\" />\n      <rect x=\"615\" y=\"225\" width=\"3\" height=\"36\" fill=\"#ff70dc\" />\n      <rect x=\"620\" y=\"225\" width=\"2\" height=\"36\" fill=\"#ff456b\" />\n      <rect x=\"625\" y=\"225\" width=\"5\" height=\"36\" fill=\"#ff9f43\" />\n      <rect x=\"630\" y=\"225\" width=\"4\" height=\"36\" fill=\"#ffe66d\" />\n      <rect x=\"635\" y=\"225\" width=\"3\" height=\"36\" fill=\"#4cff91\" />\n      <rect x=\"640\" y=\"225\" width=\"2\" height=\"36\" fill=\"#32e6ff\" />\n      <rect x=\"645\" y=\"225\" width=\"5\" height=\"36\" fill=\"#5795ff\" />\n      <rect x=\"650\" y=\"225\" width=\"4\" height=\"36\" fill=\"#b77aff\" />\n      <rect x=\"655\" y=\"225\" width=\"3\" height=\"36\" fill=\"#ff70dc\" />\n      <rect x=\"660\" y=\"225\" width=\"2\" height=\"36\" fill=\"#ff456b\" />\n      <rect x=\"665\" y=\"225\" width=\"5\" height=\"36\" fill=\"#ff9f43\" />\n      <rect x=\"670\" y=\"225\" width=\"4\" height=\"36\" fill=\"#ffe66d\" />\n      <rect x=\"675\" y=\"225\" width=\"3\" height=\"36\" fill=\"#4cff91\" />\n      <rect x=\"680\" y=\"225\" width=\"2\" height=\"36\" fill=\"#32e6ff\" />\n      <rect x=\"685\" y=\"225\" width=\"5\" height=\"36\" fill=\"#5795ff\" />\n      <rect x=\"690\" y=\"225\" width=\"4\" height=\"36\" fill=\"#b77aff\" />\n      <rect x=\"695\" y=\"225\" width=\"3\" height=\"36\" fill=\"#ff70dc\" />\n    </g>\n    </g><circle cx=\"43\" cy=\"392\" r=\"5\" fill=\"#3fb950\"><animate attributeName=\"opacity\" values=\"1;.35;1\" dur=\"2s\" repeatCount=\"indefinite\"/></circle><text x=\"60\" y=\"398\" fill=\"#3fb950\" font-size=\"15\">STATUS: CREATING</text><text x=\"864\" y=\"398\" text-anchor=\"end\" fill=\"#8b949e\" font-size=\"15\">@ShivamGupta0802</text><g clip-path=\"url(#frame)\"><rect x=\"-250\" y=\"0\" width=\"120\" height=\"430\" fill=\"url(#shine)\" transform=\"skewX(-15)\"><animateTransform attributeName=\"transform\" type=\"translate\" values=\"0 0;1250 0;1250 0\" keyTimes=\"0;.5;1\" dur=\"5s\" repeatCount=\"indefinite\" additive=\"sum\"/></rect></g></svg>";}
function buildSVG(A){
  let b=tx(40,68,"Let's build ",'#c9d1d9',34,1)+tx(40+12*20.4,68,'together',A,34,1)+rc(40+20*20.4+8,40,14,32,A,'',an('opacity','1;1;0;0',1.1,'0;.5;.5;1'))+tx(40,98,$('t_bsub').value,'#8b949e',14);
  pipe('t_build',6).forEach((p,i)=>{const x=30+(i%3)*285,y=125+Math.floor(i/3)*85,last=i==5;
    b+=rc(x,y,270,70,'#161b22',`rx="10" stroke="${last?A:'#30363d'}"`,last?an('stroke-opacity','1;.25;1',2):'')+tx(x+36,y+42,p[0]||'',A,18,1,'middle')+tx(x+70,y+30,p[1]||'','#c9d1d9',15,1)+tx(x+70,y+50,p[2]||'','#8b949e',12)});
  return svgw(900,320,b);
}
const CARDS=[['skills','skills.svg','$ cat ~/skills',skillsSVG],['perf','performance.svg','$ ./performance --overall',perfSVG],['stats','stats.svg','$ ./stats',statsSVG],['traits','traits.svg','$ ./traits',traitsSVG],['id','idcard.svg','$ cat ~/id',null],['build','build.svg','',buildSVG]];
function infoRows(){return [...document.querySelectorAll('.frow')].map(r=>[r.children[0].value.trim(),r.children[1].value.trim()||r.dataset.ph||'']).filter(r=>r[0]||r[1])}
function files(){
  const F=[['terminal.svg',build()],];
  CARDS.forEach(([id,name,,fn])=>{if($('on_'+id).checked)F.push([name,id=='id'?idSVG(accent,infoRows()):fn(accent)])});
  return F.map(([n,s])=>[n,ascii(s)]);
}
function readme(handle){
  const L=[[$('l1').value,'LINKEDIN','linkedin','https://'],[$('l2').value,'WEBSITE','googlechrome','https://'],[$('l3').value,'EMAIL','gmail','mailto:'],[$('l4').value,'X','x','https://']].filter(l=>l[0].trim());
  const b=L.map(l=>{let u=l[0].trim();if(l[3]=='mailto:'&&!u.startsWith('mailto:'))u='mailto:'+u;return `<a href="${u}"><img src="https://img.shields.io/badge/${l[1]}-0d1117?style=for-the-badge&logo=${l[2]}&logoColor=${accent.slice(1)}" alt="${l[1]}"/></a>`}).join('\n');
  let s=`<div align="center">\n\n<img src="terminal.svg" alt="${handle}@github terminal" width="100%"/>\n\n<br/>\n\n${b}\n\n</div>\n`;
  CARDS.forEach(([id,name,title])=>{if(!$('on_'+id).checked)return;
    s+=id=='build'?`\n<br/>\n\n<img src="${name}" alt="Let's build together" width="100%"/>\n`:`\n### \`${title}\`\n\n<img src="${name}" alt="${title}" width="100%"/>\n`});
  return s;
}

fs.mkdirSync('termfolio',{recursive:true}); for(const [name,svg] of files()) fs.writeFileSync('termfolio/'+name,svg);