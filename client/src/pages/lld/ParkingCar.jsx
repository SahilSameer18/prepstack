import { useId } from 'react';

/** Original illustration; the surrounding trace owns allocation and ticket state. */
export default function ParkingCar() {
  const id = useId().replaceAll(':', '');
  return <svg className="lld-car-art" viewBox="0 0 180 230" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id={`${id}-paint`} x1="0" x2="1" y2=".7"><stop stopColor="#a95200" /><stop offset=".35" stopColor="#ffca58" /><stop offset=".65" stopColor="#f6a11a" /><stop offset="1" stopColor="#a84d00" /></linearGradient>
      <linearGradient id={`${id}-glass`} x2=".2" y2="1"><stop stopColor="#56564b" /><stop offset=".4" stopColor="#212c2c" /><stop offset="1" stopColor="#0e1618" /></linearGradient>
      <linearGradient id={`${id}-hood`} x2=".1" y2="1"><stop stopColor="#ffe18a" /><stop offset="1" stopColor="#dc7b06" /></linearGradient>
    </defs>
    <ellipse cx="90" cy="211" rx="65" ry="13" fill="#000" opacity=".36" />
    <rect x="22" y="120" width="18" height="68" rx="9" fill="#0d100d" /><rect x="140" y="120" width="18" height="68" rx="9" fill="#0d100d" />
    <path d="M36 84 49 37 Q54 22 90 20 Q126 22 131 37 L144 84 155 143 150 194 Q146 207 90 211 Q34 207 30 194 L25 143Z" fill={`url(#${id}-paint)`} stroke="#bd710f" strokeWidth="1.2" />
    <path d="M48 80 57 39 Q90 28 123 39 L132 80Z" fill={`url(#${id}-glass)`} stroke="#d29636" strokeWidth="2" />
    <path d="M56 86 Q90 75 124 86 L140 142 Q90 152 40 142Z" fill={`url(#${id}-hood)`} />
    <path d="M60 89 48 138 M120 89 132 138" fill="none" stroke="#bb690d" strokeOpacity=".65" />
    <path d="M34 151 65 158 60 171 33 164Z M146 151 115 158 120 171 147 164Z" fill="#fff5d1" stroke="#8c6d32" />
    <path d="M57 177 Q90 187 123 177 L116 195 Q90 201 64 195Z" fill="#171c19" stroke="#996121" />
    <path d="M69 184 H111 M70 189 H110" stroke="#5b5b4c" strokeWidth="1.5" />
    <path d="M42 185 47 192 M138 185 133 192" stroke="#ffe8a2" strokeWidth="3" />
    <path d="M28 95 17 99 17 111 30 109 M152 95 163 99 163 111 150 109" fill="#df8b11" stroke="#98551b" />
    <path d="M62 41 57 69" stroke="#eff8ee" strokeOpacity=".24" strokeWidth="6" />
  </svg>;
}
