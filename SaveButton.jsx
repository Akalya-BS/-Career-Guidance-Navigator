import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import { IconButton, Tooltip } from "@mui/material";
import useAppStore from "../store/useAppStore";
import useAuthGate from "../hooks/useAuthGate";

export default function SaveButton({ id, item }) {
const { saves, toggleSave } = useAppStore();
const saved = !!saves[id];
const gate = useAuthGate();

const onClick = () => gate(() => toggleSave(id, item));

return (
<Tooltip title={saved ? "Unsave" : "Save"}>
<IconButton color={saved ? "primary" : "default"} onClick={onClick} size="small">
{saved ? <BookmarkIcon /> : <BookmarkBorderIcon />}
</IconButton>
</Tooltip>
);
}