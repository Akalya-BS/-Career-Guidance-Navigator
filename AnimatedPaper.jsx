import { Paper } from "@mui/material";
import { motion } from "framer-motion";

const MotionPaper = motion(Paper);

export default function AnimatedPaper({ children, sx, ...rest }) {
return (
<MotionPaper
elevation={0}
variant="outlined"
whileHover={{ scale: 1.02 }}
whileTap={{ scale: 0.995 }}
transition={{ type: "spring", stiffness: 260, damping: 20 }}
sx={{
p: 3,
borderColor: "#1f2937",
background:
"linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))",
boxShadow: "0 0 0 rgba(0,0,0,0)",
"&:hover": {
boxShadow:
"0 12px 30px rgba(0,0,0,0.35), 0 0 0 1px rgba(91,97,246,0.25) inset",
},
willChange: "transform",
...sx,
}}
{...rest}
>
{children}
</MotionPaper>
);
}