import DownloadIcon from "@mui/icons-material/Download";
import { Button } from "@mui/material";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export default function DownloadPathButton({ targetRef }) {
const download = async () => {
if (!targetRef || !targetRef.current) return;
const canvas = await html2canvas(targetRef.current, { scale: 2, backgroundColor: "#111827" });
const imgData = canvas.toDataURL("image/png");
const pdf = new jsPDF("p", "mm", "a4");
const pageWidth = pdf.internal.pageSize.getWidth();
const pageHeight = pdf.internal.pageSize.getHeight();
const ratio = Math.min(pageWidth / canvas.width, pageHeight / canvas.height);
const w = canvas.width * ratio;
const h = canvas.height * ratio;
pdf.addImage(imgData, "PNG", (pageWidth - w) / 2, 10, w, h);
pdf.save("my-career-path.pdf");
};
return (
<Button variant="outlined" startIcon={<DownloadIcon />} onClick={download}>
Download My Path
</Button>
);
}