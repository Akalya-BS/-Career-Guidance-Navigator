import { motion } from "framer-motion";

export default function AnimatedGradient() {
const common = {
style: {
position: "absolute",
borderRadius: "50%",
filter: "blur(60px)",
opacity: 0.35,
},
transition: { duration: 12, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" },
};

return (
<>
<motion.div
initial={{ x: -80, y: -40 }}
animate={{ x: 60, y: 40 }}
{...common}
style={{
...common.style,
width: 260,
height: 260,
background: "radial-gradient(closest-side, #5B61F6, transparent)",
top: -40,
left: -60,
}}
/>
<motion.div
initial={{ x: 100, y: 30 }}
animate={{ x: -70, y: 20 }}
{...common}
style={{
...common.style,
width: 220,
height: 220,
background: "radial-gradient(closest-side, #22C55E, transparent)",
right: -40,
top: -10,
}}
/>
<motion.div
initial={{ x: 0, y: 80 }}
animate={{ x: 40, y: -40 }}
{...common}
style={{
...common.style,
width: 260,
height: 260,
background: "radial-gradient(closest-side, #F59E0B, transparent)",
left: "35%",
top: 60,
}}
/>
</>
);
}