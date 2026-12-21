import { createFileRoute } from "@tanstack/react-router";
import { QubitDemo } from "@/components/qubit-demo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Quantum Computing & Quantum Memory: Role of Qubits" },
      {
        name: "description",
        content:
          "Quantum numbers, qubits, quantum memory and their applications in next-generation computing.",
      },
      { property: "og:title", content: "Quantum Computing & Quantum Memory: Role of Qubits" },
      {
        property: "og:description",
        content: "A chemistry presentation on qubits and next-generation computing.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
          <a href="#top" className="font-display font-bold tracking-tight">
            {"Qubits"}
            <span className="text-primary">{"."}</span>
          </a>
          <nav className="hidden gap-6 text-sm md:flex">
            <a
              href="#principles"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {"Principles"}
            </a>
            <a
              href="#numbers"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {"Quantum Numbers"}
            </a>
            <a
              href="#qubits"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {"Qubits"}
            </a>
            <a
              href="#memory"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {"Memory"}
            </a>
            <a
              href="#applications"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {"Applications"}
            </a>
          </nav>
        </div>
      </header>
      <section id="top" className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"></div>
        <div className="relative mx-auto grid max-w-5xl items-center gap-12 px-5 pb-24 pt-16 md:grid-cols-[1.3fr_1fr] md:pt-28">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary"></span>
              {" Chemistry Presentation"}
            </p>
            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
              {"Quantum Computing & "}
              <span className="text-primary">{"Quantum Memory"}</span>
            </h1>
            <p className="mt-5 max-w-md text-lg text-muted-foreground">
              {"The role of qubits in next-generation computing."}
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-sm">
              <a
                href="#principles"
                className="rounded-md bg-primary px-5 py-2.5 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                {"Begin"}
              </a>
              <a
                href="#qubits"
                className="rounded-md border px-5 py-2.5 transition-colors hover:border-primary/60"
              >
                {"Try a qubit"}
              </a>
            </div>
            <p className="mt-12 text-sm text-muted-foreground">
              {"Presented by "}
              <span className="text-foreground">{"Porko P S"}</span>
            </p>
          </div>
          <div className="relative mx-auto h-56 w-56 md:h-72 md:w-72" aria-hidden="true">
            <div className="absolute inset-0" style={{ transform: "rotate(0deg)" }}>
              <div
                className="h-full w-full rounded-[50%] border animate-orbit border-primary/30"
                style={{ transform: "scaleY(0.35)" }}
              >
                <span className="absolute -top-1 left-1/2 h-2 w-2 rounded-full bg-primary"></span>
              </div>
            </div>
            <div className="absolute inset-0" style={{ transform: "rotate(60deg)" }}>
              <div
                className="h-full w-full rounded-[50%] border animate-orbit-slow border-accent/40"
                style={{ transform: "scaleY(0.35)" }}
              >
                <span className="absolute -top-1 left-1/2 h-2 w-2 rounded-full bg-accent"></span>
              </div>
            </div>
            <div className="absolute inset-0" style={{ transform: "rotate(120deg)" }}>
              <div
                className="h-full w-full rounded-[50%] border animate-orbit border-primary/30"
                style={{ transform: "scaleY(0.35)" }}
              >
                <span className="absolute -top-1 left-1/2 h-2 w-2 rounded-full bg-primary"></span>
              </div>
            </div>
            <div className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_40px] shadow-primary/60"></div>
          </div>
        </div>
      </section>
      <section
        id="principles"
        className="mx-auto max-w-5xl scroll-mt-16 border-t px-5 py-20 md:py-24"
      >
        <div className="grid gap-6 md:grid-cols-[180px_1fr]">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <span className="text-primary">{"01"}</span>
            {"  "}
            {"principles"}
          </p>
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              {"Basics of Quantum Chemistry"}
            </h2>
            <p className="mt-3 max-w-xl text-muted-foreground">
              {"At atomic scale, matter follows rules very different from everyday life."}
            </p>
            <div className="mt-10">
              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-lg border bg-card p-6 transition-colors hover:border-primary/50">
                  <h3 className="font-display text-lg font-bold">{"Wave + Particle"}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {
                      "Electrons act like both particles and waves. We can only say where they are likely to be."
                    }
                  </p>
                </div>
                <div className="rounded-lg border bg-card p-6 transition-colors hover:border-primary/50">
                  <h3 className="font-display text-lg font-bold">{"Fixed Energy Levels"}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {
                      "Electrons sit only at certain energy levels and jump between them by absorbing or emitting light."
                    }
                  </p>
                </div>
                <div className="rounded-lg border bg-card p-6 transition-colors hover:border-primary/50">
                  <h3 className="font-display text-lg font-bold">{"Superposition"}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {
                      "A particle can be in more than one state at once until it is measured. This is the key idea behind qubits."
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="numbers" className="mx-auto max-w-5xl scroll-mt-16 border-t px-5 py-20 md:py-24">
        <div className="grid gap-6 md:grid-cols-[180px_1fr]">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <span className="text-primary">{"02"}</span>
            {"  "}
            {"numbers"}
          </p>
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              {"Quantum Numbers"}
            </h2>
            <p className="mt-3 max-w-xl text-muted-foreground">
              {"Four numbers fully describe every electron in an atom."}
            </p>
            <div className="mt-10">
              <div className="divide-y rounded-lg border bg-card">
                <div className="grid grid-cols-[56px_1fr] items-center gap-x-4 gap-y-1 px-5 py-4 md:grid-cols-[64px_140px_110px_1fr]">
                  <span className="row-span-2 font-display text-2xl font-bold text-primary md:row-span-1">
                    {"n"}
                  </span>
                  <span className="font-semibold">{"Principal"}</span>
                  <span className="hidden font-mono text-sm text-muted-foreground md:block">
                    {"1, 2, 3 …"}
                  </span>
                  <span className="text-sm text-muted-foreground">{"Shell / energy level"}</span>
                </div>
                <div className="grid grid-cols-[56px_1fr] items-center gap-x-4 gap-y-1 px-5 py-4 md:grid-cols-[64px_140px_110px_1fr]">
                  <span className="row-span-2 font-display text-2xl font-bold text-primary md:row-span-1">
                    {"l"}
                  </span>
                  <span className="font-semibold">{"Azimuthal"}</span>
                  <span className="hidden font-mono text-sm text-muted-foreground md:block">
                    {"0 … n−1"}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {"Orbital shape (s, p, d, f)"}
                  </span>
                </div>
                <div className="grid grid-cols-[56px_1fr] items-center gap-x-4 gap-y-1 px-5 py-4 md:grid-cols-[64px_140px_110px_1fr]">
                  <span className="row-span-2 font-display text-2xl font-bold text-primary md:row-span-1">
                    {"mₗ"}
                  </span>
                  <span className="font-semibold">{"Magnetic"}</span>
                  <span className="hidden font-mono text-sm text-muted-foreground md:block">
                    {"−l … +l"}
                  </span>
                  <span className="text-sm text-muted-foreground">{"Orbital direction"}</span>
                </div>
                <div className="grid grid-cols-[56px_1fr] items-center gap-x-4 gap-y-1 px-5 py-4 md:grid-cols-[64px_140px_110px_1fr]">
                  <span className="row-span-2 font-display text-2xl font-bold text-primary md:row-span-1">
                    {"mₛ"}
                  </span>
                  <span className="font-semibold">{"Spin"}</span>
                  <span className="hidden font-mono text-sm text-muted-foreground md:block">
                    {"+½, −½"}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {"Up or down: two states, like a qubit"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="qubits" className="mx-auto max-w-5xl scroll-mt-16 border-t px-5 py-20 md:py-24">
        <div className="grid gap-6 md:grid-cols-[180px_1fr]">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <span className="text-primary">{"03"}</span>
            {"  "}
            {"qubits"}
          </p>
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              {"Qubits"}
            </h2>
            <p className="mt-3 max-w-xl text-muted-foreground">
              {"A bit is 0 or 1. A qubit can be both at the same time."}
            </p>
            <div className="mt-10">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="grid gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-lg border bg-card p-5">
                      <p className="text-xs text-muted-foreground">{"Classical bit"}</p>
                      <p className="mt-2 font-mono text-2xl font-bold">{"0 or 1"}</p>
                    </div>
                    <div className="rounded-lg border border-primary/40 bg-card p-5">
                      <p className="text-xs text-primary">{"Qubit"}</p>
                      <p className="mt-2 font-mono text-2xl font-bold">{"0 and 1"}</p>
                    </div>
                  </div>
                  <div className="rounded-lg border bg-card p-6 transition-colors hover:border-primary/50">
                    <h3 className="font-display text-lg font-bold">{"Superposition"}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {"More qubits means exponentially more states handled at once."}
                    </p>
                  </div>
                  <div className="rounded-lg border bg-card p-6 transition-colors hover:border-primary/50">
                    <h3 className="font-display text-lg font-bold">{"Entanglement"}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {"Two qubits can be linked, so measuring one tells you the other."}
                    </p>
                  </div>
                </div>
                <QubitDemo />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="memory" className="mx-auto max-w-5xl scroll-mt-16 border-t px-5 py-20 md:py-24">
        <div className="grid gap-6 md:grid-cols-[180px_1fr]">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <span className="text-primary">{"04"}</span>
            {"  "}
            {"memory"}
          </p>
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              {"Quantum Memory"}
            </h2>
            <p className="mt-3 max-w-xl text-muted-foreground">
              {"Storing a qubit without destroying it."}
            </p>
            <div className="mt-10">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-lg border bg-card p-6 transition-colors hover:border-primary/50">
                  <h3 className="font-display text-lg font-bold">{"What it is"}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {
                      "Memory that stores a qubit's state and returns it later intact, like RAM for quantum computers."
                    }
                  </p>
                </div>
                <div className="rounded-lg border bg-card p-6 transition-colors hover:border-primary/50">
                  <h3 className="font-display text-lg font-bold">{"The challenge"}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {
                      "Qubit states are fragile and fade quickly (decoherence), so they are kept very cold and isolated."
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        id="applications"
        className="mx-auto max-w-5xl scroll-mt-16 border-t px-5 py-20 md:py-24"
      >
        <div className="grid gap-6 md:grid-cols-[180px_1fr]">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <span className="text-primary">{"05"}</span>
            {"  "}
            {"applications"}
          </p>
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              {"Applications"}
            </h2>
            <div className="mt-10">
              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-lg border bg-card p-6 transition-colors hover:border-primary/50">
                  <h3 className="font-display text-lg font-bold">{"Cryptography"}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {
                      "Can break today's codes, and also enables secure messaging where any spying is detected."
                    }
                  </p>
                </div>
                <div className="rounded-lg border bg-card p-6 transition-colors hover:border-primary/50">
                  <h3 className="font-display text-lg font-bold">{"Optimization"}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {
                      "Finds the best routes, schedules and plans by exploring many options at once."
                    }
                  </p>
                </div>
                <div className="rounded-lg border bg-card p-6 transition-colors hover:border-primary/50">
                  <h3 className="font-display text-lg font-bold">{"Complex computation"}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {
                      "Simulates molecules for new medicines and materials, too hard for normal computers."
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="border-t">
        <div className="mx-auto max-w-5xl px-5 py-20 text-center md:py-28">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            {"Thank you"}
          </h2>
          <p className="mx-auto mt-4 max-w-md text-muted-foreground">
            {"Qubits are the foundation of next-generation computing. Questions welcome."}
          </p>
        </div>
      </section>
      <footer className="border-t py-6 text-center text-xs text-muted-foreground">
        {"Porko P S · Chemistry, 2026"}
      </footer>
    </div>
  );
}
