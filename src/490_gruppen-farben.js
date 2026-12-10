/* ---------- Gruppen-Farben ---------- */
const GRP={vpull:"pull",hpull:"pull",rear:"pull",rc:"pull",vpush:"sh",latd:"sh",hpush:"push",tri:"push",bi:"arm",quad:"legs",quadIso:"legs",ham:"legs",hinge:"legs",glute:"legs",add:"legs",abd:"legs",coreExt:"core",coreLat:"core",coreRot:"core"};
const GRPN={pull:"Zug",sh:"Schulter",push:"Drücken",arm:"Arme",legs:"Beine",core:"Core",pre:"Prehab"};
function grpOf(it){const t=tagOf(it);if(t==="pre")return"pre";if(t==="core")return"core";const c=(POOL[it.ex]||POOL[it.ex0]||{}).cat;return GRP[c]||"push"}
