"use client";

import { motion, AnimatePresence } from "framer-motion";

export function GoalBurst({ show, team, score }: { show: boolean; team: string; score: string }) {
  return (
    <AnimatePresence>
      {show ? (
        <motion.div className="pointer-events-none fixed inset-0 z-[100] grid place-items-center bg-[#32FF8F]/12" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div initial={{ scale: 0.8, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: -20 }} className="text-center">
            <p className="text-7xl font-black text-white sm:text-9xl">GOOOOOAAAL!</p>
            <p className="mt-4 text-3xl font-black text-[#32FF8F]">{team}</p>
            <p className="mono mt-2 text-5xl font-black text-[#F5C542]">{score}</p>
          </motion.div>
          {Array.from({ length: 22 }).map((_, index) => <motion.span key={index} className="absolute h-1 w-24 rounded-full bg-[#F5C542]" style={{ top: `${(index * 37) % 100}%`, left: `${(index * 19) % 100}%` }} animate={{ x: [0, 140], opacity: [0, 1, 0] }} transition={{ duration: 1.2, repeat: Infinity, delay: index * 0.03 }} />)}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
