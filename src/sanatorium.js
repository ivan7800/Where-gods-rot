// RC15: authored sanatorium pavilions, yard and archive investigation.
export const hospitalBuildings=[{x:50,z:171,w:11,d:12,h:4.7,type:'house'},{x:65,z:185,w:11,d:12,h:4.7,type:'house'}];
export const hospitalRoutes=[{id:'hospital-road',width:1.55,surface:'gravel',nodes:[[32,155],[39,155],[45,159],[50,163],[58,163],[60,172],[65,177]]}];
export const hospitalSites=[{id:'hospital-board',x:45,z:159,label:'Sanatori de Santa Llúcia · entrada',text:'Cerrado desde 1979. Traslado de expedientes: pabellón A, luego pabellón B. Los pacientes que no consten en el registro no deben ser nombrados. Nota manuscrita: los que reptan entre los pinos buscan la luz. Apaga la linterna antes de cruzar el camino. Al este del camino, el Cirujano aguarda en la explanada (69 E, 150 N). Es opcional; se abre tras la investigación del sanatorio.'}];
export const hospitalRoomDefs=[
 ['hospital-a','Sanatorio · admisión',50,171,11,12,4.7,'hospital',[['desk',-2.7,-2,2,.8],['cabinet',-4,2,1.3,1],['cabinet',-4,4,1.3,1],['bed',3.3,2,1.3,2]], [1.8,3.8],'Registro de admisión','Paciente 17. Daniel Vilar. Fecha de ingreso: 28/11/1996. Fecha de alta: 17/11/1979. La cinta clínica está en el pabellón B.'],
 ['hospital-b','Sanatorio · tratamiento',65,185,11,12,4.7,'hospital',[['bed',-3.1,-2.5,1.3,2],['bed',-3.1,2.4,1.3,2],['bed',3.1,2.4,1.3,2],['desk',3.5,-2.8,1.6,.8],['cabinet',-3.9,4.7,1.3,.7]], [0,4],'Cinta de tratamiento','Paciente 17: la voz debe separarse del nombre. Canal de reproducción: 96.3 MHz. Solo el registro de admisión identifica la cinta.']
];
export const hospitalClues=['hospital-board','inside-hospital-a','inside-hospital-b'];
export const hospitalReady=s=>s.campaignCleared>=3&&hospitalClues.every(id=>s.found.includes(id));
