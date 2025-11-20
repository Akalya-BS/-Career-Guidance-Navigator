import { useForm } from "react-hook-form";
import { Box, Stack, TextField, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import useAppStore from "../store/useAppStore";
import MotionPage from "../components/MotionPage";
import AnimatedPaper from "../components/AnimatedPaper";

export default function Signup() {
const { register, handleSubmit } = useForm();
const { login } = useAppStore();
const navigate = useNavigate();

const onSubmit = (data) => {
const user = { name: data.name, email: data.email, stage: data.stage || "10th" };
login(user);
navigate("/profile");
};

return (
<MotionPage>
<Box sx={{ display: "flex", justifyContent: "center", minHeight: "70vh", py: 6 }}>
<AnimatedPaper sx={{ p: { xs: 3, md: 4 }, width: "100%", maxWidth: 800 }}>
<Typography variant="h5" sx={{ mb: 2, textAlign: "center" }}>Sign up</Typography>
<form onSubmit={handleSubmit(onSubmit)}>
<Stack spacing={2}>
<TextField label="Name" {...register("name", { required: true })} />
<TextField label="Email" type="email" {...register("email", { required: true })} />
<TextField label="Stage (10th / 12th / diploma / graduate)" {...register("stage")} />
<TextField label="Password" type="password" {...register("password", { required: true })} />
<Button variant="contained" type="submit">Create account</Button>
</Stack>
</form>
</AnimatedPaper>
</Box>
</MotionPage>
);
}