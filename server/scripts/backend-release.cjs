// Narrow release preflight/ingestion using the existing configured Knowledge
// pipeline. Never print credentials or database URIs. No Git/deployment action.
const fs=require('node:fs');
const path=require('node:path');
const mongoose=require('mongoose');
const { seedKnowledge }=require('./seedKnowledge'); // existing quiet config loader
const { buildChunks,computeCorpusVersion }=require('../src/modules/knowledge/chunker');
const { getModel,getDims }=require('../src/modules/knowledge/embedder');
const { KnowledgeChunk,KnowledgeMeta }=require('../src/modules/knowledge/knowledgeChunk.model');
const { getRedis }=require('../src/shared/config/redis');
const root=path.resolve(__dirname,'../..');
const output=path.join(root,'docs/content/checks/backend-knowledge-live-output.json');
const ingest=process.argv.includes('--ingest');

async function main(){
  if(getModel()!=='gemini-embedding-001'||getDims()!==768) throw new Error('Configured embedding model/dimensions differ from the reviewed release. Stop for review.');
  if(!process.env.MONGO_URI)throw new Error('Configured Knowledge database is unavailable.');
  const desired=buildChunks();
  await mongoose.connect(process.env.MONGO_URI,{serverSelectionTimeoutMS:15000});
  const existing=await KnowledgeChunk.find({},{chunkId:1,embedKey:1}).lean();
  const byId=new Map(existing.map(row=>[row.chunkId,row.embedKey]));
  const desiredIds=new Set(desired.map(row=>row.chunkId));
  const changed=desired.filter(row=>byId.get(row.chunkId)!==row.embedKey);
  const orphans=existing.filter(row=>!desiredIds.has(row.chunkId));
  const unexpected=changed.filter(row=>row.sourceType!=='backend');
  const record={recordedAt:new Date().toISOString(),status:'dry-run-passed',model:getModel(),dimensions:getDims(),desired:desired.length,unchanged:desired.length-changed.length,toEmbed:changed.length,orphans:orphans.length,unexpectedNonBackendChanges:unexpected.length,embeddingCalls:0,pricing:{freeTier:'Owner reports a free-tier project; published gemini-embedding-001 free-tier input price is free of charge. Account billing/quota cannot be established from documentation.',expectedUSD:0,source:'https://ai.google.dev/gemini-api/docs/pricing#gemini-embedding',paidFallbackAllowed:false},limits:['No deployment revision inferred from ingestion.','Independent human review and physical learner/device study remain separate.']};
  fs.writeFileSync(output,JSON.stringify(record,null,2)+'\n');
  console.log(JSON.stringify({status:record.status,desired:record.desired,unchanged:record.unchanged,toEmbed:record.toEmbed,orphans:record.orphans,unexpectedNonBackendChanges:record.unexpectedNonBackendChanges,expectedFreeTierUSD:0}));
  if(orphans.length||unexpected.length)throw new Error('Preflight found unrelated corpus changes or orphans. Stopped before writes; review is required.');
  if(!ingest)return;
  if(!process.argv.includes('--owner-free-tier'))throw new Error('Ingestion requires the owner-reported free-tier constraint; no paid fallback is permitted.');
  try{
    // Stop rather than retrying quota failures indefinitely or changing models.
    const result=await seedKnowledge({dryRun:false,paceMs:1500,allowOrphanDeletion:false});
    record.embeddingCalls=result.embedded;
    const after=await KnowledgeChunk.find({},{chunkId:1,embedKey:1}).lean();
    const afterMap=new Map(after.map(row=>[row.chunkId,row.embedKey]));
    const remaining=desired.filter(row=>afterMap.get(row.chunkId)!==row.embedKey);
    const metadata=await KnowledgeMeta.findOne({key:'corpus'}).lean();
    const expectedVersion=computeCorpusVersion(desired.map(row=>row.embedKey));
    if(remaining.length||after.length!==desired.length||metadata?.corpusVersion!==expectedVersion)throw new Error('Post-ingestion corpus verification did not match the release.');
    // Exact stored paragraph/citation retrieval; no generation/query embedding.
    const samples=[];
    for(const slug of ['request-lifecycle','idempotency','object-storage','authorization','safe-shipping']){
      const source=desired.find(row=>row.sourceType==='backend'&&row.url.startsWith(`/backend/lessons/${slug}#`));
      const stored=await KnowledgeChunk.findOne({chunkId:source.chunkId}).lean();
      if(!stored||stored.text!==source.text||stored.url!==source.url||stored.embedding?.length!==768)throw new Error('Stored Backend sample failed verification.');
      samples.push({chunkId:stored.chunkId,url:stored.url,dimensions:stored.embedding.length});
    }
    Object.assign(record,{status:'ingested-and-corpus-verified',remainingToEmbed:0,corpusVersion:expectedVersion,metadataMatched:true,cacheKeysCleared:result.cleared,storedSamples:samples});
  }catch(error){record.status='ingestion-incomplete';record.error='Configured ingestion failed; no credential/provider error detail persisted.';throw error;}
  finally{fs.writeFileSync(output,JSON.stringify(record,null,2)+'\n');}
}
main().catch(error=>{
  // Return only controlled local errors, never arbitrary driver/provider details.
  const controlled=/^(Configured|Preflight|Ingestion requires|Post-ingestion|Stored Backend)/.test(error.message||'');
  console.error(controlled?error.message:'Knowledge release operation could not finish. Check account quota/connectivity privately; credentials were not printed.');
  process.exitCode=1;
}).finally(async()=>{
  await mongoose.disconnect().catch(()=>{});
  if(ingest){try{getRedis()?.disconnect();}catch{}}
});
