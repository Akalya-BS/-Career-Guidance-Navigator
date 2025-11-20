import { Link } from "react-router-dom";
import { Box, Button, Grid, Stack, Typography } from "@mui/material";
import MotionPage from "../components/MotionPage";
import AnimatedPaper from "../components/AnimatedPaper";
import AnimatedGradient from "../components/AnimatedGradient";
import { MotionContainer, MotionItem } from "../components/MotionStagger";
import CountUp from "../components/CountUp";
import CategoryCard from "../components/CategoryCard";

// Icons for the four tiles
import SchoolIcon from "@mui/icons-material/School";
import ScienceIcon from "@mui/icons-material/Science";
import BuildIcon from "@mui/icons-material/Build";
import GavelIcon from "@mui/icons-material/Gavel";

export default function Home() {
const categories = [
{
icon: SchoolIcon,
title: "After 10th",
subtitle: "PUC/HSC, ITI, Polytechnic, Paramedical",
to: "/career-paths?stage=10th",
},
{
icon: ScienceIcon,
title: "After 12th",
subtitle: "PCM / PCB / Commerce / Arts",
to: "/career-paths?stage=12th",
},
{
icon: BuildIcon,
title: "Diploma",
subtitle: "Lateral B.Tech, industry programs",
to: "/career-paths?stage=diploma",
},
{
icon: GavelIcon,
title: "Graduate",
subtitle: "MBA, PG, Govt exams & more",
to: "/career-paths?stage=graduate",
},
];

return (
<MotionPage>
<Stack spacing={6} sx={{ py: 6 }}>
{/* Cinematic Hero */}
<Box sx={{ position: "relative" }}>
<AnimatedPaper
sx={{
p: { xs: 3, md: 6 },
borderRadius: 3,
overflow: "hidden",
background:
"linear-gradient(135deg, rgba(91,97,246,0.08), rgba(34,197,94,0.06))",
}}
>
<Box sx={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
<AnimatedGradient />
</Box>

        <Stack spacing={2} sx={{ position: "relative" }}>
          <Typography variant="h3" fontWeight={800}>
            Your Career, Designed for Growth
          </Typography>
          <Typography color="text.secondary" maxWidth={820}>
            Explore stream-wise courses, get recommendations, like and save what you love,
            build your personal roadmap, and download it—beautifully. Smooth, reactive,
            and built for you.
          </Typography>
          <Stack direction="row" spacing={2} flexWrap="wrap" sx={{ pt: 1 }}>
            <Button variant="contained" component={Link} to="/career-paths?stage=10th">
              Start after 10th
            </Button>
            <Button variant="outlined" component={Link} to="/career-paths?stage=12th">
              Start after 12th
            </Button>
            <Button color="secondary" component={Link} to="/signup">
              Create free account
            </Button>
          </Stack>
        </Stack>
      </AnimatedPaper>

      {/* Stats strip */}
      <MotionContainer>
        <Grid container spacing={2} sx={{ mt: 2 }}>
          <Grid item xs={12} sm={4}>
            <MotionItem>
              <AnimatedPaper>
                <Typography variant="h6"><CountUp to={1200} duration={1000} />+ Courses</Typography>
                <Typography color="text.secondary" variant="body2">
                  Degrees, Diplomas, ITI, Certifications
                </Typography>
              </AnimatedPaper>
            </MotionItem>
          </Grid>
          <Grid item xs={12} sm={4}>
            <MotionItem>
              <AnimatedPaper>
                <Typography variant="h6"><CountUp to={4} duration={1000} /> Stages</Typography>
                <Typography color="text.secondary" variant="body2">
                  10th, 12th, Diploma, Graduate
                </Typography>
              </AnimatedPaper>
            </MotionItem>
          </Grid>
          <Grid item xs={12} sm={4}>
            <MotionItem>
              <AnimatedPaper>
                <Typography variant="h6"><CountUp to={5000} duration={1000} />+ Roadmaps</Typography>
                <Typography color="text.secondary" variant="body2">
                  Personalized plans saved by learners
                </Typography>
              </AnimatedPaper>
            </MotionItem>
          </Grid>
        </Grid>
      </MotionContainer>
    </Box>

    {/* Explore by stage/stream */}
    <Stack spacing={1}>
      <Typography variant="h5" fontWeight={800}>Explore by stage/stream</Typography>
      <Typography color="text.secondary" variant="body2">
        Pick where you are now and see courses, jobs, and free resources.
      </Typography>
    </Stack>

    <MotionContainer>
      <Grid container spacing={2}>
        {categories.map((c, i) => (
          <Grid item xs={12} sm={6} md={3} key={i}>
            <MotionItem>
              <CategoryCard icon={c.icon} title={c.title} subtitle={c.subtitle} to={c.to} />
            </MotionItem>
          </Grid>
        ))}
      </Grid>
    </MotionContainer>

    {/* Actions */}
    <MotionContainer>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <MotionItem>
            <AnimatedPaper>
              <Typography variant="h6">Build your Path</Typography>
              <Typography color="text.secondary" sx={{ mt: 1 }}>
                Add courses to your roadmap, track progress, and export to PDF for applications or mentorship discussions.
              </Typography>
              <Button sx={{ mt: 2 }} component={Link} to="/career-paths" variant="contained">
                Open Career Paths
              </Button>
            </AnimatedPaper>
          </MotionItem>
        </Grid>
        <Grid item xs={12} md={6}>
          <MotionItem>
            <AnimatedPaper>
              <Typography variant="h6">Free resources</Typography>
              <Typography color="text.secondary" sx={{ mt: 1 }}>
                NPTEL/SWAYAM, Google Skillshop, Microsoft Learn, Coursera (audit), Kaggle—curated here for you.
              </Typography>
              <Button sx={{ mt: 2 }} component={Link} to="/career-paths?category=free" variant="outlined">
                Explore free courses
              </Button>
            </AnimatedPaper>
          </MotionItem>
        </Grid>
      </Grid>
    </MotionContainer>

    {/* Footer CTA */}
    <AnimatedPaper sx={{ textAlign: "center" }}>
      <Typography variant="h6" fontWeight={800}>Ready to design your career?</Typography>
      <Typography color="text.secondary" sx={{ mt: 0.5 }}>
        Sign up and start saving your favorite courses and building a PDF roadmap.
      </Typography>
      <Stack direction="row" spacing={2} justifyContent="center" sx={{ mt: 2 }}>
        <Button variant="contained" component={Link} to="/signup">Create account</Button>
        <Button variant="outlined" component={Link} to="/login">I already have an account</Button>
      </Stack>
    </AnimatedPaper>
  </Stack>
</MotionPage>
);
}