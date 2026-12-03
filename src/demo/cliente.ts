import { POLE } from './pole';
export interface DemoProfile {role:string;name:string;initials:string;title:string;greeting:string}
export interface DemoClient {
  id:'essa';name:string;
  /** Modules listed in the catalogue, in order; the rest of the catalogue stays hidden for this client. */
  subjects:string[];
  /** Modules assigned to the trainee, shown with progress and review dates. */
  assigned:string[];
  profiles:DemoProfile[];
  art:string;
  /** Class whose last practice result feeds the start page stats. */
  practiceClassId:string;
  subtitle:string;
  /** Shown under each evaluation of these modules. */
  evaluationNote:{subjects:string[];text:string};
}
const essa:DemoClient={
  id:'essa',name:'ESSA',
  subjects:['distribucion','operacion','medida','electronics','industrial'],
  assigned:['distribucion','operacion','electronics'],
  profiles:[
    {role:'tecnico',name:'Andrés Rojas',initials:'AR',title:'Técnico liniero',greeting:'Hola, Andrés'},
    {role:'supervisora',name:'Laura Gómez',initials:'LG',title:'Supervisora, jefa de cuadrilla',greeting:'Hola, Laura'},
    {role:'talento',name:'María Suárez',initials:'MS',title:'Desarrollo del talento',greeting:'Hola, María'},
  ],
  art:POLE,practiceClassId:'distribucion-cinco-reglas',
  subtitle:'Elige un módulo. Cada clase empieza con una lectura breve y termina con una práctica en 3D.',
  evaluationNote:{subjects:['distribucion','operacion','medida'],text:'Preguntas didácticas de demostración. Deben validarse con el RETIE y los procedimientos de ESSA.'},
};
export const currentClient=()=>essa;
