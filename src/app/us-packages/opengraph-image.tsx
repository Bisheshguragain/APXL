import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "APXL content marketing packages for US professional services firms";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const runtime = "nodejs";

export default async function Image() {
  const logo = await readFile(path.join(process.cwd(), "public/images/APXLlogo-Copy_ce0fdade.png"));
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#0F1426", color: "white", padding: "38px 64px", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", marginBottom: 24 }}>
        <img src={`data:image/png;base64,${logo.toString("base64")}`} width={200} height={125} alt="APXL" />
        <span style={{ display: "flex", color: "#d4af37", fontSize: 22, letterSpacing: 4 }}>US PACKAGES · USD</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 58, fontWeight: 700, lineHeight: 1.1 }}><span>APXL for</span><span style={{ color: "#d4af37" }}>US Professional Services</span></div>
      <div style={{ display: "flex", fontSize: 23, color: "#c9d7ea", marginTop: 20 }}>LinkedIn content. Carousels. Client decks. One-pagers.</div>
      <div style={{ display: "flex", gap: 18, marginTop: 36 }}>
        {[{ name: "Essential", price: "$1,000" }, { name: "Growth", price: "$1,200" }, { name: "Partner", price: "$1,800" }].map((pkg) => <div key={pkg.name} style={{ display: "flex", flexDirection: "column", width: "32%", padding: "18px 24px", border: "1px solid #d4af37", borderRadius: 14, background: pkg.name === "Growth" ? "#d4af37" : "#071f3d", color: pkg.name === "Growth" ? "#0F1426" : "white" }}><span style={{ fontSize: 20 }}>{pkg.name}</span><span style={{ fontSize: 34, fontWeight: 700 }}>{pkg.price}<span style={{ fontSize: 16 }}> / month</span></span></div>)}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 28, fontSize: 19, color: "#c9d7ea" }}><span>London-based. Serving US firms.</span><span>apxl.co.uk/us-packages</span></div>
    </div>,
    size
  );
}
