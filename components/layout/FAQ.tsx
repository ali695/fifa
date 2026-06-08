import { faqs } from "@/lib/content";

export function FAQ() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-4 lg:grid-cols-3">
        {faqs.map((item) => (
          <article key={item.q} className="glass rounded-lg p-6">
            <h2 className="text-lg font-black text-white">{item.q}</h2>
            <p className="mt-3 text-sm leading-6 text-[#D9DEE8]">{item.a}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
