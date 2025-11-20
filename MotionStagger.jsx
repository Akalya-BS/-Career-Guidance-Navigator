import { motion } from "framer-motion";

export function MotionContainer({ children, stagger = 0.06 }) {
return (
<motion.div
initial="hidden"
animate="show"
variants={{
hidden: { opacity: 1 },
show: { opacity: 1, transition: { staggerChildren: stagger } },
}}
>
{children}
</motion.div>
);
}

export function MotionItem({ children }) {
return (
<motion.div
variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
transition={{ duration: 0.35, ease: "easeOut" }}
>
{children}
</motion.div>
);
}