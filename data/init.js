// Loaded first. Every data file adds chapters to CH.
window.CH={};
window.LIST={}; // chapter lists for classes 6-9: LIST[9]={science:[[hi,en],...]}
window.Q=(q,o,a,e)=>({q,o,a,e});
// MORE(key,{ex,quiz,notes}) upgrades a chapter defined earlier: adds examples and extra questions.
window.MORE=(k,o)=>{const c=CH[k];if(!c)return;if(o.notes)c.notes=o.notes;if(o.ex)c.ex=(c.ex||[]).concat(o.ex);if(o.quiz)c.quiz=c.quiz.concat(o.quiz)};
