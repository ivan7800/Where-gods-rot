import {veilCues} from './veil-data.js';
// RC29: original regional motifs, in MIDI semitones. Pure, deterministic audio design.
import {roomAt} from './interiors.js';
import {onPier} from './lake.js';
import {surfaceAt} from './world.js';
export const themes=Object.freeze({
 road:{title:'La carretera vacía',notes:[33,40,45,38],motif:[57,60,55,52],beat:2.8,wind:220,ambient:'wind',interval:23},
 village:{title:'Las ventanas apagadas',notes:[36,39,43,35],motif:[60,58,51,55],beat:3.1,wind:340,ambient:'wood-creak',interval:17},
 forest:{title:'El bosque recuerda',notes:[31,37,43,32],motif:[55,54,49,46],beat:3.5,wind:420,ambient:'branch',interval:13},
 lake:{title:'Agua sin nombres',notes:[34,41,46,33],motif:[58,57,53,50],beat:4.2,wind:180,ambient:'water',interval:11},
 hospital:{title:'Paciente diecisiete',notes:[37,38,43,31],motif:[61,62,54,51],beat:2.6,wind:650,ambient:'metal-creak',interval:19},
 monastery:{title:'Antífona del vacío',notes:[35,42,47,38],motif:[59,66,62,54],beat:4.5,wind:290,ambient:'distant-bell',interval:26},
 repeater:{title:'La frecuencia muerta',notes:[32,39,44,33],motif:[56,63,60,49],beat:2.1,wind:850,ambient:'relay-click',interval:9},
 mine:{title:'Debajo de la roca',notes:[28,34,40,30],motif:[52,46,45,40],beat:3.8,wind:130,ambient:'metal-creak',interval:14},
 cavern:{title:'El corazón enterrado',notes:[29,35,41,28],motif:[53,47,48,41],beat:4.7,wind:95,ambient:'heartbeat',interval:8},
 sanctuary:{title:'Donde los dioses se pudren',notes:[30,36,42,29],motif:[54,48,42,45],beat:3.3,wind:160,ambient:'distant-bell',interval:15}
});
export function regionAt(x,z){const r=roomAt(x,z);if(r){if(r.kind==='mine'||r.kind==='cavern')return r.kind;if(r.kind==='hospital')return 'hospital';if(r.kind==='control')return 'repeater';if(r.id.startsWith('monastery'))return 'monastery';return 'village';}if(x< -49&&z>144)return 'sanctuary';if(x< -47&&z>=36&&z<66)return 'cavern';if(x< -43&&z<36)return 'mine';if(x>38&&z>151)return 'hospital';if(x>4&&x<34&&z>174)return 'repeater';if(x>38&&z>64&&z<107)return 'lake';if(x< -15&&x> -46&&z>116&&z<151)return 'monastery';if(x< -38&&z>72)return 'forest';if(z>42&&z<145&&Math.abs(x)<34)return 'village';return 'road';}
export function acousticAt(s){const r=roomAt(s.x,s.z);return {region:regionAt(s.x,s.z),wet:r?(['church','mine','cavern'].includes(r.kind)?.29:.12):.025,step:onPier(s.x,s.z)?'plank':r?(['home','library','rectory','bar'].includes(r.kind)?'wood-step':['mine','cavern'].includes(r.kind)?'gravel':'tile-step'):surfaceAt(s.x,s.z)};}
const hz=n=>440*2**((n-69)/12);
export function musicFrame(region,clock,realm=0,tension=0){const t=themes[region]||themes.road,n=Math.floor(Math.max(0,clock)/t.beat),p=Math.floor(n/4)%4,step=n%4,root=t.notes[p],quiet=n%16>=14&&tension===0;const offset=realm===2?-2:realm===1?1:0;return {key:`${region}:${n}:${realm}`,freq:[hz(root),hz(root+(realm===2?6:7)),hz(root+12+offset),hz(root-12),hz(t.motif[step]+offset)],gain:quiet?[.012,.009,.006,0,0]:[.042,.032,.021,.068*tension,.018+(realm? .014:0)+.012*tension]};}
// duration, filter frequency, level, oscillator blend, oscillator frequency, end ratio
export const cues=Object.freeze({
 ...veilCues,
 forgotten:[.68,410,.26,.7,86,.68],rooted:[.78,230,.36,.15,55,.7],listener:[.85,1650,.27,.68,430,1.4],drowned:[.95,330,.32,.12,71,.52],sacristan:[1.1,620,.31,.8,122,.77],stitched:[.46,2400,.25,.35,188,.38],weaver:[.82,2900,.23,.20,310,.68],charred:[1.2,280,.34,.3,52,.4],bell:[1.5,1100,.26,.95,168,1.01],flayed:[.39,1350,.26,.5,260,.45],
 'mother-warn':[1.4,260,.38,.55,48,.83],'mother-rest':[.42,170,.28,.3,42,.6],'witness-warn':[1.1,1800,.3,.85,245,1.9],'witness-rest':[.65,780,.27,.7,160,.45], 'guardian-resolved':[2.2,920,.23,.95,220,.5],
 'wood-step':[.17,450,.13,.15,83,.54],'tile-step':[.12,1250,.12,.08,180,.66], 'wood-creak':[.8,520,.16,.35,92,.73],branch:[.22,1700,.17,.03,160,.5],water:[1.1,480,.14,0,80,.5],wind:[1.5,340,.10,0,80,.5],'metal-creak':[.85,1550,.15,.65,150,.74],'distant-bell':[2.6,1000,.13,.96,196,.98],'relay-click':[.15,2700,.11,.25,440,.5],heartbeat:[.36,95,.24,.8,48,.55]
});
