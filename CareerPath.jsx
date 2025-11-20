import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Grid, Stack, Typography, TextField, MenuItem, Select, FormControl, InputLabel, Skeleton } from "@mui/material";
import client from "../api/client";
import CourseCard from "../components/CourseCard";
import PathBuilder from "../components/PathBuilder";
import MotionPage from "../components/MotionPage";
import { MotionContainer, MotionItem } from "../components/MotionStagger";
const STAGES = ["10th","12th","diploma","graduate"];

export default function CareerPath() {
const [sp, setSp] = useSearchParams();
const [q, setQ] = useState(sp.get("q") || "");
const stage = sp.get("stage") || "10th";

useEffect(() => {
const t = setTimeout(() => { if (q) sp.set("q", q); else sp.delete("q"); setSp(sp, { replace: true }); }, 300);
return () => clearTimeout(t);
}, [q]);

const { data, isLoading } = useQuery({
queryKey: ["courses-stage", stage, q],
queryFn: () =>
client.get("/courses/search", { params: { stage, q, sort: "popularity", limit: 24 } }).then(r => r.data),
});

const items = data?.items || [];
const total = data?.total || 0;

return (
<MotionPage>
<Stack direction={{ xs: "column", lg: "row" }} spacing={2}>
<Stack flex={1} spacing={2}>
<Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
<FormControl size="small" sx={{ minWidth: 160 }}>
<InputLabel>Stage</InputLabel>
<Select
label="Stage"
value={stage}
onChange={(e)=>{ sp.set("stage", e.target.value); setSp(sp, { replace: true }); }}
>
{STAGES.map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
</Select>
</FormControl>
<TextField size="small" label="Search" value={q} onChange={(e)=>setQ(e.target.value)} sx={{ minWidth: 220 }} />
<Typography sx={{ ml: "auto" }} variant="body2" color="text.secondary">{total} results</Typography>
</Stack>

    {isLoading ? (
      <Grid container spacing={2}>
        {Array.from({ length: 6 }).map((_, i) => (
          <Grid item xs={12} sm={6} md={4} key={i}><Skeleton variant="rounded" height={140} /></Grid>
        ))}
      </Grid>
    ) : (
      <MotionContainer>
<Grid container spacing={2}>
{items.map((c) => (
<Grid item xs={12} sm={6} md={4} key={c._id}>
<MotionItem>
<CourseCard c={c} />
</MotionItem>
</Grid>
))}
</Grid>
</MotionContainer>
)}
</Stack>
<Stack sx={{ width: { xs: "100%", lg: 360 } }}>
<PathBuilder />
</Stack>
</Stack>
</MotionPage>
);
}