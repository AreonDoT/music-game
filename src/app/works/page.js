const tracks = [
  {
    title: "Harbor of Quiet Stars",
    project: "Narrative adventure",
    mood: "Reflective, slow build",
    bpm: "78 BPM",
    detail: "Piano-led theme with evolving pads for chapter transitions.",
  },
  {
    title: "Circuit Run",
    project: "Roguelike action",
    mood: "Urgent, rhythmic",
    bpm: "124 BPM",
    detail: "Punchy drums with synth stabs and syncopated bass.",
  },
  {
    title: "The Glass Warden",
    project: "Boss encounter",
    mood: "Grand, volatile",
    bpm: "140 BPM",
    detail: "Choral hits and brass swells with percussive impacts.",
  },
  {
    title: "Eclipse Trail",
    project: "Exploration loop",
    mood: "Expansive, calm",
    bpm: "92 BPM",
    detail: "Ambient textures, distant bells, and modular synth motion.",
  },
];

const systems = [
  {
    title: "Adaptive exploration",
    detail:
      "Three-layer system that crossfades between danger, discovery, and calm.",
  },
  {
    title: "Combat intensity",
    detail:
      "Stingers and percussion layers that track threat level in real time.",
  },
  {
    title: "Menu identity",
    detail:
      "Short loop suite for UI states and loading sequences.",
  },
];

export default function WorksPage() {
  return (
    <div className="flex flex-col gap-12">
      <section className="hero-panel">
        <p className="mono">Works and deliverables</p>
        <h1 className="mt-4 text-4xl md:text-5xl leading-tight">
          Score libraries, adaptive systems, and signature cues.
        </h1>
        <p className="section-lead mt-4 max-w-2xl">
          Each project is designed for implementation. I deliver stems, looping
          options, and middleware-ready exports that integrate smoothly with
          your pipeline.
        </p>
      </section>

      <section>
        <h2 className="section-title">Selected Cues</h2>
        <p className="section-lead max-w-2xl">
          A snapshot of themes and encounters across multiple genres.
        </p>
        <div className="grid-2 mt-6">
          {tracks.map((track) => (
            <div className="section-card" key={track.title}>
              <p className="mono">{track.project}</p>
              <h3 className="mt-3 text-xl">{track.title}</h3>
              <p className="section-lead mt-3">{track.detail}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <span className="chip">{track.mood}</span>
                <span className="chip">{track.bpm}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-title">Adaptive Systems</h2>
        <div className="grid-3 mt-6">
          {systems.map((system) => (
            <div className="section-card" key={system.title}>
              <h3 className="text-xl">{system.title}</h3>
              <p className="section-lead mt-3">{system.detail}</p>
              <p className="mono mt-6">Delivered with stems and loops</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-card">
        <h2 className="section-title">Delivery Checklist</h2>
        <div className="grid-3 mt-6">
          {[
            "48k WAV stems",
            "Loop-safe versions",
            "Short stingers",
            "Mix notes",
            "Middleware cues",
            "Trailer edit",
          ].map((item) => (
            <div className="pill-button" key={item}>
              {item}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
