import type { ReactNode } from "react";

export function PageHero({
  kicker,
  title,
  children,
  action,
}: {
  kicker: string;
  title: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <section className="stadium-bg relative overflow-hidden border-b border-white/10">
      <div className="pitch-lines absolute inset-0 opacity-40" />
      <div className="absolute left-1/2 top-0 h-64 w-[42rem] -translate-x-1/2 rounded-full bg-[#2F80FF]/18 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-sm font-black uppercase tracking-[0.28em] text-[#32FF8F]">{kicker}</p>
        <div className="mt-4 grid gap-6 lg:grid-cols-[1.1fr_.7fr] lg:items-end">
          <div>
            <h1 className="max-w-4xl text-balance text-4xl font-black leading-tight text-white sm:text-6xl">
              {title}
            </h1>
            <div className="mt-5 max-w-3xl text-lg leading-8 text-[#D9DEE8]">{children}</div>
          </div>
          {action ? <div className="lg:justify-self-end">{action}</div> : null}
        </div>
      </div>
    </section>
  );
}
