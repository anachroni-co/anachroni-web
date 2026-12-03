export const card = 'p-6 border rounded-2xl bg-gradient-to-br from-purple-900/30 to-purple-800/10 backdrop-blur-sm border-purple-500/20';

export const statusNote = 'mt-24 p-6 rounded-2xl border border-amber-500/30 bg-amber-900/10';

export const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay }
});
