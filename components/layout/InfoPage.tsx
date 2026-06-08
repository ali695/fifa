import { PageHero } from "./PageHero";
import { FAQ } from "./FAQ";

export function InfoPage({ title, kicker, body, form = false }: { title: string; kicker: string; body: string; form?: boolean }) {
  return (
    <>
      <PageHero kicker={kicker} title={title}><p>{body}</p></PageHero>
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="glass rounded-lg p-8">
          <h2 className="text-2xl font-black text-white">Independent sports fan platform</h2>
          <p className="mt-4 leading-7 text-[#D9DEE8]">{body}</p>
          <p className="mt-4 rounded-lg border border-[#F5C542]/25 bg-[#F5C542]/10 p-4 text-sm text-[#F8E2A0]">
            Sports Pulse Arena is an independent sports fan platform. It is not affiliated with FIFA, ICC, NHL, UEFA, national teams, clubs, leagues, broadcasters or tournament organizers.
          </p>
          {form ? (
            <div className="mt-6 grid gap-3">
              <input className="Input" placeholder="Name" />
              <input className="Input" placeholder="Email" />
              <textarea className="Input min-h-32" placeholder="Message" />
              <button className="rounded-full bg-[#32FF8F] px-5 py-3 font-black text-[#05070D]">Send message</button>
            </div>
          ) : null}
        </div>
      </section>
      <FAQ />
    </>
  );
}
