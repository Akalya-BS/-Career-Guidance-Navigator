import React from "react";

export default function CountUp({ to = 1000, duration = 1000, suffix = "" }) {
const [value, setValue] = React.useState(0);

React.useEffect(() => {
let raf;
const start = performance.now();
function step(t) {
const p = Math.min((t - start) / duration, 1);
setValue(Math.round(p * to));
if (p < 1) raf = requestAnimationFrame(step);
}
raf = requestAnimationFrame(step);
return () => cancelAnimationFrame(raf);
}, [to, duration]);

return <>{value.toLocaleString()} {suffix}</>;
}