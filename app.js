// SwarmFish Free browser demo: simplified seeded swarm, same persona idea as scripts/swarm.py
const ARCH=[["Indie builder",.20,6.5,15,.85],["Agent founder",.14,7.5,60,.55],["Security engineer",.10,8,80,.35],["Directory operator",.08,7,120,.30],["Hackathon peer",.14,4,0,.95],["Enterprise lead",.07,8.5,500,.15],["Hobbyist",.11,3.5,5,.95],["Agency builder",.07,7,50,.50],["OSS maintainer",.05,6,10,.90],["Compliance manager",.04,8,300,.20]];
function rng(seed){return()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648}}
const sig=x=>1/(1+Math.exp(-x));
function run(v){
  const r=rng(20261226),N=500,c={unaware:0,aware:0,interested:0,trial:0,paying:0,passed:0},seg={};
  for(let i=0;i<N;i++){let x=r(),a=ARCH.at(-1);for(const t of ARCH){x-=t[1];if(x<=0){a=t;break}}
    const[name,,pain,budget,freePref]=a;
    const seen=sig(-1.6+v.dist*.42+r()*.8);
    if(r()>seen){c.unaware++;continue}
    const interest=sig(-2.2+v.pain*.28+pain*.22+v.proof*.18+r()*1.2);
    if(r()>interest){c.aware++;continue}
    const trial=sig(-1.4+v.proof*.24+v.pain*.16+r());
    if(r()>trial){c.interested++;continue}
    const afford=budget>=v.price?1:budget/Math.max(v.price,1)*.5;
    const pay=sig(-2.6+v.pain*.24+v.proof*.26+(1-freePref)*1.5-v.free*.22*freePref+Math.log(afford+.05)*1.4-v.price*.012+r()*1.1);
    if(r()<pay){c.paying++;seg[name]=(seg[name]||0)+1}else if(r()<.55)c.trial++;else c.passed++;
  }
  return{c,seg,N};
}
const $=id=>document.getElementById(id);
function sync(){$("o-price").textContent="$"+$("price").value;$("o-pain").textContent=$("pain").value;$("o-proof").textContent=$("proof").value;$("o-dist").textContent=$("dist").value;$("o-free").textContent=$("free").value}
document.querySelectorAll("input").forEach(i=>i.addEventListener("input",sync));sync();
$("controls").addEventListener("submit",e=>{e.preventDefault();
  const v={price:+$("price").value,pain:+$("pain").value,proof:+$("proof").value,dist:+$("dist").value,free:+$("free").value};
  const{c,seg,N}=run(v),pct=n=>(100*n/N).toFixed(1)+"%";
  const top=Object.entries(seg).sort((a,b)=>b[1]-a[1])[0];
  const rows=[["Never saw",c.unaware,"pass"],["Shrugged",c.aware,"pass"],["Interested",c.interested,""],["Tried, free",c.trial,""],["Paying",c.paying,"pay"]];
  $("result").innerHTML=`<div class="big">${pct(c.paying)}</div><p>simulated paying at $${v.price}/mo · ${pct(c.trial+c.paying)} tried or paid.${top?` Best segment: <strong>${top[0]}</strong>.`:""}</p>`+
    rows.map(([l,n,cls])=>`<div class="bar ${cls}"><span>${l}</span><i style="width:${Math.max(2,100*n/N)}%"></i><span>${pct(n)}</span></div>`).join("")+
    `<p class="muted">Simulated, not customers. Proof and distribution usually beat a price cut — try moving those dials.</p>`;
});
