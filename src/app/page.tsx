'use client';

import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import Image from 'next/image';


export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null; // Avoid hydration mismatch
  }

  return (
    <div className="min-h-screen bg-stone-50 from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
      {/* Hero Section */}
      <section className="relative overflow-hidden h-screen bg-black">
          <div className="h-full flex flex-col justify-center items-center w-full">
            <div className="flex-1 flex justify-center items-center">
              <Image src="/NYB.svg" alt="Not your Business" width={1000} height={1000} />
            </div>
            <div className="pb-12 w-full px-12 flex flex-row justify-between items-center">
              <h2 className="text-white text-lg md:text-3xl font-league-gothic">
                *Designing, creating, and producing quality products and projects for the next paradigm of the social economy.
              </h2>
              <Image src="/emotes.svg" alt="NYB" width={150} height={150} />

            </div>
          </div>
      </section>


    </div>
  );
}