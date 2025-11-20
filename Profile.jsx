import React from "react";
import {
Grid,
Paper,
Stack,
Typography,
TextField,
Button,
Divider,
Avatar,
} from "@mui/material";
import useAppStore from "../store/useAppStore";
import DownloadPathProButton from "../components/DownloadPathProButton";

function SavedSection() {
var store = useAppStore();
var saves = store.saves || {};
var items = Object.values(saves);

return (
<Paper variant="outlined" sx={{ p: 3 }}>
<Typography variant="h6" sx={{ mb: 1 }}>Saved</Typography>
<Stack spacing={1.2}>
{items.length === 0 ? (
<Typography color="text.secondary">No saved items.</Typography>
) : (
items.map(function (it, i) {
var title = it && it.title ? it.title : ("ID: " + (it && it.id ? String(it.id) : ""));
var showDur = it && typeof it.durationMonths === "number";
var typeText = it && it.type ? String(it.type).toUpperCase() : "COURSE";
return (
<Paper key={it.id || i} variant="outlined" sx={{ p: 1.5 }}>
<Stack direction="row" justifyContent="space-between" alignItems="center">
<Stack direction="row" spacing={1} alignItems="center" sx={{ minWidth: 0 }}>
<Typography sx={{ overflow: "hidden", textOverflow: "ellipsis" }}>
{title}
</Typography>
<Typography variant="body2" color="text.secondary">
{" • " + typeText}
{showDur ? (" • " + it.durationMonths + " months") : ""}
</Typography>
</Stack>
<Button
size="small"
onClick={function () { store.toggleSave(it.id, it); }}
>
Unsave
</Button>
</Stack>
</Paper>
);
})
)}
</Stack>
</Paper>
);
}

function LikedSection() {
var store = useAppStore();
var likes = store.likes || {};
var items = Object.values(likes);

return (
<Paper variant="outlined" sx={{ p: 3 }}>
<Typography variant="h6" sx={{ mb: 1 }}>Liked</Typography>
<Stack spacing={1.2}>
{items.length === 0 ? (
<Typography color="text.secondary">No likes yet.</Typography>
) : (
items.map(function (it, i) {
var title = it && it.title ? it.title : ("ID: " + (it && it.id ? String(it.id) : ""));
var showDur = it && typeof it.durationMonths === "number";
var typeText = it && it.type ? String(it.type).toUpperCase() : "COURSE";
return (
<Paper key={it.id || i} variant="outlined" sx={{ p: 1.5 }}>
<Stack direction="row" justifyContent="space-between" alignItems="center">
<Stack direction="row" spacing={1} alignItems="center" sx={{ minWidth: 0 }}>
<Typography sx={{ overflow: "hidden", textOverflow: "ellipsis" }}>
{title}
</Typography>
<Typography variant="body2" color="text.secondary">
{" • " + typeText}
{showDur ? (" • " + it.durationMonths + " months") : ""}
</Typography>
</Stack>
<Button
size="small"
onClick={function () { store.toggleLike(it.id, it); }}
>
Unlike
</Button>
</Stack>
</Paper>
);
})
)}
</Stack>
</Paper>
);
}

function SharedSection() {
var store = useAppStore();
var items = Array.isArray(store.shares) ? store.shares : [];

return (
<Paper variant="outlined" sx={{ p: 3 }}>
<Typography variant="h6" sx={{ mb: 1 }}>Shared</Typography>
<Stack spacing={1.2}>
{items.length === 0 ? (
<Typography color="text.secondary">No shares yet.</Typography>
) : (
items.map(function (s, i) {
var title = s && s.title ? s.title : ("ID: " + (s && s.id ? String(s.id) : ""));
var when = s && s.date ? new Date(s.date).toLocaleString() : "";
var link = s && s.url ? s.url : null;
return (
<Paper key={i} variant="outlined" sx={{ p: 1.5 }}>
<Stack direction="row" justifyContent="space-between" alignItems="center">
<Stack spacing={0.5} sx={{ minWidth: 0 }}>
<Typography sx={{ overflow: "hidden", textOverflow: "ellipsis" }}>
{title}
</Typography>
<Typography variant="body2" color="text.secondary">{when}</Typography>
</Stack>
{link ? (
<Button size="small" href={link} target="_blank" rel="noreferrer">
Open
</Button>
) : null}
</Stack>
</Paper>
);
})
)}
</Stack>
</Paper>
);
}

function MyPathSection() {
var store = useAppStore();
var path = store.path || [];

var totalMonths = path.reduce(function (acc, p) {
return acc + (p && typeof p.durationMonths === "number" ? p.durationMonths : 0);
}, 0);

return (
<Paper variant="outlined" sx={{ p: 3 }}>
<Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
<Typography variant="h6">My Path</Typography>
<Typography variant="body2" color="text.secondary">
Total duration: {totalMonths} months
</Typography>
</Stack>

  <Stack spacing={1.2}>
    {path.length === 0 ? (
      <Typography color="text.secondary">Your path is empty. Add courses from Career Paths.</Typography>
    ) : (
      path.map(function (p, i) {
        var title = p && p.title ? p.title : ("ID: " + (p && p.id ? String(p.id) : ""));
        var showDur = p && typeof p.durationMonths === "number";
        return (
          <Paper
            key={p.id || i}
            variant="outlined"
            sx={{
              p: 1.5,
              borderLeft: "3px solid",
              borderColor: "primary.main",
            }}
          >
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Stack direction="row" spacing={1} alignItems="center" sx={{ minWidth: 0 }}>
                <input
                  type="checkbox"
                  checked={!!(p && p.done)}
                  onChange={function (e) { store.markDone(p.id, e.target.checked); }}
                />
                <Typography sx={{ whiteSpace: "nowrap" }}>{(i + 1) + "."}</Typography>
                <Typography sx={{ overflow: "hidden", textOverflow: "ellipsis" }}>
                  {title}
                </Typography>
                {showDur ? (
                  <Typography variant="body2" color="text.secondary">
                    {" • " + p.durationMonths + " months"}
                  </Typography>
                ) : null}
              </Stack>

              <Button
                size="small"
                color="error"
                onClick={function () { store.removeFromPath(p.id); }}
              >
                Remove
              </Button>
            </Stack>
          </Paper>
        );
      })
    )}
  </Stack>

  <Stack direction="row" spacing={1.5} sx={{ mt: 2 }}>
    <DownloadPathProButton />
    {path.length > 0 ? (
      <Button variant="text" color="error" onClick={store.clearPath}>Clear all</Button>
    ) : null}
  </Stack>
</Paper>
);
}

export default function Profile() {
var store = useAppStore();
var user = store.user || null;
var fileRef = React.useRef(null);

if (!user) {
return <Typography sx={{ py: 4 }}>Please login first.</Typography>;
}

var [form, setForm] = React.useState({
name: user.name || "",
email: user.email || "",
stage: user.stage || "",
interests: user.interests || ""
});

function changeField(k) {
return function (e) {
setForm({ ...form, [k]: e.target.value });
};
}

function onAvatarSelected(e) {
var file = e.target.files && e.target.files[0];
if (!file) return;
var reader = new FileReader();
reader.onload = function () {
store.updateProfile({ avatar: reader.result });
};
reader.readAsDataURL(file);
}

function saveProfile() {
store.updateProfile(form);
alert("Profile updated");
}

return (
<Grid container justifyContent="center">
<Grid item xs={12} md={9} lg={8}>
<Stack spacing={3} sx={{ py: 3 }}>
{/* Personal Details */}
<Paper variant="outlined" sx={{ p: 3 }}>
<Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems="center">
<Avatar
src={user.avatar}
sx={{ width: 96, height: 96, border: "2px solid #1f2937" }}
>
{(user.name || "U")[0]}
</Avatar>

          <Stack spacing={1} flex={1} sx={{ width: "100%" }}>
            <Typography variant="h5" fontWeight={800}>
              {user.name || "User"}
            </Typography>
            <Typography variant="body2" color="text.secondary">{user.email}</Typography>
            {user.stage ? (
              <Typography variant="body2" color="text.secondary">
                {"Stage: " + user.stage}
              </Typography>
            ) : null}

            <Divider sx={{ my: 1.5 }} />

            <Stack spacing={1.5} maxWidth={520}>
              <TextField size="small" label="Name" value={form.name} onChange={changeField("name")} />
              <TextField size="small" label="Email" value={form.email} onChange={changeField("email")} />
              <TextField size="small" label="Stage" value={form.stage} onChange={changeField("stage")} placeholder="10th / 12th / diploma / graduate" />
              <TextField size="small" label="Interests" value={form.interests} onChange={changeField("interests")} placeholder="e.g., coding, design, biology" />
              <Stack direction="row" spacing={1}>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  onChange={onAvatarSelected}
                  style={{ display: "none" }}
                />
                <Button variant="outlined" onClick={function () { if (fileRef.current) fileRef.current.click(); }}>
                  Upload profile
                </Button>
                <Button variant="contained" onClick={saveProfile}>Save</Button>
              </Stack>
            </Stack>
          </Stack>
        </Stack>
      </Paper>

      {/* Saved */}
      <SavedSection />

      {/* Liked */}
      <LikedSection />

      {/* Shared */}
      <SharedSection />

      {/* My Path */}
      <MyPathSection />
      
    </Stack>
  </Grid>
</Grid>
);
}