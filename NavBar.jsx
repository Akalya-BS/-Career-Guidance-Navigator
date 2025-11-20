import React from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { AppBar, Toolbar, Button, Stack, IconButton, Avatar, Menu, MenuItem } from "@mui/material";
import useAppStore from "../store/useAppStore";

function NavItem({ to, label, end }) {
// NavLink will add .active class when the route matches.
return (
<Button
component={NavLink}
to={to}
end={end}
className={({ isActive }) => (isActive ? "active" : undefined)}
color="inherit"
sx={{
"&.active": { color: "primary.main", fontWeight: 700, bgcolor: "transparent" },
}}
>
{label}
</Button>
);
}

export default function NavBar() {
const { user, logout } = useAppStore();
const navigate = useNavigate();
const [anchor, setAnchor] = React.useState(null);
const open = Boolean(anchor);

return (
<AppBar
position="sticky"
color="transparent"
elevation={0}
sx={{ backdropFilter: "blur(8px)", borderBottom: "1px solid #1f2937" }}
>
<Toolbar sx={{ maxWidth: 1200, mx: "auto", width: "100%" }}>
<Button component={Link} to="/" color="primary" sx={{ fontWeight: 700, fontSize: 18 }}>
Skilltrial
</Button>

    <Stack direction="row" spacing={1} sx={{ ml: "auto" }}>
      <NavItem to="/" label="Home" end />
      <NavItem to="/career-paths" label="Career Paths" />
      <NavItem to="/contact" label="Contact" />

      {!user ? (
        <>
          <Button component={NavLink} to="/login" color="inherit" className={({ isActive }) => (isActive ? "active" : undefined)} sx={{ "&.active": { color: "primary.main", fontWeight: 700 } }}>
            Login
          </Button>
          <Button component={NavLink} to="/signup" variant="contained">
            Sign up
          </Button>
        </>
      ) : (
        <>
          <IconButton color="inherit" onClick={(e) => setAnchor(e.currentTarget)}>
            <Avatar sx={{ width: 28, height: 28 }}>{(user.name || "U")[0]}</Avatar>
          </IconButton>
          <Menu anchorEl={anchor} open={open} onClose={() => setAnchor(null)}>
            <MenuItem
              onClick={() => {
                setAnchor(null);
                navigate("/profile");
              }}
            >
              Profile
            </MenuItem>
            <MenuItem
              onClick={() => {
                setAnchor(null);
                logout();
                navigate("/");
              }}
            >
              Logout
            </MenuItem>
          </Menu>
        </>
      )}
    </Stack>
  </Toolbar>
</AppBar>
);
}