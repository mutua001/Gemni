/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    setIsSubmitted(true);
    setEmail('');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#E0F7FA] relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-white/30 rounded-full blur-3xl" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-white/30 rounded-full blur-3xl" />

      <main className="relative z-10 max-w-3xl w-full px-6 py-12 text-center">
        {/* Icon */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto w-20 h-20 bg-brand-gradient rounded-3xl flex items-center justify-center mb-10 shadow-lg shadow-cyan-500/20"
        >
          <Mail className="text-white w-10 h-10" />
        </motion.div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h1 className="text-5xl md:text-7xl font-extrabold text-[#1A1A1A] leading-tight mb-4">
            Anything Amazing <br />
            <span className="text-gradient">Is Coming Soon</span>
          </h1>
        </motion.div>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-600 max-w-xl mx-auto mb-12 leading-relaxed"
        >
          We're crafting an exceptional experience just for you. Join our waitlist to be the first to know when we launch.
        </motion.p>

        {/* Signup Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-md mx-auto"
        >
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3 bg-white p-2 rounded-3xl shadow-2xl shadow-cyan-900/5 ring-1 ring-black/5"
              >
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-6 py-4 bg-transparent outline-none text-slate-800 placeholder:text-slate-400 text-lg"
                />
                <button
                  type="submit"
                  disabled={isLoading}
                  className="bg-brand-gradient text-white font-bold px-8 py-4 rounded-2xl hover:opacity-90 transition-all active:scale-95 disabled:opacity-70 shadow-lg shadow-cyan-500/30 whitespace-nowrap"
                >
                  {isLoading ? 'Joining...' : 'Notify Me'}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white p-6 rounded-3xl shadow-xl flex items-center justify-center gap-3 text-[#00B4D8]"
              >
                <CheckCircle2 className="w-6 h-6" />
                <span className="font-bold text-lg">You're on the list!</span>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="ml-4 text-sm text-slate-400 hover:text-slate-600 underline"
                >
                  Back
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 text-slate-500 text-sm font-medium"
        >
          No spam, ever. Unsubscribe at any time.
        </motion.p>
      </main>
    </div>
  );
}
