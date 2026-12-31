import { BookOpenText, CalendarBlank } from '@phosphor-icons/react';
import Reveal from '../ui/Reveal';

export default function TrustSection() {
  return <Reveal as="section" className="home-section home-trust" aria-labelledby="home-trust-heading">
    <h2 id="home-trust-heading">Built on learning,<br /><span>not promises.</span></h2>
    <ul>
      <li><BookOpenText aria-hidden="true" /><div><strong>Open reading</strong><p>Explore the learning material without an account.</p></div></li>
      <li><CalendarBlank aria-hidden="true" /><div><strong>Honest estimates</strong><p>See the assumptions. Preview what fits your time.</p></div></li>
    </ul>
  </Reveal>;
}
