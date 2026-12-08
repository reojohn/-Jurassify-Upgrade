import { Link } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';

interface AuthModalProps { isOpen: boolean; onClose: () => void; onLoginSuccess?: (name: string) => void }
export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
    return <AnimatePresence>{isOpen && (
        <motion.div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/70 p-4" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={onClose}>
            <div role="dialog" aria-modal="true" aria-label="Join Jurassify" className="w-full max-w-md rounded-2xl border-2 border-yellow-500 bg-gray-900 p-8 text-white shadow-2xl" onClick={e => e.stopPropagation()}>
                <h2 className="mb-4 text-center text-3xl font-extrabold text-yellow-400">Join Jurassify</h2>
                <p className="mb-6 text-center text-gray-300">Sign in or create an account to save your discoveries.</p>
                <Link href="/login" className="mb-3 block rounded-lg bg-green-600 p-3 text-center font-bold" onClick={onClose}>Log in</Link>
                <Link href="/register" className="block rounded-lg border border-yellow-500 p-3 text-center font-bold" onClick={onClose}>Create an account</Link>
                <button type="button" onClick={onClose} className="mt-5 w-full text-gray-300 underline">Close</button>
            </div>
        </motion.div>
    )}</AnimatePresence>;
}
