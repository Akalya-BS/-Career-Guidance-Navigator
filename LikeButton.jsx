import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { IconButton, Tooltip } from "@mui/material";
import useAppStore from "../store/useAppStore";
import useAuthGate from "../hooks/useAuthGate";

export default function LikeButton({ id, item }) {
const { likes, toggleLike } = useAppStore();
const liked = !!likes[id];
const gate = useAuthGate();

const onClick = () => gate(() => toggleLike(id, item));

return (
<Tooltip title={liked ? "Unlike" : "Like"}>
<IconButton color={liked ? "error" : "default"} onClick={onClick} size="small">
{liked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
</IconButton>
</Tooltip>
);
}