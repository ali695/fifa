import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/lib/locales";
import type { Article } from "@/lib/mockData";
import { localizedPath } from "@/lib/content";

export function ArticleCard({ article, locale, featured = false }: { article: Article; locale: Locale; featured?: boolean }) {
  return (
    <Link href={localizedPath(locale, `/news/${article.slug}`)} className={`glass group block rounded-lg p-6 transition hover:-translate-y-1 hover:border-[#F5C542]/50 ${featured ? "lg:col-span-2" : ""}`}>
      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-full bg-[#F5C542]/15 px-3 py-1 text-xs font-black uppercase tracking-[0.16em] text-[#F5C542]">{article.category}</span>
        <span className="mono text-xs text-[#8E96A8]">{article.readTime}</span>
      </div>
      <h2 className={`mt-5 text-balance font-black text-white ${featured ? "text-3xl" : "text-xl"}`}>{article.title}</h2>
      <p className="mt-3 text-sm leading-6 text-[#D9DEE8]">{article.excerpt}</p>
      <div className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#32FF8F]">
        Read story <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
