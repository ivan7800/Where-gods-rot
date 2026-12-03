export const motherCenter={x:-62,z:156};
export const motherRoutes=[{id:'mother-trail',width:1.15,surface:'trail',nodes:[[-61,135],[-67,135],[-67,142],[-62,147],[-62,151]]}];
export const motherSites=[
{id:'mother-board',x:-62,z:147,label:'La Madre · inscripción',text:'La Madre guarda los recuerdos robados. Las dos piedras guardan el nombre verdadero. Toca primero la piedra del este y después la del oeste. O espera a que sus raíces descansen y ataca su corazón.'},
{id:'mother-start',x:-62,z:151,label:'Umbral de las raíces',text:'La tierra se abre. Algo enorme se inclina hacia Daniel.'},
{id:'mother-east',x:-57,z:155,label:'Piedra del nombre',text:'Daniel pronuncia el nombre de su hermano.'},
{id:'mother-west',x:-67,z:155,label:'Piedra de la ausencia',text:'Daniel devuelve el nombre que la Madre había robado.'}];
export const motherFlat=(x,z)=>Math.max(0,Math.min(1,(Math.max(Math.abs(x+62)-9,Math.abs(z-155)-9))/5));
