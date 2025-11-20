import { useForm } from "react-hook-form";
import { Box, Stack, TextField, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import useAppStore from "../store/useAppStore";
import MotionPage from "../components/MotionPage";
import AnimatedPaper from "../components/AnimatedPaper";

export default function Login() {
const { register, handleSubmit } = useForm();
const { login } = useAppStore();
const navigate = useNavigate();

const onSubmit = (data) => {
login({ name: data.email.split("@")[0], email: data.email });
navigate("/profile");
};

return (
<MotionPage>
<Box sx={{ display: "flex", justifyContent: "center", minHeight: "70vh", py: 6 }}>
<AnimatedPaper sx={{ p: { xs: 3, md: 4 }, width: "100%", maxWidth: 720 }}>
<Typography variant="h5" sx={{ mb: 2, textAlign: "center" }}>Login</Typography>
<form onSubmit={handleSubmit(onSubmit)}>
<Stack spacing={2}>
<TextField label="Email" type="email" {...register("email", { required: true })} />
<TextField label="Password" type="password" {...register("password", { required: true })} />
<Button variant="contained" type="submit">Login</Button>
</Stack>
</form>
</AnimatedPaper>
</Box>
</MotionPage>
);
}