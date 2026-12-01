/** A class is shown one page at a time: video, one page per reading section, the lab (when the class has a practice) and the evaluation. */
export type ClassPart='video'|'reading'|'practice'|'evaluation';
export interface ClassPage {part:ClassPart;title:string;section?:number}
export function classPages(sections:readonly {title:string}[],withPractice:boolean):ClassPage[]{
  return [
    {part:'video',title:'Video del tema'},
    ...sections.map((s,section)=>({part:'reading' as const,title:s.title,section})),
    ...(withPractice?[{part:'practice' as const,title:'Laboratorio'}]:[]),
    {part:'evaluation',title:'Evaluación'},
  ];
}
/** First page of a part, or -1 when the class does not have it. */
export const partStart=(pages:readonly ClassPage[],part:ClassPart)=>pages.findIndex(p=>p.part===part);
/** What the «next» button says on page `index`; null on the last page. */
export function nextLabel(pages:readonly ClassPage[],index:number):string|null{
  const next=pages[index+1];if(!next)return null;
  if(next.part==='reading')return pages[index].part==='reading'?'Siguiente tema':'Empezar la explicación';
  return next.part==='practice'?'Ir al laboratorio':'Ir a la evaluación';
}
