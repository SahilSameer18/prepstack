import TopicSketch from "./TopicSketch";

// Small teaching diagrams are decorative; the adjacent authored text carries
// the conditions and all navigable guide links.
export default function ApproachSketch({ group, fallback }) {
  const window = group.includes("window");
  const pointers = group.includes("pointer");
  const prefix = group.includes("prefix");
  const hashing = group.includes("hash");
  if (!window && !pointers && !prefix && !hashing)
    return <TopicSketch topic={fallback} compact />;
  const values = window
    ? [2, 1, 5, 1, 3]
    : pointers
      ? [1, 2, 4, 7, 11]
      : [3, 1, 4, 1, 5];
  return (
    <svg
      className="dt-approach-diagram"
      viewBox="0 0 280 100"
      fill="none"
      aria-hidden="true"
    >
      {hashing ? (
        <>
          <text x="14" y="43">
            seen
          </text>
          <path d="M75 12h92v72H75zM121 12v72M75 48h92M184 48h43m-8-7 8 7-8 7M239 30h35v36h-35z" />
          <text x="98" y="37">
            2
          </text>
          <text x="143" y="37">
            ✓
          </text>
          <text x="98" y="73">
            5
          </text>
          <text x="143" y="73">
            ✓
          </text>
          <text x="257" y="55">
            7
          </text>
        </>
      ) : (
        <>
          {values.map((value, index) => (
            <g key={index}>
              <rect
                x={10 + index * 52}
                y="15"
                width="52"
                height="40"
                className={
                  window && index > 0 && index < 4 ? "dt-diagram-highlight" : ""
                }
              />
              <text x={36 + index * 52} y="42">
                {value}
              </text>
            </g>
          ))}
          {window && (
            <>
              <path d="M65 77h150m-7-6 7 6-7 6m-136-12-7 6 7 6" />
              <text x="140" y="97">
                k = 3
              </text>
            </>
          )}
          {pointers && (
            <>
              <path d="M36 84V64m-6 7 6-7 6 7M244 84V64m-6 7 6-7 6 7" />
              <text x="36" y="99">
                i
              </text>
              <text x="244" y="99">
                j
              </text>
            </>
          )}
          {prefix && (
            <>
              <text x="35" y="82">
                prefix:
              </text>
              {[0, 3, 4, 8, 9, 14].map((value, index) => (
                <text key={index} x={78 + index * 35} y="82">
                  {value}
                </text>
              ))}
            </>
          )}
        </>
      )}
    </svg>
  );
}
