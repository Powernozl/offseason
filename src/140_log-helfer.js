/* ---------- Log-Helfer ---------- */
const ex=(w,d,k)=>{const key=d+"-"+k;W[w][key]=W[w][key]||{s:[],note:""};return W[w][key]};
const peek=(w,d,k)=>W[w]&&W[w][d+"-"+k];
const setE1=(st,reps,tRir,k)=>{const kg=num(st.w);if(!isFinite(kg))return NaN;let rr=isFinite(num(st.rpe))?Math.max(0,10-num(st.rpe)):NaN;if(!isFinite(rr)&&k&&isFinite(num(st.mv))){const g=vgroup(String(k).replace(/Alt$/,""));const p=g?vbtPredict(g,num(st.mv),isFinite(num(st.rp))?num(st.rp):reps):NaN;if(isFinite(p))rr=10-p}if(!isFinite(rr))rr=tRir;const rp=isFinite(num(st.rp))?num(st.rp):reps;return kg/pct(rp+rr)};
function exE1(w,d,k,reps,tRir){const e=peek(w,d,k);if(!e)return NaN;let m=NaN;for(const st of e.s||[]){const v=setE1(st,reps,tRir);if(isFinite(v)&&!(v<=m))m=v}return m}
function lastVarE1(w,d,it){for(let x=w-1;x>=1;x--){const p=plan(x).days[d].items.find(i=>i.k===it.k);if(!p)continue;const v=exE1(x,d,it.k,p.reps,p.rir);if(isFinite(v))return v}return NaN}
function lastNote(w,d,k){for(let x=w-1;x>=1;x--){const e=peek(x,d,k);if(e&&e.note)return{w:x,t:e.note}}return null}
function lastAcc(w,d,k){for(let x=w-1;x>=1;x--){const e=peek(x,d,k);if(e&&e.s&&e.s.some(s=>s.w||s.rp))return{w:x,s:e.s}}return null}
function topE1(w,lift){const P=plan(w);let m=NaN;P.days.forEach((dd,d)=>dd.items.forEach(it=>{if(it.lift===lift&&(it.t==="top"||(it.t==="bo"&&!it.f))){const v=exE1(w,d,it.k,it.reps,it.rir);if(isFinite(v)&&!(v<=m))m=v}}));return m}

