import { useSearchParams } from "react-router-dom";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import client from "../api/client";
import { Grid, Typography, Button, Paper, Chip, Stack, Skeleton } from "@mui/material";
import { motion } from "framer-motion";
function CourseCard({ c }) {
return (
<motion.div whileHover={{ scale: 1.02 }}>
<Paper variant="outlined" sx={{ p: 2, height: "100%" }}>
<Typography variant="h6">{c.title}</Typography>
<Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
{c.type?.toUpperCase()} • {c.durationMonths} months • {c.costRange}
</Typography>
<Stack direction="row" spacing={1} sx={{ mt: 1 }} flexWrap="wrap">
{(c.providers || []).slice(0, 3).map((p, i) => <Chip key={i} size="small" label={p} />)}
</Stack>
<Stack direction="row" spacing={1} sx={{ mt: 1 }} flexWrap="wrap">
{(c.outcomes || []).slice(0, 3).map((o, i) => <Chip key={i} size="small" variant="outlined" label={o} />)}
</Stack>
</Paper>
</motion.div>
);
}
export default function Explore() {
const [sp, setSp] = useSearchParams();
useEffect(() => { if (!sp.get("page")) { sp.set("page","1"); setSp(sp,{replace:true}); } }, []);
const params = Object.fromEntries([...sp.entries()]);
const { data, fetchNextPage, hasNextPage, isFetchingNextPage, status } = useInfiniteQuery({
queryKey: ["courses", params],
queryFn: ({ pageParam = 1 }) => client.get("/courses/search", { params: { ...params, page: pageParam, limit: 24 } }).then(r => r.data),
getNextPageParam: (last) => last.page < last.pages ? last.page + 1 : undefined,
});
const items = data?.pages.flatMap(p => p.items) || [];
const total = data?.pages?.[0]?.total || 0;
return (
<Stack spacing={2}>
<Typography variant="h5">Explore</Typography>
<Typography color="text.secondary">{total} results</Typography>
{status === "loading" ? (
<Grid container spacing={2}>{Array.from({ length: 6 }).map((_, i) => (
<Grid item xs={12} sm={6} md={4} key={i}><Skeleton variant="rounded" height={120} /></Grid>
))}</Grid>
) : (
<>
<Grid container spacing={2}>
{items.map(c => (
<Grid item xs={12} sm={6} md={4} key={c._id}><CourseCard c={c} /></Grid>
))}
</Grid>
{hasNextPage && (
<Stack alignItems="center" sx={{ my: 3 }}>
<Button variant="contained" onClick={() => fetchNextPage()} disabled={isFetchingNextPage}>
{isFetchingNextPage ? "Loading..." : "Load more"}
</Button>
</Stack>
)}
</>
)}
</Stack>
);
}