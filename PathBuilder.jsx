import { Paper, Stack, Typography, IconButton, Checkbox, Divider } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import useAppStore from "../store/useAppStore";
import DownloadPathButton from "./DownloadPathProButton";
import React from "react";
export default function PathBuilder() {
const { path, markDone, removeFromPath, clearPath } = useAppStore();
const ref = React.useRef(null);
const totalMonths = path.reduce((a,b)=>a+(b.durationMonths||0),0);

return (
<Stack spacing={2}>
<Stack direction="row" justifyContent="space-between" alignItems="center">
<Typography variant="h6">My Path</Typography>
<Stack direction="row" spacing={1}>
<DownloadPathButton targetRef={ref} />
</Stack>
</Stack>
<Paper variant="outlined" sx={{ p: 2 }} ref={ref}>
<Typography variant="body2" color="text.secondary">Total duration: {totalMonths} months</Typography>
<Divider sx={{ my: 1 }} />
<Stack spacing={1}>
{path.length === 0 && <Typography color="text.secondary">No items yet. Add courses to build your path.</Typography>}
{path.map(p => (
<Stack key={p.id} direction="row" alignItems="center" justifyContent="space-between">
<Stack direction="row" alignItems="center" spacing={1}>
<Checkbox checked={!!p.done} onChange={(e)=>markDone(p.id, e.target.checked)} />
<Typography>{p.title}</Typography>
<Typography variant="body2" color="text.secondary">• {p.durationMonths} months</Typography>
</Stack>
<IconButton onClick={()=>removeFromPath(p.id)} size="small"><DeleteIcon /></IconButton>
</Stack>
))}
</Stack>
</Paper>
{path.length > 0 && (
<Typography variant="body2" sx={{ cursor: "pointer", color: "error.main" }} onClick={clearPath}>
Clear all
</Typography>
)}
</Stack>
);
}