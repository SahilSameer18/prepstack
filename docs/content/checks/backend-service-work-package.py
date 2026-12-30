"""Build and check the exact connected-work download. No network/product config."""
import hashlib,json,re,shutil,subprocess,tempfile,zipfile
from pathlib import Path

ROOT=Path(__file__).resolve().parents[3]
files={
 'README.md':'docs/content/backend/service-work.README.md',
 'service-work.mjs':'docs/content/backend/service-work-starter.mjs',
 'reference/service-work.mjs':'docs/content/backend/service-work.mjs',
 'service-work.test.mjs':'docs/content/backend/service-work.test.mjs',
 'service-decisions.mjs':'docs/content/backend/service-decisions.mjs',
 'operations-reference.mjs':'docs/content/backend/operations-reference.mjs',
 'idempotency-reference.mjs':'docs/content/backend/idempotency-reference.mjs',
 'operations.sql':'docs/content/backend/operations.sql',
 'case-files.json':'client/src/data/backend/serviceCases.json',
}
archive=ROOT/'client/public/backend/downloads/service-work.zip'
with zipfile.ZipFile(archive,'w',compression=zipfile.ZIP_DEFLATED) as bundle:
 for name,source in files.items():
  item=zipfile.ZipInfo(name,date_time=(2026,12,30,0,0,0));item.compress_type=zipfile.ZIP_DEFLATED
  bundle.writestr(item,(ROOT/source).read_bytes())
with tempfile.TemporaryDirectory(prefix='service-work-',dir=ROOT/'.tmp') as temporary:
 folder=Path(temporary)
 with zipfile.ZipFile(archive) as bundle:
  assert set(bundle.namelist())==set(files);bundle.extractall(folder)
 for name,source in files.items():assert (folder/name).read_bytes()==(ROOT/source).read_bytes()
 starter=subprocess.run(['node','--test','service-work.test.mjs'],cwd=folder,capture_output=True,text=True,encoding='utf-8')
 assert starter.returncode!=0 and re.search(r'fail\s+8\b',starter.stdout),starter.stdout+starter.stderr
 shutil.copyfile(folder/'reference/service-work.mjs',folder/'service-work.mjs')
 reference=subprocess.run(['node','--test','service-work.test.mjs'],cwd=folder,capture_output=True,text=True,encoding='utf-8')
 assert reference.returncode==0,reference.stdout+reference.stderr
 assert re.search(r'pass\s+8\b',reference.stdout)
report={'scope':'Actual nine-file archive, intentionally failing starter and passing reference. Controlled adapters/transaction double; not cloud or database evidence.','archive':str(archive.relative_to(ROOT)).replace('\\','/'),'sha256':hashlib.sha256(archive.read_bytes()).hexdigest(),'files':len(files),'starterExpectedFailures':8,'referencePassed':8,'referenceOutput':reference.stdout,'fileHashes':{name:hashlib.sha256((ROOT/source).read_bytes()).hexdigest() for name,source in files.items()}}
Path(__file__).with_name('backend-service-work-output.json').write_text(json.dumps(report,indent=2)+'\n',encoding='utf-8')
print('PASS nine extracted files match; starter fails eight expected tasks; reference passes eight connected cases.')
