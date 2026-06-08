"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export function SimpleToolShell({ title, kicker, fields, resultLabel }: { title: string; kicker: string; fields: string[]; resultLabel: string }) {
  const [values, setValues] = useState(Object.fromEntries(fields.map((field) => [field, ""])));

  return (
    <div className="grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
      <div className="glass rounded-lg p-6">
        {fields.map((field) => <label key={field} className="mt-4 first:mt-0 grid gap-2 text-sm font-bold text-[#D9DEE8]">{field}<input className="Input" value={values[field]} onChange={(event) => setValues((current) => ({ ...current, [field]: event.target.value }))} /></label>)}
      </div>
      <motion.div key={JSON.stringify(values)} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="glass rounded-lg p-8">
        <p className="text-sm font-black uppercase tracking-[0.22em] text-[#32FF8F]">{kicker}</p>
        <h2 className="mt-4 text-4xl font-black text-white">{title}</h2>
        <p className="mt-5 rounded-lg border border-white/10 bg-white/6 p-5 text-[#D9DEE8]">{resultLabel}</p>
        <p className="mt-4 text-sm text-[#8E96A8]">Share/download output placeholder. Uses generic fan concepts only unless licensed assets are connected.</p>
      </motion.div>
    </div>
  );
}
