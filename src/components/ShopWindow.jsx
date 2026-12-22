import { m as M } from "framer-motion";

function Shot({ shot, className }) {
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={shot.avif} sizes={shot.sizes} />
      <source type="image/webp" srcSet={shot.webp} sizes={shot.sizes} />
      <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async" />
    </picture>
  );
}

function Browser({ desktop, phone }) {
  return (
    <div className="w-browser">
      <Shot shot={desktop} className="screen" />
      <Shot shot={phone} className="handset" />
    </div>
  );
}

function Phones({ phones }) {
  return (
    <div className="w-phones">
      {phones.map((p) => <Shot key={p.alt} shot={p} className="handset" />)}
    </div>
  );
}

// Datos tomados de los mocks del proyecto.
function Vet() {
  return (
    <div className="w-mock" aria-hidden="true">
      <div className="mock-phone">
        <span>Hola de nuevo</span>
        <strong className="mock-h">Tus mascotas</strong>
        <div className="mock-tabs"><b>Rocky</b><span>Luna</span></div>
        <div className="mock-hero">
          <span>Próximo control</span>
          <strong>Rocky, 15 de octubre</strong>
          <span>Labrador retriever, 5 años</span>
        </div>
        <div className="mock-row"><strong>Amoxicilina 250 mg</strong><span>Luna, hoy a las 18:00</span></div>
        <div className="mock-bar"><i style={{ width: "40%" }} /></div>
      </div>
      <div className="mock-side">
        <ol className="mock-timeline">
          <li><strong>Vacuna</strong><span>Antirrábica anual</span></li>
          <li><strong>Control</strong><span>Peso 31 kg, sin observaciones</span></li>
          <li><strong>Tratamiento</strong><span>Antiinflamatorio por 7 días</span></li>
        </ol>
        <div className="mock-slots">
          <span>09:00</span><s>10:30</s><span>11:15</span><b>12:00</b><s>15:30</s><span>16:45</span>
        </div>
      </div>
    </div>
  );
}

function Heal() {
  return (
    <div className="w-mock" aria-hidden="true">
      <div className="mock-phone">
        <span>Hola, Benjamín</span>
        <strong className="mock-h">Tu entrenamiento</strong>
        <div className="mock-hero">
          <span>Semana actual</span>
          <strong>4 de 6 entrenamientos</strong>
          <div className="mock-bar"><i style={{ width: "67%" }} /></div>
        </div>
        <div className="mock-row"><strong>Press banca</strong><span>3 × 10 con 60 kg</span></div>
        <div className="mock-row"><strong>Sentadilla</strong><span>4 × 8 con 80 kg</span></div>
        <div className="mock-row"><strong>Remo con barra</strong><span>3 × 12 con 50 kg</span></div>
      </div>
      <svg className="mock-body" viewBox="0 0 200 300">
        <path className="body-shape" d="M100 14a22 22 0 0 1 10 41.600v8.400c22 2 38 12 42 34l12 66c2 10-12 13-15 3l-15-54-4 40 6 128c0 13-20 13-22 0l-14-92-14 92c-2 13-22 13-22 0l6-128-4-40-15 54c-3 10-17 7-15-3l12-66c4-22 20-32 42-34v-8.400A22 22 0 0 1 100 14Z" />
        <circle className="pain" cx="134" cy="82" r="13" />
        <circle className="pain pain-low" cx="115" cy="222" r="9" />
        <circle className="pain pain-low" cx="100" cy="146" r="9" />
      </svg>
      <div className="mock-side mock-side-heal">
        <div className="mock-row"><strong>Hombro, 3 de 10</strong><span>Registrado ayer</span></div>
        <div className="mock-row"><strong>5 días seguidos</strong><span>Logro conseguido</span></div>
        <div className="mock-row"><strong>10 entrenamientos</strong><span>Logro conseguido</span></div>
      </div>
    </div>
  );
}

// Red ilustrativa: el simulador genera nodos aleatorios dentro de Temuco.
const nodes = {
  A: [70, 230, "storage"], B: [170, 92, "client"], C: [270, 214, "recharge"], D: [372, 110, "client"],
  E: [452, 246, "client"], F: [540, 66, "recharge"], G: [630, 184, "client"], H: [318, 40, "storage"],
};
const edges = ["AB", "AC", "BD", "CD", "CE", "DF", "DE", "EG", "FG", "BH", "HF"];
const route = "ACEG";

function Drones() {
  return (
    <div className="w-drones" aria-hidden="true">
      <svg viewBox="0 0 700 300" className="map">
        <path className="map-river" d="M-10 292c120-30 190 6 300-6s210-30 420-4" />
        <path className="map-streets" d="M0 60 700 20M0 130l700-40M0 200l700-40M60 0l40 300M200 0l40 300M340 0l40 300M480 0l40 300M620 0l40 300" />
        {edges.map(([a, b]) => (
          <line key={a + b} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} className="map-edge" />
        ))}
        <M.path
          d={`M${[...route].map((k) => nodes[k].slice(0, 2).join(" ")).join("L")}`}
          className="map-route"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 1.8, ease: "easeInOut", delay: 0.3 }}
          viewport={{ once: true, amount: 0.6 }}
        />
        {Object.entries(nodes).map(([k, [x, y, role]]) => (
          <g key={k} className={`node ${role}`}>
            {role === "storage" && <rect x={x - 13} y={y - 13} width="26" height="26" />}
            {role === "recharge" && <path d={`M${x} ${y - 17}l17 17-17 17-17-17Z`} />}
            {role === "client" && <circle cx={x} cy={y} r="13" />}
            <text x={x} y={y + 5}>{k}</text>
          </g>
        ))}
      </svg>
      <ul className="map-key">
        <li><svg viewBox="0 0 20 20" className="node storage"><rect x="3" y="3" width="14" height="14" /></svg>Almacén</li>
        <li><svg viewBox="0 0 20 20" className="node recharge"><path d="m10 1 9 9-9 9-9-9Z" /></svg>Recarga</li>
        <li><svg viewBox="0 0 20 20" className="node client"><circle cx="10" cy="10" r="8" /></svg>Cliente</li>
        <li className="map-battery">Batería al llegar a G <b>19 de 50</b></li>
      </ul>
    </div>
  );
}

function Board() {
  return (
    <svg className="w-board" viewBox="0 0 480 251" aria-hidden="true">
      <path className="board-grid" d="M40 20v212M80 20v212M120 20v212M160 20v212M200 20v212M240 20v212M20 36h240M20 76h240M20 116h240M20 156h240M20 196h240" />
      <path className="board-axis" d="M20 116h240M140 20v212" />
      <path className="board-curve" d="M52 21C90 163 116 196 140 196s50-33 88-175" />
      <circle cx="82" cy="116" r="5" /><circle cx="198" cy="116" r="5" />
      <text x="290" y="70" className="board-f">f(x) = x² − 4</text>
      <text x="290" y="116">Dominio: ℝ</text>
      <text x="290" y="146">Recorrido: [−4, ∞)</text>
      <text x="290" y="176">Corta en x = −2 y x = 2</text>
    </svg>
  );
}

const illustrated = { vet: Vet, heal: Heal, drones: Drones, board: Board };

function ShopWindow({ window: w }) {
  const Drawing = illustrated[w.type];
  return (
    <figure className={`window window-${w.type}`}>
      {w.type === "browser" && <Browser {...w} />}
      {w.type === "phones" && <Phones phones={w.phones} />}
      {w.type === "shot" && <Shot shot={w.shot} className="screen" />}
      {Drawing && <Drawing />}
      {Drawing && <figcaption>Ilustración con datos de ejemplo</figcaption>}
    </figure>
  );
}

export default ShopWindow;
