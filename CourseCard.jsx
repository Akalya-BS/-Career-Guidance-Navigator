import React from "react";
import { Stack, Typography, Chip, Button } from "@mui/material";
import AnimatedPaper from "./AnimatedPaper";
import LikeButton from "./LikeButton";
import SaveButton from "./SaveButton";
import ShareButton from "./ShareButton";
import useAppStore from "../store/useAppStore";
import useAuthGate from "../hooks/useAuthGate";

export default function CourseCard({ c }) {
const { addToPath } = useAppStore();
const gate = useAuthGate();

if (!c) return null;

// Minimal item to store/track
const item = {
id: c._id,
title: c.title,
durationMonths: c.durationMonths,
type: c.type,
};

const typeText = (c.type || "").toUpperCase();
const durationText = (typeof c.durationMonths === "number") ? (c.durationMonths + " months") : "";
const costText = c.costRange ? c.costRange : "";

return (
<AnimatedPaper>
{/* Header: title + quick actions */}
<Stack direction="row" justifyContent="space-between" alignItems="flex-start">
<Typography variant="h6" sx={{ pr: 1, lineHeight: 1.25 }}>
{c.title}
</Typography>
<Stack direction="row" spacing={0.5}>
<LikeButton id={c._id} item={item} />
<SaveButton id={c._id} item={item} />
<ShareButton id={c._id} title={c.title} />
</Stack>
</Stack>

  {/* Meta info */}
  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
    {typeText}
    {durationText ? " • " + durationText : ""}
    {costText ? " • " + costText : ""}
  </Typography>

  {/* Providers */}
  {Array.isArray(c.providers) && c.providers.length > 0 && (
    <Stack direction="row" spacing={1} sx={{ mt: 1 }} flexWrap="wrap">
      {c.providers.slice(0, 3).map((p, i) => (
        <Chip key={i} size="small" label={p} />
      ))}
    </Stack>
  )}

  {/* Outcomes */}
  {Array.isArray(c.outcomes) && c.outcomes.length > 0 && (
    <Stack direction="row" spacing={1} sx={{ mt: 1 }} flexWrap="wrap">
      {c.outcomes.slice(0, 3).map((o, i) => (
        <Chip key={i} size="small" variant="outlined" label={o} />
      ))}
    </Stack>
  )}

  {/* Actions */}
  <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
    <Button
      size="small"
      variant="contained"
      onClick={() => gate(() => addToPath(item))}
    >
      Add to My Path
    </Button>
  </Stack>
</AnimatedPaper>
);
}