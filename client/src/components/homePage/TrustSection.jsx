import { BookOpenText, CalendarBlank } from '@phosphor-icons/react';

export default function TrustSection() {
  return <section className="home-section home-trust" aria-labelledby="home-trust-heading" data-home-reveal="up" data-home-quiet="true">
    <h2 id="home-trust-heading">Open reading.<br /><span>Honest estimates.</span></h2>
    <p className="home-small-note">Built on learning, not promises.</p>
    <ul>
      <li><BookOpenText aria-hidden="true" /><div><strong>Open reading</strong><p>Explore the learning material without an account.</p></div></li>
      <li><CalendarBlank aria-hidden="true" /><div><strong>Honest estimates</strong><p>See the assumptions. Preview what fits your time.</p></div></li>
    </ul>
  </section>;
}
