import { defineRouting } from "next-intl/routing";
import { locales } from "@/lib/locales";

export const routing = defineRouting({
  locales,
  defaultLocale: "en-us",
  localePrefix: "always",
});
