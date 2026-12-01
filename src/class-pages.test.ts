import test from 'node:test';
import assert from 'node:assert/strict';
import { classPages, nextLabel, partStart } from './demo/class-pages';
const sections=[{title:'Objetivo'},{title:'Cortar'},{title:'Verificar'}];
test('a class with practice runs video, one page per section, lab and evaluation',()=>{
  const pages=classPages(sections,true);
  assert.deepEqual(pages.map(p=>p.part),['video','reading','reading','reading','practice','evaluation']);
  assert.deepEqual(pages.filter(p=>p.part==='reading').map(p=>p.section),[0,1,2]);
  assert.equal(pages[2].title,'Cortar');
});
test('a class without practice skips the lab page',()=>{
  const pages=classPages(sections,false);
  assert.deepEqual(pages.map(p=>p.part),['video','reading','reading','reading','evaluation']);
  assert.equal(partStart(pages,'practice'),-1);
  assert.equal(partStart(pages,'evaluation'),4);
});
test('the next button names where it goes and disappears on the last page',()=>{
  const pages=classPages(sections,true);
  assert.deepEqual(pages.map((_,i)=>nextLabel(pages,i)),['Empezar la explicación','Siguiente tema','Siguiente tema','Ir al laboratorio','Ir a la evaluación',null]);
  const noLab=classPages(sections,false);
  assert.equal(nextLabel(noLab,3),'Ir a la evaluación');
});
