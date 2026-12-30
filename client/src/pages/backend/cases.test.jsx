import { describe,it,expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter,Routes,Route } from 'react-router-dom';
import BackendCases,{BackendServiceCase} from './BackendCases';
import cases from '../../data/backend/serviceCases.json';
import directory from '../../data/backend/serviceCaseCatalog.json';
import { backendTopics } from '../../data/backend/catalog';
import { backendLessonForStep } from '../roadmaps/backendLinks';
import { roadmapCatalog } from '../../data/roadmapCatalog';
import { matchDestinations } from '../../data/destinations';

const render=path=>renderToStaticMarkup(<MemoryRouter initialEntries={[path]}><Routes><Route path="/backend/practice" element={<BackendCases/>}/><Route path="/backend/practice/:slug" element={<BackendServiceCase/>}/></Routes></MemoryRouter>);
describe('Connected Backend service work',()=>{
  it('keeps eight evidence-led cases distinct from lesson quizzes and resolves every prerequisite',()=>{
    expect(cases).toHaveLength(8);expect(new Set(cases.map(item=>item.id)).size).toBe(8);
    expect(directory).toEqual(cases.map(({id,slug,title,summary})=>({id,slug,title,summary})));
    for(const item of cases){
      expect(item.evidence.length).toBeGreaterThanOrEqual(4);
      expect(item.verification.command).toContain(item.slug);
      for(const slug of item.topics)expect(backendTopics.some(topic=>topic.slug===slug)).toBe(true);
      const html=render('/backend/practice/'+item.slug);
      expect(html).toContain(item.title);expect(html).toContain('The investigation file');
      expect(html).toContain('Nothing is saved or sent.');expect(html).toContain('/backend/downloads/service-work.zip');
    }
  });
  it('offers a clear case list, safe unknown state and search entry',()=>{
    expect(render('/backend/practice')).toContain('Eight small service investigations');
    expect(render('/backend/practice/missing')).toContain('This case isn’t available.');
    expect(matchDestinations('Backend service work')[0].to).toBe('/backend/practice');
    expect(JSON.stringify(directory)).not.toContain('reasoning');
  });
  it('maps optional Roadmap links to existing lessons without changing any roadmap data',()=>{
    let count=0;
    for(const roadmap of roadmapCatalog)for(const step of roadmap.steps){
      const link=backendLessonForStep(roadmap.slug,step.id);if(!link)continue;
      count++;expect(backendTopics.some(topic=>link.path==='/backend/lessons/'+topic.slug)).toBe(true);
    }
    expect(count).toBe(14);expect(backendLessonForStep('frontend','unknown')).toBeNull();
  });
});
