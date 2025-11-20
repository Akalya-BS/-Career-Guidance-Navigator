import { Stack, Typography, Button } from "@mui/material";
import AnimatedPaper from "./AnimatedPaper";
import { Link } from "react-router-dom";

export default function CategoryCard({ icon, title, subtitle, to }) {
const Icon = icon;
return (
<AnimatedPaper sx={{ p: 2.5, height: "100%" }}>
<Stack spacing={1.2}>
<Stack direction="row" spacing={1.2} alignItems="center">
<Icon sx={{ color: "primary.main" }} />
<Typography variant="h6">{title}</Typography>
</Stack>
<Typography variant="body2" color="text.secondary">{subtitle}</Typography>
<Button
component={Link}
to={to}
variant="contained"
size="small"
sx={{ alignSelf: "flex-start", mt: 0.5 }}
>
Explore
</Button>
</Stack>
</AnimatedPaper>
);
}