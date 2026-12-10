/* ---------- Mathe (RTS-Tabelle, Wdh + (10−RPE) → % vom 1RM) ---------- */
const PCT=[0,100,95.5,92.2,89.2,86.3,83.7,81.1,78.6,76.2,73.9,70.7,68,65.3,62.6];
const pct=n=>{n=Math.max(1,n);if(n>=14)return Math.max(.4,(62.6-(n-14)*2.6)/100);const lo=Math.floor(n),hi=Math.ceil(n);return(PCT[lo]+(PCT[hi]-PCT[lo])*(n-lo))/100};
const r25=x=>Math.round(x/2.5)*2.5;
const r05=x=>Math.round(x*2)/2;
const strk=(it,q)=>!!q&&it&&it.t!=="att"&&String(q.w??"").trim().replace(",",".").replace(/^0+(\.0+)?$/,"Z")==="Z"&&(it.t!=="acc"||!q.rp);
const num=v=>{if(v===undefined||v===null||v==="")return NaN;return parseFloat(String(v).replace(",","."))};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=x=>isFinite(x)?(Math.round(x*10)/10).toLocaleString("de-DE"):"–";

const LIFT={sq:{n:"Kniebeuge",c:"var(--sq)"},bp:{n:"Bankdrücken",c:"var(--bp)"},dl:{n:"Kreuzheben (Competition)",c:"var(--dl)"}};
const BLOCK={
 1:{n:"Block 1 · Technik & Basis",d:"Pause-Squats, Leg Drive, neue Sleeves.",top:[4,3,2,1.5],bo:[3.5,3,2.5,2],va:[4,3,2,2],boReps:5,sqBo:3,bpBo:3},
 2:{n:"Block 2 · Muskelaufbau",d:"Mehr Wdh, mehr Beuge-Volumen.",top:[4,3,2,1],bo:[3.5,3,2.5,2],va:[4,3,2,2],boReps:6,sqBo:4,bpBo:3},
 3:{n:"Block 3 · Kraft-Übergang",d:"Weniger Wdh, schwerer.",top:[4,3,2,1],bo:[3,3,2,2],va:[4,3,2,1.5],boReps:3,sqBo:3,bpBo:3}
};
const wkInfo=w=>{if(isIn()){const b=w<=5?1:w<=10?2:3;return{b,i:(w-1)%5,deload:w===5||w===10,taper:w===15}}const b=w<=5?1:w<=10?2:3;const i=(w-1)%5;return{b,i,deload:i===4}};
const pickR=(arr,b)=>Array.isArray(arr)?arr[b-1]:arr;
const rpe=rir=>10-rir;
const VID={
 larsen:[{u:"https://youtube.com/shorts/zw8-efDsLTM",l:"Video (Pascal, RNG4)"}],
 sqP:[{u:"https://barbell-logic.com/gym-shorts-paused-squat/",l:"Video Pause-Kniebeuge (Barbell Logic)"}],
 floorSlide:[{u:"https://youtu.be/Rc2_3UVaSXc",l:"Bankdrück-Warmup (Pascal Su)"}],
 bpTop:[{u:"https://barbell-logic.com/how-to-use-leg-drive-for-bench-press/",l:"Video Leg Drive (Barbell Logic)"}],
 ld:[{u:"https://barbell-logic.com/how-to-use-leg-drive-for-bench-press/",l:"Video (Barbell Logic)"}],
 dbench:[{u:"https://barbell-logic.com/gym-shorts-the-pin-bench-press/",l:"Video Pin Bench (Barbell Logic)"}],
 dlTop:[{u:"https://barbell-logic.com/?p=15320",l:"Video Sumo (Barbell Logic)"}],
 dlBo:[{u:"https://barbell-logic.com/gym-shorts-the-paused-deadlift/",l:"Video Pause-Kreuzheben (Barbell Logic)"}],
 conv:[{u:"https://barbell-logic.com/gym-shorts-the-paused-deadlift/",l:"Video Setup (Barbell Logic)"}],
 incl:[{u:"https://barbell-logic.com/incline-dumbbell-bench-press-gym-shorts-how-to/",l:"Video (Barbell Logic)"}],
 rkc:[{u:"https://bretcontreras.com/the-rkc-plank/",l:"Video RKC-Plank (Bret Contreras)"},{u:"https://www.elitefts.com/education/exercise-index/jl-plank/",l:"Anleitung JL-Plank (JL Holdsworth, elitefts)"}],
 copen:[{u:"https://elitefts.com/coaching-logs/two-exercises-you-arent-doing-that-you-should-be",l:"Video (elitefts)"}],
 pallof:[{u:"https://youtu.be/ma2OjgP5XDc",l:"Video (YouTube)"},{u:"https://elitefts.com/education/exercise-index/elitefts-anti-rotational-drills-pallof-press",l:"Video (Mark Watts, elitefts)"}],
 sideplank:[{u:"https://library.theprehabguys.com/vimeo-video/sidelying-extrarange-hip-abduction",l:"Video (Prehab Guys)"}],
 abw:[{u:"https://www.elitefts.com/education/3-ab-exercises-for-powerlifting-and-strongman",l:"Video (Matt Mills, elitefts)"}],
 hipExt:[{u:"https://library.theprehabguys.com/vimeo-video/prone-hip-extension-knee-bent",l:"Video (Prehab Guys)"}],

 bandIR:[{u:"https://us.physitrack.com/home-exercise-video/aarom-hand-behind-back-with-resistance-band",l:"Video (Physitrack)"}],
 hipAir:[{u:"https://squatuniversity.com/2018/05/06/the-hip-airplane/",l:"Video (Squat University)"}],
 shrimp:[{u:"https://youtube.com/shorts/ACaAo20ShJ0",l:"Video (Pascal, RNG4)"}],
 kbArm:[{u:"https://youtube.com/shorts/JLsXlZMq4YE",l:"Video (Pascal, RNG4)"}],
 postExp:[{u:"https://youtube.com/shorts/LhCZDt8QeXk",l:"Video (Pascal, RNG4)"}],
 soleus:[{u:"https://youtube.com/shorts/l09jeI9GASM",l:"Video (Pascal, RNG4)"}],
 quadCross:[{u:"https://youtube.com/shorts/dE6xt-YcsaE",l:"Video (Pascal, RNG4)"}],
 gluteSt:[{u:"https://youtube.com/shorts/e63IB2mW6RQ",l:"Video (Pascal, RNG4)"}],
 pendlay:[{u:"https://youtube.com/shorts/Qy61V0VuV1k",l:"Video (Pascal, RNG4)"}],
 legextSlow:[{u:"https://youtube.com/shorts/4tdT4mJnrD0",l:"Video (Pascal, RNG4)"}],
 hip:[{u:"https://youtube.com/shorts/ls87w8oi4Wg",l:"Video (Pascal, RNG4)"}],
 altRow:[{u:"https://youtube.com/shorts/2gd5kkaYyhE",l:"Video (Pascal, RNG4)"}],
 eccCurl:[{u:"https://youtube.com/shorts/3jBn1WIxobk",l:"Video (Pascal, RNG4)"}],
 antiExt:[{u:"https://youtube.com/shorts/4rt6rUA7QRs",l:"Video (Pascal, RNG4)"}],
 antiLat:[{u:"https://youtube.com/shorts/D04zstNYACA",l:"Video (Pascal, RNG4)"}],
 antiRot:[{u:"https://youtube.com/shorts/Nnm-0ZLLxhI",l:"Video (Pascal, RNG4)"}]
};
