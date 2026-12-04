// RC31 — deterministic input and independent UI preferences.
export const UI_KEY='where-gods-rot.interface.v1';
export const defaultUI=Object.freeze({largeText:false,contrast:false,reduceFilters:false,deadzone:.19,turnSensitivity:1,reduceMotion:false,firstFov:75});
export function readUI(raw){let p;try{p=typeof raw==='string'?JSON.parse(raw):raw;}catch{}return {largeText:p?.largeText===true,contrast:p?.contrast===true,reduceFilters:p?.reduceFilters===true,deadzone:Number.isFinite(p?.deadzone)?Math.min(.4,Math.max(.1,p.deadzone)):.19,turnSensitivity:Number.isFinite(p?.turnSensitivity)?Math.min(1.5,Math.max(.5,p.turnSensitivity)):1,reduceMotion:p?.reduceMotion===true,firstFov:Number.isFinite(p?.firstFov)?Math.min(100,Math.max(65,p.firstFov)):75};}
export function axis(value,zone=.19){return Number.isFinite(value)&&Math.abs(value)>zone?Math.max(-1,Math.min(1,value)):0;}
export function menuDirection(axes=[],previous=[0,0]){return [0,1].map(i=>{const v=axes[i]||0;return Math.abs(v)>.65?Math.sign(v):Math.abs(v)<.35?0:previous[i]||0;});}
export function nextFocus(count,index,direction){if(count<=0)return -1;if(index<0)return direction<0?count-1:0;return (index+direction+count)%count;}
export function adjustValue(kind,value,direction,{min=0,max=100,step=5,count=0}={}){if(kind==='select')return Math.max(0,Math.min(count-1,value+direction));if(kind==='range')return Math.max(min,Math.min(max,Math.round((value+direction*step)*100)/100));return value;}
export function padIntent(edge,axes,prev){const next=menuDirection(axes,prev);const x=next[0]&&next[0]!==prev[0]?next[0]:0,y=next[1]&&next[1]!==prev[1]?next[1]:0;return {next,back:!!(edge(1)||edge(9)),activate:!!edge(0),vertical:edge(12)?-1:edge(13)?1:y,horizontal:edge(14)?-1:edge(15)?1:x};}

// The Gamepad API may be absent or blocked by the browser permissions policy.
export function readGamepad(nav){try{return Array.from(nav?.getGamepads?.()||[]).find(p=>p&&p.connected!==false&&p.buttons&&p.axes)||null;}catch{return null;}}

// Poll controls at display rate, but limit the frozen background in menus.
export function shouldDraw(mode,now,last,dirty=false){return dirty||mode==='play'||mode==='note'||now-last>=1000/15;}

// Camera input is transient; vehicle heading is controlled only by steering.
export function applyLook(s,dx,dy){if(!s.first)return;const x=Number.isFinite(dx)?Math.max(-.35,Math.min(.35,dx)):0,y=Number.isFinite(dy)?Math.max(-.35,Math.min(.35,dy)):0;if(!s.mounted)s.yaw=Math.atan2(Math.sin(s.yaw+x),Math.cos(s.yaw+x));s.lookPitch=Math.max(-.85,Math.min(.85,(Number.isFinite(s.lookPitch)?s.lookPitch:0)+y));}
