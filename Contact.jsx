import { useForm } from "react-hook-form";
import { Box, Stack, TextField, Button, Typography } from "@mui/material";
import MotionPage from "../components/MotionPage";
import AnimatedPaper from "../components/AnimatedPaper";

export default function Contact() {
const { register, handleSubmit, reset } = useForm();
const onSubmit = (data) => { alert("Thanks, we received your message!"); reset(); };

return (
<MotionPage>
<Box sx={{ display: "flex", justifyContent: "center", minHeight: "70vh", py: 6 }}>
<AnimatedPaper sx={{ p: { xs: 3, md: 4 }, width: "100%", maxWidth: 800 }}>
<Typography variant="h5" sx={{ mb: 2, textAlign: "center" }}>Contact us</Typography>
<form onSubmit={handleSubmit(onSubmit)}>
<Stack spacing={2}>
<TextField label="Name" {...register("name", { required: true })} />
<TextField label="Email" type="email" {...register("email", { required: true })} />
<TextField label="Message" multiline minRows={5} {...register("message", { required: true })} />
<Button variant="contained" type="submit">Send</Button>
</Stack>
</form>
</AnimatedPaper>
</Box>
</MotionPage>
);
}