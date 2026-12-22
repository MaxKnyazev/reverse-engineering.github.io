/** Axonometric view of the three parts used for the assembly check. */
export function HousingDiagram() {
  const plane = 'matrix(1 .38 -.75 .48 210 40)';
  return (
    <figure className="assembly">
      <svg
        viewBox="0 0 580 516"
        role="img"
        aria-label="Схема сборки корпуса прибора. Между крышкой и основанием расположена плата. Красным выделены разъём и вырез под него."
      >
        <g stroke="#91b5ca" strokeWidth="1.5" strokeLinejoin="round">
          <g strokeDasharray="5 6" opacity=".55">
            <path d="M215 57v252 M462 151v252 M362 213v252 M115 119v252" />
          </g>
          <g transform="translate(0 246)">
            <path d="M82.5 121.6 367.5 229.9 495 148.3v-58l-127.5 81.6-285-108.3Z" fill="#192d3b" />
            <path d="M367.5 229.9v-58" />
            <g transform="translate(0 -58)">
              <g transform={plane}>
                <path d="M0 0H285V170H0Z M10 10V160H275V10Z" fill="#577182" fillRule="evenodd" />
                <rect x="10" y="10" width="265" height="150" fill="#10212f" />
                <path d="M10 10v120h265M10 130l38 30M10 10l38 30h227M48 40v120" opacity=".45" />
                {[
                  [22, 22],
                  [268, 22],
                  [268, 148],
                  [22, 148],
                ].map(([x, y]) => (
                  <g key={x + '-' + y}>
                    <circle cx={x} cy={y} r="10" fill="#416075" />
                    <circle cx={x} cy={y} r="4" />
                  </g>
                ))}
              </g>
            </g>
            <path d="M194 106v33l61 23v-33" stroke="#ff7059" strokeWidth="3" fill="#0c1a25" />
          </g>
          <g transform="translate(0 103)">
            <g transform={plane}>
              <rect x="12" y="12" width="261" height="146" rx="8" fill="#1c555b" stroke="#7ed8ca" />
              <path
                d="M40 43h65l24 24h30M40 53h61l24 24h44M40 63h55l24 24h45M40 104h55l29-29M40 116h60l25-25M166 78h28l22-22h35M166 91h28l22 22h35M166 98h24l24 24h37"
                fill="none"
                stroke="#6dbeb4"
              />
              <rect x="115" y="56" width="56" height="51" fill="#142535" />
              <rect x="125" y="66" width="36" height="31" fill="#294556" />
              {Array.from({ length: 8 }, (_, i) => (
                <path key={i} d={`M${120 + i * 6} 50v6m0 51v6 M109 ${61 + i * 6}h6m56 0h6`} />
              ))}
              {[36, 225].map((x) => (
                <g key={x}>
                  {[32, 68, 104].map((y) => (
                    <rect key={y} x={x} y={y} width="25" height="19" fill="#152636" />
                  ))}
                </g>
              ))}
              {[
                [22, 22],
                [268, 22],
                [268, 148],
                [22, 148],
              ].map(([x, y]) => (
                <circle key={x + '-' + y} cx={x} cy={y} r="5" fill="#10212f" />
              ))}
            </g>
            <g stroke="#ff8069">
              <path d="M199 145l30-19 50 19-30 19Z" fill="#f35a42" />
              <path d="M199 145v20l50 19v-20Z" fill="#461f21" />
              <path d="M249 164l30-19v20l-30 19Z" fill="#a6362e" />
            </g>
          </g>
          <g>
            <path d="M82.5 121.6 367.5 229.9 495 148.3v16l-127.5 81.6-285-108.3Z" fill="#253e50" />
            <path d="M367.5 229.9v16" />
            <g transform={plane}>
              <rect width="285" height="170" fill="#385469" />
              <rect x="10" y="10" width="265" height="150" stroke="#638499" fill="none" />
              {Array.from({ length: 10 }, (_, i) => (
                <rect
                  key={i}
                  x={80 + i * 13}
                  y="50"
                  width="5"
                  height="70"
                  rx="2.5"
                  fill="#152735"
                  stroke="#65889a"
                />
              ))}
              {[
                [22, 22],
                [268, 22],
                [268, 148],
                [22, 148],
              ].map(([x, y]) => (
                <circle key={x + '-' + y} cx={x} cy={y} r="5" fill="#172c3c" />
              ))}
            </g>
          </g>
          <path d="M224 278v75" stroke="#ff8069" strokeWidth="2" strokeDasharray="5 4" />
          <path d="M223 268 135 235H30 M224 369 137 411H30" stroke="#ff8069" fill="none" />
        </g>
        <g fill="#fff" fontSize="18" fontFamily="Arial, sans-serif">
          <text x="30" y="225">
            Разъём
          </text>
          <text x="30" y="437">
            Вырез
          </text>
        </g>
      </svg>
    </figure>
  );
}
