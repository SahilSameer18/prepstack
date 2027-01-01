import React from "react";
import LegalLayout from "./LegalLayout";
import { ShieldCheck, Lock, Database, UserCheck, Envelope } from "@phosphor-icons/react";

const OUTLINE = [
  { id: "s1", label: "Overview & Purpose" },
  { id: "s2", label: "Information We Collect" },
  { id: "s3", label: "How Your Data is Used" },
  { id: "s4", label: "Cookies & Browser Storage" },
  { id: "s5", label: "Security Architecture" },
  { id: "s6", label: "Third-Party Service Providers" },
  { id: "s7", label: "Your Rights & Self-Service Account Erasure (GDPR Article 17)" },
  { id: "contact", label: "Questions or requests" },
];

const PrivacyPolicy = () => {
  return (
    <LegalLayout
      eyebrow="Legal and governance"
      title="Privacy"
      accent="policy."
      updated="Last updated: January 2027 · Effective for all registered students and visitors"
      outline={OUTLINE}
    >
        {/* Section 1 */}
        <section id="s1" className="scroll-mt-24 space-y-3">
          <h2 className="flex items-baseline gap-2 font-display text-2xl font-bold tracking-tight text-fg">
            <span className="font-ui text-lg text-brand">1.</span> Overview & Purpose
          </h2>
          <p>
            PrepStack (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) operates an engineered interview preparation platform designed to help engineering students and software developers prepare for technical rounds, DSA assessments, and behavioral interviews.
          </p>
          <p>
            We are committed to transparent, privacy-first data practices. We do not sell your personal data, run advertising or analytics trackers, or share your practice history with recruiters without your explicit consent.
          </p>
        </section>

        {/* Section 2 */}
        <section id="s2" className="scroll-mt-24 space-y-3">
          <h2 className="flex items-baseline gap-2 font-display text-2xl font-bold tracking-tight text-fg">
            <span className="font-ui text-lg text-brand">2.</span> Information We Collect
          </h2>
          <div className="grid sm:grid-cols-2 gap-4 pt-2">
            <div className="rounded-xl border border-ink/[0.1] bg-ink/[0.02] p-5 space-y-2">
              <div className="flex items-center gap-2 font-display text-base font-bold tracking-tight text-fg">
                <UserCheck className="text-brand" /> Account Details
              </div>
              <p className="text-sm text-muted">
                When registering, we collect your username, email address, and a securely salted bcrypt hash (12 rounds) of your password. If you sign in with Google, we receive your verified email, your Google account ID and your profile picture link. Your avatar is stored as an image link (an auto-generated avatar by default). If you ask to reset your password, we keep a one-way hash of the one-time link (never the link itself) for up to 1 hour, and a short-lived record that a reset was requested.
              </p>
            </div>
            <div className="rounded-xl border border-ink/[0.1] bg-ink/[0.02] p-5 space-y-2">
              <div className="flex items-center gap-2 font-display text-base font-bold tracking-tight text-fg">
                <Database className="text-brand" /> Practice & Learning Progress
              </div>
              <p className="text-sm text-muted">
                We store which DSA problems you have marked as solved on each sheet, the notes you write on those problems (pattern, complexity and your own text), the AI project ideas generated for you (title, description, features, tech stack, difficulty, time estimate and the domain you chose), and your Role Analyzer reports (the job description you pasted and the report: score, skill gaps, questions and study plan, including short quotes from your resume), so your progress is available on all your devices. My Plan also stores your optional starting-check answers, exercise familiarity, practice results and relative effort feedback. Each plan keeps up to 200 recent learning attempts to suggest optional practice and preview estimate changes. We do not infer time spent from an open page. These records are deleted with the plan or your account.
              </p>
            </div>
            <div className="rounded-xl border border-ink/[0.1] bg-ink/[0.02] p-5 space-y-2 sm:col-span-2">
              <div className="font-display text-base font-bold tracking-tight text-fg">DSA Thinking practice</div>
              <p className="text-sm text-muted">When you sign in and choose Check or Save on a supported reasoning activity, we save its version, your structured answers, practice mode, reported familiarity, recorded help and checked results. These records support your practice history and optional suggestions. They do not mark DSA sheet problems as solved.</p>
              <p className="text-sm text-muted">An account can save up to 1,000 attempts; the history page shows the latest 200. Reaching the limit stops new saves and keeps earlier history. These attempts and their learning evidence are deleted with your account. Deleting a study plan alone does not delete them.</p>
              <p className="text-sm text-muted">Signed-out practice can keep up to 20 recent structured drafts in this tab’s session storage. The tab can also keep up to 256 question-help flags per account or guest, plus one mixed-set order and recap per account or guest. These flags contain no answers or scratchpad text. Help used on an existing saved attempt is synced without sending unsaved answers. The optional scratchpad stays only on the current screen and is never sent or saved. Local answer checks do not call an AI provider.</p>
            </div>
            <div className="rounded-xl border border-ink/[0.1] bg-ink/[0.02] p-5 space-y-2 sm:col-span-2">
              <div className="flex items-center gap-2 font-display text-base font-bold tracking-tight text-fg">
                <ShieldCheck className="text-brand" /> Devices & active sessions
              </div>
              <p className="text-sm text-muted">
                To protect against unauthorized access and power your Active Devices & Sessions Manager, we record your browser name, operating system and device type (taken from your User-Agent), your IP address and the time of last activity alongside a hashed session token. This is used for authentication security and account fraud prevention. A session record is kept until you sign out, revoke that device, or it expires (7 days after its last renewal).
              </p>
            </div>
            <div className="rounded-xl border border-ink/[0.1] bg-ink/[0.02] p-5 space-y-2">
              <div className="flex items-center gap-2 font-display text-base font-bold tracking-tight text-fg">
                <Lock className="text-brand" /> Your Problem Notes
              </div>
              <p className="text-sm text-muted">
                The approach notes you write on DSA problems (pattern, complexity, free text, up to 5,000 characters each) are saved to your account so they appear on every device you sign in on. They are deleted with your account. Notes you wrote before this change were kept only in your browser and are moved to your account the next time you sign in.
              </p>
            </div>
            <div className="rounded-xl border border-ink/[0.1] bg-ink/[0.02] p-5 space-y-2">
              <div className="flex items-center gap-2 font-display text-base font-bold tracking-tight text-fg">
                <Database className="text-brand" /> Server Logs
              </div>
              <p className="text-sm text-muted">
                Our server writes a short log line for each request: the method, the page address without any query string, the status code and how long it took. Request bodies, passwords and tokens are not logged. Our hosting providers may also keep standard connection logs, which include IP addresses.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3 */}
        <section id="s3" className="scroll-mt-24 space-y-3">
          <h2 className="flex items-baseline gap-2 font-display text-2xl font-bold tracking-tight text-fg">
            <span className="font-ui text-lg text-brand">3.</span> How Your Data is Used
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-muted">
            <li>To authenticate your sessions and manage secure token renewal across up to 10 concurrent devices.</li>
            <li>To persist and display your DSA problem progress and completion statistics.</li>
            <li>To save the notes you write on DSA problems to your account, so you can read them on any device.</li>
            <li>To save your study-plan settings, timezone, study-day start hour, tasks, results, quiz scores and review dates. You can keep one main plan paused while using another plan. Replacing a plan keeps up to five older snapshots; an expired current plan also stays readable. You can delete the current plan, paused plan or history separately, and deleting your account removes all of them.</li>
            <li>To generate AI project ideas: the options you enter on the AI Projects page (tech stack, complexity, domain and any extra notes) are sent to Google's Gemini API and, if Gemini is busy or unavailable, to Groq's API. Please do not put personal information in the extra notes.</li>
            <li>To write a Role Analyzer report: the job description you paste and the text of your resume (with email addresses, phone numbers and links removed first) are sent to Google's Gemini API and, if Gemini is busy or unavailable, to Groq's API. We do not keep your resume or the PDF. We keep only the job description and the report, so you can open it again, and you can delete any report or your whole account at any time.</li>
            <li>To detect abuse, enforce rate limits, and protect user accounts from credential stuffing attacks.</li>
            <li>To operate and debug the service using the request logs described above.</li>
          </ul>
        </section>

        {/* Section 4 */}
        <section id="s4" className="scroll-mt-24 space-y-3">
          <h2 className="flex items-baseline gap-2 font-display text-2xl font-bold tracking-tight text-fg">
            <span className="font-ui text-lg text-brand">4.</span> Cookies & Browser Storage
          </h2>
          <p>
            We use only the cookies needed to keep you signed in. We do not use advertising or analytics cookies.
          </p>
          <ul className="list-disc pl-5 space-y-1 text-muted">
            <li><strong className="text-fg">Access cookie:</strong> proves who you are for 15 minutes at a time.</li>
            <li><strong className="text-fg">Refresh cookie:</strong> renews your access for up to 7 days, and is replaced every time it is used.</li>
            <li>Both cookies are HttpOnly (page scripts cannot read them) and Secure.</li>
            <li><strong className="text-fg">Browser storage:</strong> older browser-only notes are removed after they are moved to your account. Pending note edits and deletion requests are also kept in this browser, under your account, so they can be retried after a failed save or reload. They are removed when the server confirms the save. Unsent copies can remain on an offline device until you return or clear that browser&apos;s storage.</li>
          </ul>
        </section>

        {/* Section 5 */}
        <section id="s5" className="scroll-mt-24 space-y-3">
          <h2 className="flex items-baseline gap-2 font-display text-2xl font-bold tracking-tight text-fg">
            <span className="font-ui text-lg text-brand">5.</span> Security Architecture
          </h2>
          <p>
            We implement defense-in-depth security standards across all application layers:
          </p>
          <div className="rounded-xl border border-ink/[0.1] bg-ink/[0.02] p-5 space-y-2 text-sm font-ui text-muted">
            <div className="text-ok font-semibold">Security Highlights:</div>
            <div>• Passwords salted and hashed with bcrypt (12 rounds)</div>
            <div>• Refresh tokens cryptographically hashed with SHA-256 at rest (zero plaintext storage)</div>
            <div>• Short-lived access (15 minutes) and rotating refresh tokens (7 days)</div>
            <div>• Multi-device session isolation capped at 10 active devices with individual revocation</div>
            <div>• Authentication cookies served with HttpOnly, SameSite=None, and Secure flags</div>
            <div>• Granular IP-based rate limiting on sensitive login, refresh, and Google linking endpoints</div>
            <div>• Immediate revocation: signing out, removing a device, changing your password or deleting your account ends the affected sessions at once</div>
          </div>
        </section>

        {/* Section 6 */}
        <section id="s6" className="scroll-mt-24 space-y-3">
          <h2 className="flex items-baseline gap-2 font-display text-2xl font-bold tracking-tight text-fg">
            <span className="font-ui text-lg text-brand">6.</span> Third-Party Service Providers
          </h2>
          <p>
            We rely on trusted third-party services to deliver PrepStack:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-muted">
            <li><strong className="text-fg">Google OAuth 2.0:</strong> Identity provider for single sign-on.</li>
            <li><strong className="text-fg">Google Gemini API:</strong> Generative AI and embedding engine. It receives the options you enter when generating a project idea, the sanitized text you submit to the Role Analyzer, and questions typed into Search and Ask PrepStack.</li>
            <li><strong className="text-fg">Groq API:</strong> Backup AI engine used only when Gemini is busy or unavailable. It receives the same text (and Ask PrepStack fallback queries). We use the free plans of both AI services, and under their own terms they may use what is sent to them to improve their services, so please keep personal information out of extra notes, job descriptions, resume text, and search questions.</li>
            <li><strong className="text-fg">Brevo (email delivery):</strong> when you ask to reset your password, it receives your email address and the reset message (which contains your one-time link and username) so it can deliver the email. We send no marketing email.</li>
            <li><strong className="text-fg">MongoDB Atlas:</strong> Encrypted cloud database for accounts, progress and sessions.</li>
            <li><strong className="text-fg">Our hosting providers:</strong> serve the website and the API and keep standard server logs.</li>
            <li><strong className="text-fg">DiceBear (api.dicebear.com):</strong> generates the default avatar image. Your browser requests it directly, and the request contains your username as the image seed.</li>
            <li><strong className="text-fg">Google Fonts:</strong> your browser loads page fonts from Google&apos;s font servers.</li>
          </ul>
          <p className="text-sm text-muted">
            Problem links on DSA sheets open third-party websites (such as LeetCode, GeeksforGeeks and takeUforward). Those sites have their own privacy practices.
          </p>
        </section>

        {/* Section 7 */}
        <section id="s7" className="scroll-mt-24 space-y-3">
          <h2 className="flex items-baseline gap-2 font-display text-2xl font-bold tracking-tight text-fg">
            <span className="font-ui text-lg text-brand">7.</span> Your Rights & Self-Service Account Erasure (GDPR Article 17)
          </h2>
          <p>
            You have full ownership of your data under GDPR Article 17 (Right to Erasure). You can permanently and irreversibly delete your account, solved DSA problem history, problem notes, Role Analyzer reports and generated projects at any moment directly from your <strong className="text-fg">Profile &gt; Delete Account</strong> dashboard.
          </p>
          <p className="text-sm text-muted">
            Upon confirmation, our backend deletes your account record, solved-problem history, problem notes, saved AI project ideas, Role Analyzer reports (with their study-plan ticks), all current, paused and historical study plans and all session records from our database in one operation, and clears your authentication cookies.
          </p>
          <p className="text-sm text-muted">
            Notes that were never moved to your account (for example, you did not sign in again after this change) are still only in your browser, and account deletion cannot remove them. Clear your browser&apos;s site data to remove them.
          </p>
        </section>

        {/* Contact */}
        <section id="contact" className="surface-card scroll-mt-24 p-6">
          <h2 className="font-display text-2xl font-bold tracking-tight text-fg mb-2">Questions or Privacy Requests?</h2>
          <p className="text-muted mb-3">
            If you have any questions about this policy or your account data, please reach out directly:
          </p>
          <a
            href="mailto:sahilsameer.dev18@gmail.com"
            className="inline-flex items-center gap-2 min-h-[44px] text-base text-brand hover:underline"
          >
            <Envelope /> sahilsameer.dev18@gmail.com
          </a>
        </section>
    </LegalLayout>
  );
};

export default PrivacyPolicy;
