(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.RiverCampaign=factory();})(typeof globalThis!=='undefined'?globalThis:this,()=>{
'use strict';
const rounds=[
 {id:'wetland',animal:'beaver',title:'The wetland and the campus',context:'A proposed site intersects a wetland. Local residents want safeguards and workers want certainty.', choices:[
 {id:'avoid',label:'Fund an alternative layout and protected wetland buffer',cost:3,river:12,trust:-3,evidence:1,flag:'buffer',feedback:'Avoidance protects habitat but additional redesign may concern supporters of an early agreement.'},
 {id:'condition',label:'Negotiate a smaller footprint and a monitored buffer',cost:2,river:6,trust:5,evidence:1,flag:'buffer',feedback:'A compromise may preserve support, but the smaller buffer needs careful scrutiny.'},
 {id:'survey',label:'Commission an independent wetland survey before proposing a layout',cost:1,river:0,trust:2,evidence:3,flag:'survey',feedback:'Better evidence strengthens later requests, but the site remains unresolved for now.'}]},
 {id:'water',animal:'otter',title:'A dry summer approaches',context:'Cooling demand and low river flows may coincide. The next decision depends on work already done.', choices:[
 {id:'limits',label:'Seek enforceable dry-weather operating limits',cost:3,river:10,trust:-3,evidence:2,flag:'limits',feedback:'Limits can reduce ecological pressure; the proposal may take time to negotiate.'},
 {id:'monitor',label:'Build a joint water-monitoring partnership',cost:2,river:4,trust:8,evidence:3,flag:'monitor',feedback:'Cooperation improves information and support, but monitoring does not automatically prevent harm.'},
 {id:'report',label:'Request open water-use reporting and retain funds',cost:1,river:1,trust:3,evidence:2,flag:'report',feedback:'Public records help scrutiny, but a reporting commitment alone is not an operating limit.'}]},
 {id:'roads',animal:'beaver',title:'Roads and wildlife corridors',context:'The proposed access roads cross the catchment. Consider habitat connectivity and the coalition’s capacity.',choices:[
 {id:'corridor',label:'Map corridors and seek a connected route and crossing safeguards',cost:3,river:11,trust:1,evidence:2,flag:'corridor',feedback:'A dedicated crossing can improve connectivity; mapping and review consume resources.'},
 {id:'combine',label:'Coordinate a shared access plan with residents and planners',cost:2,river:5,trust:8,evidence:1,flag:'combined',feedback:'A shared plan builds support; wildlife safeguards still need to be specific.'},
 {id:'review',label:'Publish a focused evidence briefing and reserve resources',cost:1,river:2,trust:2,evidence:3,flag:'brief',feedback:'The briefing can shape a later decision, but it does not secure a physical safeguard yet.'}]},
 {id:'fish',animal:'otter',title:'Fish decline downstream',context:'Residents report fewer fish. No cause has been established. Prior decisions affect the response.',choices:[
 {id:'investigate',label:'Fund comparative upstream/downstream assessment',cost:3,river:5,trust:3,evidence:4,flag:'investigate',feedback:'Comparable evidence helps distinguish potential causes, though it cannot guarantee recovery.'},
 {id:'controls',label:'Ask the authority to review runoff controls and publish findings',cost:2,river:8,trust:2,evidence:2,flag:'controls',feedback:'Focused scrutiny may reduce pressure if the relevant controls are identified.'},
 {id:'citizen',label:'Organise safe observation and share records with authorities',cost:1,river:1,trust:7,evidence:2,flag:'citizen',feedback:'Participation can build a durable network; observations need expert interpretation.'}]},
 {id:'agreement',animal:'both',title:'A shared agreement',context:'The coalition must decide how to maintain commitments after consultation.',choices:[
 {id:'binding',label:'Seek a published safeguard and accountability schedule',cost:3,river:10,trust:0,evidence:2,flag:'binding',feedback:'Accountability supports follow-through but requires capacity and agreed responsibilities.'},
 {id:'coalition',label:'Create a cross-community monitoring and reporting group',cost:2,river:4,trust:10,evidence:2,flag:'coalition',feedback:'A coalition can keep pressure constructive and broaden participation.'},
 {id:'publish',label:'Publish the evidence and priorities with a follow-up contact',cost:1,river:2,trust:4,evidence:2,flag:'publish',feedback:'A transparent record preserves progress, but enforcement and monitoring remain important.'}]}
];
const clamp=n=>Math.max(0,Math.min(100,n));
function createCampaign(){return {index:0,river:60,trust:50,evidence:0,budget:10,flags:[],history:[]};}
function context(state){const notes=[];if(state.flags.includes('buffer'))notes.push('A wetland buffer is already on the table.');if(state.flags.includes('survey'))notes.push('Your wetland survey can strengthen later evidence.');if(state.flags.includes('limits'))notes.push('Dry-weather limits can reduce later pressure.');if(state.flags.includes('monitor'))notes.push('The monitoring partnership provides earlier observations.');if(state.flags.includes('corridor'))notes.push('A connected wildlife corridor is proposed.');if(state.flags.includes('combined'))notes.push('A shared infrastructure plan has increased cooperation.');return notes.join(' ');}
function available(state,choice){return state.index<rounds.length && choice.cost<=state.budget-(rounds.length-state.index-1);}
function choose(state,id){
 if(state.index>=rounds.length)return null;
 const round=rounds[state.index],choice=round.choices.find(c=>c.id===id);
 if(!choice||!available(state,choice))return null;
 const bonusRiver=state.index===3&&state.flags.includes('limits')?3:state.index===2&&state.flags.includes('buffer')?2:0;
 const bonusEvidence=state.index===3&&state.flags.includes('monitor')?2:state.index===2&&state.flags.includes('survey')?2:0;
 const bonusTrust=state.index===4&&state.flags.includes('combined')?3:0;
 const next={index:state.index+1,river:clamp(state.river+choice.river+bonusRiver),trust:clamp(state.trust+choice.trust+bonusTrust),evidence:state.evidence+choice.evidence+bonusEvidence,budget:state.budget-choice.cost,flags:[...state.flags,choice.flag],history:[...state.history]};
 next.history.push({round:round.title,choice:choice.label,feedback:choice.feedback,river:next.river-state.river,trust:next.trust-state.trust,evidence:next.evidence-state.evidence,cost:choice.cost});
 return next;
}
function outcome(state){if(state.index!==rounds.length)return null;return state.river>=85&&state.trust>=65&&state.evidence>=10?'A resilient shared campaign':state.river>=80?'Strong ecological priorities; build broader support':state.trust>=65?'Strong community support; strengthen safeguards':'A foundation for further work';}
return {rounds,createCampaign,context,available,choose,outcome};
});
