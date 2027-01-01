const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { buildBackendTeaching, buildBackendKnowledge } = require('../scripts/export-backend-knowledge.cjs');
const teaching = require('../src/shared/content/backendTeaching.json');
const { buildChunks, sha256 } = require('../src/modules/knowledge/chunker');
const { KnowledgeChunk } = require('../src/modules/knowledge/knowledgeChunk.model');
const { visibleSources } = require('../src/modules/knowledge/knowledge.sources');
const { inMemoryVectorSearch, keywordSearch } = require('../src/modules/knowledge/retriever');
const { verifyCitations, buildExtractiveResponse } = require('../src/modules/knowledge/knowledge.ask.service');

describe('Public Backend Knowledge', () => {
  it('exports current explanation sections across all 34 families with real stable links', () => {
    assert.deepEqual(buildBackendKnowledge(), teaching);
    assert.equal(new Set(teaching.units.map(unit => unit.url.split('#')[0])).size, 34);
    assert.equal(new Set(teaching.units.map(unit => unit.id)).size, teaching.units.length);
    for (const unit of teaching.units) {
      assert.ok(unit.id.length <= 95); assert.ok(unit.text.length <= 7000);
      assert.match(unit.url, /^\/backend\/lessons\/[a-z0-9-]+#[a-z0-9-]+$/);
    }
  });
  it('allowlists prose and never exports practice, evidence, predictions, code or private data', () => {
    const secret = 'MUST_NOT_EXPORT_BACKEND_ANSWER_OR_PRIVATE_DATA';
    const lesson = { slug:'fixture', title:'Public fixture', sections:[{ id:'boundary', title:'A public boundary', paragraphs:['Public explanation.'], code:secret, table:secret, prediction:secret, answer:secret, evidence:secret, bullets:[secret] }], practice:secret, privateDraft:secret, sources:[secret] };
    const result=buildBackendTeaching([lesson]);
    assert.equal(result.units.length,1); assert.ok(!JSON.stringify(result).includes(secret));
    assert.throws(()=>buildBackendTeaching([{...lesson,slug:'../private'}]),/Invalid/);
    assert.throws(()=>buildBackendTeaching([lesson,lesson]),/duplicate/);
    assert.deepEqual(buildBackendTeaching([lesson,{...lesson,slug:'another'}]),buildBackendTeaching([{...lesson,slug:'another'},lesson]));
  });
  it('preserves all 1079 previous IDs and content hashes while appending Backend', async () => {
    const previous=buildChunks({includeBackend:false,includeNotesTeaching:false});
    const baseline=require('../../docs/research/data/backend-phase146-knowledge-baseline.json');
    assert.equal(previous.length,1079);
    assert.equal(sha256(JSON.stringify(previous.map(c=>({id:c.chunkId,hash:c.contentHash,embedKey:c.embedKey})))),baseline.digest);
    const all=buildChunks({includeNotesTeaching:false}); assert.deepEqual(all.slice(0,previous.length),previous);
    assert.equal(all.length,previous.length+teaching.units.length);
    for(const chunk of all.slice(previous.length)){
      assert.equal(chunk.sourceType,'backend');assert.equal(chunk.subject,'backend');
      await new KnowledgeChunk({...chunk,embedding:[1,0]}).validate();
    }
    assert.equal(visibleSources({ask:true,subject:'backend'}),'backend');
    assert.ok(visibleSources().$in.includes('backend'));
    assert.ok(!visibleSources({ask:true}).$in.includes('backend'));
  });
  it('retrieves and cites Backend explanations with the same scoped vector/keyword contracts', async t => {
    const chunk=buildChunks().find(c=>c.sourceType==='backend'&&c.text.includes('cache'));
    const filters=[];
    t.mock.method(KnowledgeChunk,'find',filter=>{filters.push(filter);return{lean:async()=>[{...chunk,embedding:[1,0],embeddingDims:2,score:1}],select(){return this;},sort(){return this;},limit(){return this;}};});
    const found=await inMemoryVectorSearch({queryEmbedding:[1,0],subject:'backend',sourceType:visibleSources({ask:true,subject:'backend'}),model:chunk.embeddingModel,dims:2});
    assert.equal(found[0].chunkId,chunk.chunkId);assert.equal(filters[0].sourceType,'backend');
    const keyword=await keywordSearch({query:'cache',subject:'backend',sourceType:'backend'});
    assert.equal(keyword[0].url,chunk.url);assert.equal(filters[1].subject,'backend');
    const quote=chunk.text.split('\n\n')[1].match(/^.*?[.!?](?:\s|$)/u)[0].trim();
    assert.equal(verifyCitations([{sectionId:chunk.sectionId,quote}],found)[0].url,chunk.url);
    assert.equal(buildExtractiveResponse(found).citations[0].subject,'backend');
    assert.deepEqual(verifyCitations([{sectionId:chunk.sectionId,quote:'Unprovided private practice answer.'}],found),[]);
  });
});
