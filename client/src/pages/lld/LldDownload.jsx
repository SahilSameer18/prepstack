import { ArrowRight, DownloadSimple } from '@phosphor-icons/react';

export default function LldDownload({ href = '/lld/downloads/prepstack-lld-foundations-v1.zip' }) {
  const foundations = href.endsWith('foundations-v1.zip');
  return (
    <aside className="lld-download">
      <DownloadSimple size={25} aria-hidden="true" />
      <div>
        <h2>Run the actual examples</h2>
        <p>Java 21, Maven Wrapper and focused JUnit tests. Runs on your computer; no code is sent to PrepStack.</p>
        <a className="lld-inline-link" href={href} download>
          {foundations ? 'Download tested foundation examples (.zip)' : 'Download tested design references (.zip)'}
          <ArrowRight aria-hidden="true" />
        </a>
        <p className="lld-small">
          Windows: .\mvnw.cmd test · macOS/Linux: sh mvnw test. First run needs internet for build
          dependencies. See README for setup and limits.
        </p>
      </div>
    </aside>
  );
}
