import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowCounterClockwise } from '@phosphor-icons/react';
import ParkingCar from './ParkingCar';

// An illustrative trace, not a Java runner or a progress/evidence submission.
const STEPS = [
  { cars: [null, null, null], text: 'Start: three free spots, no active tickets.' },
  {
    cars: ['CAR-A', null, null],
    text: 'CAR-A enters. Ticket 1 points to P1. Available = 3 − 1 = 2.',
  },
  {
    cars: ['CAR-A', 'CAR-B', null],
    text: 'CAR-B enters. Ticket 2 points to P2. Available = 3 − 2 = 1.',
  },
  {
    cars: ['CAR-A', 'CAR-B', 'CAR-C'],
    text: 'CAR-C enters. Ticket 3 points to P3. Available = 3 − 3 = 0.',
  },
  {
    cars: ['CAR-A', 'CAR-B', 'CAR-C'],
    text: 'CAR-D is rejected: FULL. Tickets and available capacity stay unchanged.',
  },
  {
    cars: [null, 'CAR-B', 'CAR-C'],
    text: 'Exit with ticket 1 returns true. P1 is free again. Available = 3 − 2 = 1.',
  },
  {
    cars: [null, 'CAR-B', 'CAR-C'],
    text: 'Exit with ticket 1 again returns false. It cannot free a spot twice.',
  },
];

export default function ParkingTrace() {
  const calm = useReducedMotion();
  const [index, setIndex] = useState(0);
  const step = STEPS[index];
  return (
    <figure className="lld-parking">
      <figcaption>
        <span className="lld-eyebrow">A parking lot, one operation at a time</span>
        <span className="lld-small">
          {index + 1} / {STEPS.length}
        </span>
      </figcaption>
      <div className="lld-spots">
        {step.cars.map((car, spot) => (
          <div key={spot} className={car ? 'occupied' : ''}>
            <motion.div key={car || 'free'} initial={calm || !car ? false : { y: -24 }} animate={{ y: 0 }} transition={{ duration: calm ? 0 : .38, ease: [.23, 1, .32, 1] }}>{car ? <ParkingCar /> : <span className="lld-empty-car" aria-hidden="true" />}</motion.div>
            <strong>P{spot + 1}</strong>
            <span>{car || 'Free'}</span>
          </div>
        ))}
      </div>
      <p className="lld-trace-result" aria-live="polite">
        {step.text}
      </p>
      <div className="lld-actions">
        <button
          className="lld-button lld-secondary"
          disabled={index === STEPS.length - 1}
          onClick={() => setIndex(index + 1)}
        >
          Next operation <ArrowRight aria-hidden="true" />
        </button>
        <button className="lld-text-button" onClick={() => setIndex(0)}>
          <ArrowCounterClockwise aria-hidden="true" /> Reset trace
        </button>
      </div>
      <p className="lld-small">
        Assumed inputs. Interactive explanation; Java runs locally in the download.
      </p>
    </figure>
  );
}
