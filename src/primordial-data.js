// RC23: deliberately authored sanctuary, shared by geometry, collision and campaign.
export const witnessCenter={x:-61,z:182};
export const primordialRoutes=[{id:'primordial-trail',width:1.15,surface:'trail',nodes:[[-67,155],[-71,164],[-68,171],[-61,172]]}];
export const primordialSites=[
{id:'primordial-board',x:-61,z:172,label:'Santuario primordial · inscripción',text:'Los dioses no crearon al hombre. Nacieron de su miedo a olvidar. El Testigo protege la primera memoria. Cuando el anillo cercano arda, aléjate; cuando arda el exterior, acércate. Durante el silencio, toca las piedras oeste y este, en ese orden, o golpea el iris.'},
{id:'witness-start',x:-61,z:176,label:'Umbral sin fecha',text:'Una pupila se abre donde no debería haber cielo.'},
{id:'witness-west',x:-66,z:182,label:'Piedra de la primera voz',text:'El primer nombre se desprende de la piedra.'},
{id:'witness-east',x:-56,z:182,label:'Piedra de la última voz',text:'El Testigo deja de contar los ausentes.'},
{id:'primordial-truth',x:-61,z:190,label:'La primera memoria',text:'Daniel comprende que su hermano guardó voluntariamente su nombre en la montaña. La entidad no es un dios: es la suma de recuerdos que se niegan a morir. La última memoria todavía espera en Vall Negra.'}];
export const primordialProps=[[-69,178],[-53,178],[-69,186],[-53,186],[-65,191],[-57,191]].map(([x,z],i)=>({x,z,w:1,d:1,h:3.1+(i%3)*.65}));
export const primordialFlat=(x,z)=>Math.max(0,Math.min(1,Math.max(Math.abs(x+61)-9,Math.abs(z-182)-11)/4));
