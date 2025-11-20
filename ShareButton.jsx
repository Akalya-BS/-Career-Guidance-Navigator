import ShareIcon from "@mui/icons-material/Share";
import { IconButton, Tooltip } from "@mui/material";
import useAppStore from "../store/useAppStore";
import useAuthGate from "../hooks/useAuthGate";

export default function ShareButton({ id, title, url }) {
const { addShare } = useAppStore();
const gate = useAuthGate();

const shareNow = async () => {
const link = url || window.location.href;
try {
if (navigator.share) {
await navigator.share({ title, url: link });
} else {
await navigator.clipboard.writeText(link);
alert("Link copied to clipboard");
}
addShare({ id, title, url: link });
} catch {}
};

const onClick = () => gate(shareNow);

return (
<Tooltip title="Share">
<IconButton onClick={onClick} size="small"><ShareIcon /></IconButton>
</Tooltip>
);
}