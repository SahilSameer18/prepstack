import { useId } from 'react';

/** Decorative cabinet material only. Actor knowledge and order state stay in RequestTrace. */
export default function ActorCabinet() {
  const id = useId().replaceAll(':', '');
  return <svg className="be-cabinet-art" viewBox="0 0 260 280" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id={`${id}-front`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#55534d" /><stop offset=".18" stopColor="#282925" /><stop offset="1" stopColor="#171815" /></linearGradient>
      <linearGradient id={`${id}-side`}><stop stopColor="#11120f" /><stop offset="1" stopColor="#41413a" /></linearGradient>
      <linearGradient id={`${id}-top`} x2="0" y2="1"><stop stopColor="#6a685e" /><stop offset="1" stopColor="#30312c" /></linearGradient>
      <radialGradient id={`${id}-light`}><stop stopColor="#ffb54b" stopOpacity=".27" /><stop offset="1" stopColor="#ffb54b" stopOpacity="0" /></radialGradient>
    </defs>
    <ellipse cx="135" cy="263" rx="116" ry="13" fill="#000" opacity=".28" />
    <path d="M29 34 190 22 231 46 231 249 69 267 29 243Z" fill="#10110e" />
    <path d="M29 34 190 22 231 46 69 59Z" fill={`url(#${id}-top)`} stroke="#807d70" strokeWidth="1" />
    <path d="M190 22 231 46 231 249 190 226Z" fill={`url(#${id}-side)`} stroke="#53534a" />
    <path d="M29 34 190 22 190 226 29 243Z" fill={`url(#${id}-front)`} stroke="#777569" />
    <path d="M39 44 180 34 180 217 39 232Z" fill="none" stroke="#777569" strokeOpacity=".35" />
    <rect x="40" y="48" width="130" height="145" rx="5" fill="#1d1f1a" stroke="#46483e" />
    {[0, 1, 2, 3].map(row => <path key={row} d={`M48 ${201 + row * 5} 160 ${191 + row * 5}`} stroke="#080a07" strokeWidth="2" />)}
    <path d="M48 218 85 215" stroke="#ffac2e" strokeWidth="3" />
    <circle cx="165" cy="208" r="2.5" fill="#ffb43b" />
    <ellipse cx="105" cy="220" rx="84" ry="31" fill={`url(#${id}-light)`} />
    <path d="M203 61 221 72 M203 68 221 79 M203 75 221 86 M203 82 221 93 M203 89 221 100" stroke="#11130e" strokeWidth="3" />
    {[[35, 41], [182, 29], [35, 234], [182, 220]].map(([cx, cy]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2" fill="#999383" />)}
  </svg>;
}
