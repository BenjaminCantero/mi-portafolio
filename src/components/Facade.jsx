// Fachadas en un lienzo de 160 x 320 con la vereda en y = 320.
// La planta baja (letrero, toldo, vitrina y puerta) es común; cambia lo de arriba.
function Panes({ x, y, w, h, cols = 2, rows = 2 }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} className="f-lit" />
      <path
        className="f-frame"
        d={[
          `M${x} ${y}h${w}v${h}h${-w}Z`,
          ...Array.from({ length: cols - 1 }, (_, i) => `M${x + (w / cols) * (i + 1)} ${y}v${h}`),
          ...Array.from({ length: rows - 1 }, (_, i) => `M${x} ${y + (h / rows) * (i + 1)}h${w}`),
        ].join("")}
      />
    </g>
  );
}

const uppers = {
  totalkids: (
    <>
      <path className="f-wall" d="M8 320V128h144v192Z" />
      <path className="f-dark" d="M80 62 0 132h160Z" />
      <path className="f-wall" d="M80 80 26 128h108Z" />
      <path className="f-line" d="M8 144h144M8 158h144M8 172h144M8 186h144" />
      <circle cx="80" cy="108" r="11" className="f-lit" />
      <path className="f-frame" d="M80 97v22M69 108h22M80 97a11 11 0 1 0 .1 0" />
      <Panes x={28} y={142} w={34} h={42} />
      <Panes x={98} y={142} w={34} h={42} />
    </>
  ),
  fullfragance: (
    <>
      <path className="f-wall" d="M8 320V62h22V46h22V30h56v16h22v16h22v258Z" />
      <path className="f-line" d="M30 62h100M52 46h56" />
      <Panes x={26} y={82} w={26} h={94} cols={1} rows={4} />
      <Panes x={67} y={66} w={26} h={110} cols={1} rows={5} />
      <Panes x={108} y={82} w={26} h={94} cols={1} rows={4} />
    </>
  ),
  vetconecta: (
    <>
      <path className="f-wall" d="M8 320V126h144v194Z" />
      <path className="f-dark" d="M2 116h156v12H2Z" />
      <Panes x={24} y={144} w={50} h={36} cols={3} rows={1} />
      <rect x="98" y="140" width="42" height="42" className="f-sign" />
      <path className="f-wall" d="M113 147h12v8h8v12h-8v8h-12v-8h-8v-12h8Z" />
    </>
  ),
  drones: (
    <>
      <path className="f-wall" d="M8 320V130l36-28v28l36-28v28l36-28v28l36-28v218Z" />
      <path className="f-line" d="M20 138v52M32 138v52M44 138v52M56 138v52M68 138v52M80 138v52M92 138v52M104 138v52M116 138v52M128 138v52M140 138v52" />
      <Panes x={30} y={146} w={100} h={26} cols={5} rows={1} />
      <g className="f-drone">
        <path className="f-frame" d="M58 58h44M66 58v-8M94 58v-8M56 49h20M84 49h20M74 74v10h12V74" />
        <rect x="70" y="54" width="20" height="13" rx="4" className="f-dark" />
        <rect x="72" y="82" width="16" height="12" className="f-crate" />
      </g>
    </>
  ),
  healup: (
    <>
      <path className="f-wall" d="M8 320V118q0-34 34-34h76q34 0 34 34v202Z" />
      <path className="f-line" d="M8 186h144" />
      <rect x="24" y="106" width="112" height="60" rx="18" className="f-lit" />
      <path className="f-frame" d="M42 106h76q18 0 18 18v24q0 18-18 18H42q-18 0-18-18v-24q0-18 18-18ZM61 106v60M99 106v60" />
    </>
  ),
  "stronger-fit": (
    <>
      <path className="f-wall" d="M8 320V52h144v268Z" />
      <path className="f-dark" d="M4 44h152v12H4ZM24 24h18v20H24Z" />
      <path className="f-line" d="M8 116h144M8 184h144" />
      <Panes x={22} y={66} w={116} h={42} cols={6} rows={2} />
      <Panes x={22} y={128} w={116} h={48} cols={6} rows={2} />
    </>
  ),
  barberiaapp: (
    <>
      <path className="f-wall" d="M8 320V108q36 0 42-22h60q6 22 42 22v212Z" />
      <path className="f-line" d="M8 124h144" />
      <Panes x={30} y={136} w={28} h={46} cols={1} />
      <Panes x={102} y={136} w={28} h={46} cols={1} />
      <g>
        <rect x="73" y="130" width="14" height="54" rx="7" fill="#fff" />
        <path d="m73 146 14-8v7l-14 8Zm0 15 14-8v7l-14 8Zm0 15 14-8v7l-14 8Z" fill="#c4322b" />
        <rect x="73" y="130" width="14" height="54" rx="7" className="f-outline" />
      </g>
    </>
  ),
  analizador: (
    <>
      <path className="f-wall" d="M8 320V132h44V72h56v60h44v188Z" />
      <path className="f-dark" d="M80 34 44 74h72ZM4 124h48v10H4ZM108 124h48v10h-48Z" />
      <circle cx="80" cy="100" r="16" className="f-lit" />
      <path className="f-frame" d="M80 84a16 16 0 1 0 .1 0M80 90v10l7 5" />
      <Panes x={20} y={146} w={26} h={36} />
      <Panes x={67} y={136} w={26} h={46} />
      <Panes x={114} y={146} w={26} h={36} />
    </>
  ),
};

const goods = {
  totalkids: <path d="M36 268v36M36 286h22v18M36 286l22 0M72 290h26M75 290v14M95 290v14" />,
  fullfragance: <path d="M30 304v-20h16v20ZM35 284v-7h6v7M54 304v-28h14v28ZM58 276v-7h6v7M76 304v-16h18v16ZM82 288v-7h6v7" />,
  vetconecta: <path d="M36 304v-20l-6-4 4-12 10 2 8 12h26l10-8-4 14v16M46 304v-10h28v10" />,
  drones: <path d="M26 304v-18h20v18ZM48 304v-18h20v18ZM70 304v-18h20v18ZM37 286v-16h20v16M36 286v6M58 286v6M80 286v6" />,
  healup: <path d="M46 272a5 5 0 1 0 .1 0M46 282l12 10 16-4M58 292l-8 12M66 304a12 12 0 1 1 24 0" />,
  "stronger-fit": <path d="M28 288h62M34 276v24M41 270v36M77 270v36M84 276v24" />,
  barberiaapp: <path d="M42 304h24M54 304v-10M40 294h28v-8H42l-4-20M68 286v-10M80 268h14v22H80Z" />,
  analizador: <path d="M24 264v38h68M28 270c12 40 28 40 40 0 6-10 14-6 20 6" />,
};

function Facade({ project }) {
  const { id, rubro, wall, sign, letter } = project;
  return (
    <svg className={`facade facade-${id}`} viewBox="0 0 160 320" style={{ "--wall": wall, "--sign": sign }}>
      {uppers[id]}
      <rect x="18" y="248" width="82" height="58" className="f-lit f-shop" />
      <g className="f-goods">{goods[id]}</g>
      <path className="f-frame" d="M18 248h82v58H18Z" />
      <path className="f-dark" d="M108 248h36v72h-36Z" />
      <rect x="113" y="254" width="26" height="34" className="f-lit" />
      <circle cx="114" cy="296" r="2.2" className="f-sign" />
      <path className="f-dark" d="M8 312h100v8H8Z" />
      <rect x="4" y="194" width="152" height="34" className="f-board" />
      <text
        x="80"
        y="219"
        textAnchor="middle"
        className="f-letters"
        style={{ fontStretch: `${Math.min(letter.wdth, 100)}%`, fontWeight: letter.wght }}
      >
        {rubro}
      </text>
      <g className="f-awning">
        {Array.from({ length: 8 }, (_, i) => (
          <path key={i} className={i % 2 ? "f-stripe-b" : "f-stripe-a"} d={`M${i * 20} 228h20v18a10 9 0 0 1-20 0Z`} />
        ))}
      </g>
    </svg>
  );
}

export default Facade;
