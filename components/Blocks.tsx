// Decorative isometric blocks echoing the BudgetBlocks mark (purely visual, not a product mockup).
const Cube = ({ x, y, c1, c2, c3, delay = 0 }: { x: number; y: number; c1: string; c2: string; c3: string; delay?: number }) => (
  <g className="fl" transform={`translate(${x} ${y})`} style={{ animationDelay: `${delay}s` }}>
    <polygon points="0,-34 59,0 0,34 -59,0" fill={c1} />
    <polygon points="-59,0 0,34 0,104 -59,70" fill={c2} />
    <polygon points="59,0 0,34 0,104 59,70" fill={c3} />
    <path d="M-59,0 L0,34 L59,0 M0,34 L0,104" fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
  </g>
);
export default function Blocks() {
  const G = ["#0a8a5c", "#07704a", "#055c3d"], B = ["#2a4a8a", "#1a3470", "#12264d"];
  return (
    <svg className="blocks" viewBox="0 0 460 520" aria-hidden="true">
      <Cube x={230} y={90} c1={G[0]} c2={G[1]} c3={G[2]} />
      <Cube x={130} y={170} c1={B[0]} c2={B[1]} c3={B[2]} delay={1} />
      <Cube x={330} y={170} c1={G[0]} c2={G[1]} c3={G[2]} delay={2} />
      <Cube x={230} y={250} c1={B[0]} c2={B[1]} c3={B[2]} delay={3} />
      <Cube x={130} y={330} c1={G[0]} c2={G[1]} c3={G[2]} delay={4} />
      <Cube x={330} y={330} c1={B[0]} c2={B[1]} c3={B[2]} delay={5} />
    </svg>
  );
}
