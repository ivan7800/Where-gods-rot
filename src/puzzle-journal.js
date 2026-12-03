// RC30: discoveries record visits, not proof that the mechanism succeeded.
// Derive the journal from existing saved progress; never mutate it.
const sequences=[
 ['ritual','Piedra de los tres signos',['ritual-root','ritual-bone','ritual-bell']],
 ['sluice','Aviso del embalse',['lake-valve-a','lake-valve-b']],
 ['liturgy','Antífona de los ausentes',['monastery-seal','inside-monastery-chapel']],
 ['transmitter','Orden 96-113',['repeater-generator','inside-repeater-control']],
 ['winch','Aviso de Mina 17',['mine-brake','inside-mine']],
 ['heart','Inscripción del umbral',['cavern-stone','cavern-root','inside-cavern']]
];
export function puzzleJournal(s,p){
 if(p.id==='lake-bell'&&s.sluice!==2)return {...p,text:'La campana sigue sumergida. Revisa las compuertas y el aviso del embalse.'};
 for(const [key,clue,order] of sequences){const i=order.indexOf(p.id);if(i<0)continue;const n=s[key]||0;if(i>=n)return {...p,text:`Indicio visitado, todavía sin confirmar. Consulta «${clue}». Progreso: ${n}/${order.length}.`};return {...p,text:p.text+`\n\nProgreso confirmado: ${n}/${order.length}.`};}
 if(['mother-east','mother-west','witness-west','witness-east'].includes(p.id)){const b=p.id.startsWith('mother-')?s.mother:s.witness;const i=['mother-west','witness-east'].includes(p.id)?1:0;if((b?.seals||0)<=i)return {...p,text:'La piedra no ha aceptado el rito. Consulta la inscripción del santuario.'};}
 return p;
}
