// Read-only retrieval/citation smoke against already seeded explanation chunks.
// Uses stored document vectors: zero query embedding or generation calls.
require('./seedKnowledge'); // existing quiet configuration loader
const fs=require('node:fs');
const path=require('node:path');
const mongoose=require('mongoose');
const { KnowledgeChunk }=require('../src/modules/knowledge/knowledgeChunk.model');
const { retrieve }=require('../src/modules/knowledge/retriever');
const { verifyCitations,buildExtractiveResponse }=require('../src/modules/knowledge/knowledge.ask.service');
const output=path.resolve(__dirname,'../../docs/content/checks/backend-live-retrieval-output.json');
async function main(){
 await mongoose.connect(process.env.MONGO_URI,{serverSelectionTimeoutMS:15000});
 const checks=[];
 for(const slug of ['request-lifecycle','idempotency','object-storage','authorization','safe-shipping']){
  const source=await KnowledgeChunk.findOne({sourceType:'backend',url:{$regex:`^/backend/lessons/${slug}#`}}).lean();
  if(!source||source.embedding.length!==768)throw new Error('Missing seeded fixture');
  const response=await retrieve({query:source.title,queryEmbedding:source.embedding,subject:'backend',sourceType:'backend',limit:5});
  const exact=response.results.find(item=>item.chunkId===source.chunkId);
  if(!exact)throw new Error('Stored-vector retrieval did not return the seeded source');
  const quote=source.text.split('\n\n')[1].match(/^.*?[.!?](?:\s|$)/u)[0].trim();
  const citation=verifyCitations([{sectionId:source.sectionId,quote}],response.results)[0];
  if(citation?.url!==source.url||buildExtractiveResponse([exact]).citations[0].url!==source.url)throw new Error('Stored citation did not verify');
  checks.push({lesson:slug,path:response.path,sourceFound:true,citationURL:citation.url});
 }
 const keyword=await retrieve({query:'idempotency',queryEmbedding:null,subject:'backend',sourceType:'backend',limit:5});
 if(keyword.path!=='text'||!keyword.results.length||keyword.results.some(item=>item.subject!=='backend'))throw new Error('Keyword fallback scope did not match');
 const report={recordedAt:new Date().toISOString(),status:'passed',checks,keyword:{path:keyword.path,results:keyword.results.length,scope:'backend'},queryEmbeddingCalls:0,generationCalls:0,limits:['Stored-vector self-retrieval establishes live retrieval/index/filter/citation plumbing, not independent semantic recall or answer-quality accuracy.','Frontend/Render deployment revision is not inferred from collection content.']};
 fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');
 console.log('PASS five live stored-vector/citation checks and scoped keyword fallback; zero embedding/generation calls.');
}
main().catch(()=>{console.error('Read-only Backend retrieval verification could not finish; no credential details printed.');process.exitCode=1;}).finally(()=>mongoose.disconnect());
