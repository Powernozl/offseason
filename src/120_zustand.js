/* ---------- Zustand ---------- */
const DEF={set:{orm:{1:{sq:240,bp:160,dl:275}},vol:{1:{sq:0,bp:0,dl:0},2:{sq:0,bp:0,dl:0},3:{sq:0,bp:0,dl:0}},bw:94},fb:{},ui:{w:1,d:0}};
let S=JSON.parse(JSON.stringify(DEF));
const W={};for(let w=1;w<=15;w++)W[w]={};
let db=null,uid=null,mode="local",RESTORED=false;
const orm=(b,l)=>{for(let x=b;x>=1;x--){const o=S.set.orm[x];if(o&&isFinite(num(o[l])))return num(o[l])}return num(DEF.set.orm[1][l])};

