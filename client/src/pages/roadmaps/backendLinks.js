// Optional presentation links only. Frozen roadmap/planner catalogues stay intact.
const links = {
  backend: {
    'expressjs-routing':['request-lifecycle','Follow a request through the service'],
    'database-design':['database-reads','Use database reads safely'],
    'authentication-security':['authorization','Check identity and object permissions'],
    'testing-debugging':['testing','Choose evidence for the risky boundary'],
    'docker-containers':['safe-shipping','Ship and recover a service change'],
    'deployment-cloud':['observability','Diagnose useful service outcomes'],
  },
  fullstack: {
    'backend-api':['http-contracts','Design the backend contract'],
    'database-layer':['transactions','Choose a transaction boundary'],
    'full-stack-authentication':['sessions-and-tokens','Choose the identity lifecycle'],
    'file-storage-media':['object-storage','Publish and recover uploaded files'],
    'deployment-scaling':['safe-shipping','Keep mixed releases recoverable'],
  },
  'java-spring': {
    'spring-rest-api':['http-contracts','Think through the API contract'],
    'spring-data-jpa':['connection-pooling','Budget database connections'],
    'spring-security':['authorization','Enforce resource permissions'],
  },
};
export function backendLessonForStep(roadmapSlug, stepId) {
  const item = links[roadmapSlug]?.[stepId];
  return item ? { path:`/backend/lessons/${item[0]}`, label:item[1] } : null;
}
