import { motion } from 'framer-motion';

export default function ExtensionShell({ children, title }: { children: React.ReactNode; title: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-surface-container-high flex justify-center items-start py-lg px-md">
      <motion.main
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
        className="w-full max-w-[380px] bg-surface border border-outline-variant rounded-md overflow-hidden flex flex-col shadow-lg"
      >
        {title}
        {children}
      </motion.main>
    </div>
  );
}
