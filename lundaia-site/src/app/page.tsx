import { couleurs } from "@/lib/data";

export default function Home() {
  return (
    <main className="section-padding">
      <div className="container-luxury">
        <span className="section-label">Session 01 · Fondations</span>

        <h1 className="display-xl mt-6 max-w-3xl">
          Lundaïa
          <span className="block italic text-terra">
            l&apos;atelier de la lumière.
          </span>
        </h1>

        <p className="mt-8 max-w-xl text-ink/75 text-lg leading-relaxed">
          Chaque bandana Lundaïa est un rituel. Une couleur, un chakra, une
          intention portée près de vous.
        </p>

        <div className="mt-12 flex flex-wrap gap-4">
          <button className="btn-primary">Composer mon bandana</button>
          <button className="btn-outline">Découvrir l&apos;univers</button>
        </div>

        <section className="mt-24">
          <p className="section-label">La palette</p>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-6">
            {couleurs.map((c) => (
              <div key={c.id} className="flex flex-col items-start gap-3">
                <div
                  className="h-20 w-full rounded-[2px] ring-1 ring-ink/5"
                  style={{ background: c.hex }}
                />
                <div>
                  <p className="font-label text-[10px] tracking-[0.2em] uppercase text-brown">
                    {c.chakra}
                  </p>
                  <p className="font-display text-xl leading-tight">
                    {c.nom}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
