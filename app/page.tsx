"use client";
import { useState } from "react";
import ReactMarkdown from "react-markdown";

const APP_NAME = "Space Photography Planner";
const TAGLINE = "AI-powered astrophotography settings calculator & exposure planning";
const ACCENT = "hsl(255, 70%, 60%)";
const ACCENT_MID = "hsl(255, 60%, 50%)";

export default function AstrophotographyPage() {
  const [targetObject, setTargetObject] = useState("");
  const [cameraType, setCameraType] = useState("");
  const [telescope, setTelescope] = useState("");
  const [mountType, setMountType] = useState("");
  const [lightConditions, setLightConditions] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!targetObject) { setOutput("Please enter the target object."); return; }
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `You are an expert astrophotographer and observational astronomer. Generate comprehensive astrophotography settings recommendations for the following equipment and target.

**Photography Setup:**
- Target Object: ${targetObject} (e.g., Orion Nebula, Andromeda Galaxy, Moon, Saturn, star trails, Milky Way core)
- Camera Type: ${cameraType || "Not specified"} (e.g., Canon EOS Ra, Sony A7S III, ZWO ASI2600MC, Nikon D850)
- Telescope / Lens: ${telescope || "Not specified"} (e.g., 200mm f/2.8, 8-inch f/4 Newt, 80mm refractor, 14-inch SCT)
- Mount Type: ${mountType || "Not specified"} (e.g., HEQ5 Pro, Star Adventurer, no tracker, iOptron SkyGuider)
- Light Pollution / Conditions: ${lightConditions || "Not specified"} (e.g., Bortle 4 rural, Bortle 8 urban, moonlit night, dark sky site)

Please provide:

## 📸 Recommended Camera Settings
Provide specific settings for:
- ISO / Gain setting
- Aperture (if applicable)
- Shutter speed / Exposure time per frame
- White balance
- File format (RAW / RAW + JPEG)
-冷却 temperature (for dedicated astro cameras)

## 🎯 Optimal Exposure Duration
Calculate and recommend:
- Maximum exposure before star trailing (based on focal length and declination)
- Sub-exposure length (for stacking)
- Number of sub-exposures needed
- Total integration time recommendation
- 500 Rule vs NPF calculator result

## 🏔️ Tracking & Mount Settings
Recommend:
- Guiding yes/no and method (OAG vs guide scope)
- Dithering frequency
- Periodic error correction needs
- Exposure scheduling for mosaics (if applicable)

## 🌙 Field of View & Framing
Calculate:
- Effective focal length and field of view
- Image scale (arcsec/pixel)
- Object size vs. sensor size
- Framing recommendations (rotation angle if needed)
- Mosaic tile count if object is large

## 🌡️ Environmental Considerations
Account for:
- Moon phase and interference
- Temperature effects on sensor noise
- Humidity and dew prevention
- Atmospheric seeing conditions
- Light pollution filter recommendations (CLS, UHC, H-alpha)

## 🔧 Processing Recommendations
Brief processing guidance:
- Recommended stacking software (DeepSkyStacker, Siril, PixInsight)
- Histogram stretching approach
- Noise reduction strategy
- Color calibration notes

## ⚠️ Common Pitfalls to Avoid
List the most common mistakes for this target type and how to avoid them.

## 📋 Quick Settings Card
Provide a concise one-page reference with all key settings.`,
        }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || "No response received.");
    } catch { setOutput("Error generating photography settings. Please try again."); }
    finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(180deg, #111 0%, #0a0a0a 50%, #111 100%)", color: "#e5e7eb", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <header style={{ borderBottom: `1px solid ${ACCENT}33`, padding: "1.5rem 2rem", background: "rgba(0,0,0,0.4)", backdropFilter: "blur(12px)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: ACCENT, boxShadow: `0 0 12px ${ACCENT}` }} />
            <span style={{ color: ACCENT, fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase" }}>AI x Astronomy</span>
          </div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 800, marginTop: "0.5rem", color: "#f9fafb", letterSpacing: "-0.02em" }}>{APP_NAME}</h1>
          <p style={{ color: "#9ca3af", fontSize: "0.9rem", marginTop: "0.25rem" }}>{TAGLINE}</p>
        </div>
      </header>
      <main style={{ maxWidth: 1100, margin: "0 auto", padding: "2rem" }}>
        <div style={{ height: 3, borderRadius: 2, background: `linear-gradient(90deg, ${ACCENT_MID}, ${ACCENT}, ${ACCENT_MID})`, marginBottom: "2rem" }} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
          <div>
            <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "1.75rem" }}>
              <h2 style={{ fontSize: "1rem", fontWeight: 700, color: "#f3f4f6", marginBottom: "1.25rem" }}>Equipment & Target</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div>
                  <label style={labelStyle}>Target Object *</label>
                  <input type="text" value={targetObject} onChange={(e) => setTargetObject(e.target.value)} placeholder="e.g., Orion Nebula M42, Andromeda Galaxy M31, Milky Way core" style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Camera Type</label>
                  <input type="text" value={cameraType} onChange={(e) => setCameraType(e.target.value)} placeholder="e.g., Sony A7S III, ZWO ASI2600MC Pro, Canon EOS Ra" style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Telescope / Lens</label>
                  <input type="text" value={telescope} onChange={(e) => setTelescope(e.target.value)} placeholder="e.g., 8-inch f/4 Newtonian, 200mm prime, 80mm refractor" style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Mount Type</label>
                  <input type="text" value={mountType} onChange={(e) => setMountType(e.target.value)} placeholder="e.g., HEQ5 Pro, Star Adventurer, no tracker, iOptron CEM40" style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Light Pollution / Conditions</label>
                  <input type="text" value={lightConditions} onChange={(e) => setLightConditions(e.target.value)} placeholder="e.g., Bortle 4, urban Bortle 8, full moon, clear dark site" style={inputStyle} />
                </div>
                <button onClick={handleGenerate} disabled={loading} style={{ ...buttonStyle, background: loading ? "rgba(100,40,160,0.3)" : ACCENT, cursor: loading ? "not-allowed" : "pointer", boxShadow: loading ? "none" : `0 0 20px ${ACCENT}55` }}>
                  {loading ? "Calculating..." : "Calculate Settings"}
                </button>
              </div>
            </div>
            <div style={{ marginTop: "1rem", background: "rgba(100,40,160,0.05)", border: `1px solid ${ACCENT}22`, borderRadius: 12, padding: "1rem 1.25rem" }}>
              <p style={{ fontSize: "0.78rem", color: "#9ca3af", lineHeight: 1.6 }}>
                <span style={{ color: ACCENT, fontWeight: 600 }}>500 Rule:</span> Max exposure (s) = 500 / focal length (mm). For a 200mm lens: 500/200 = 2.5 seconds without tracking. For APS-C sensors, use 300/focal length. For full frame, 500 rule is standard.
              </p>
            </div>
          </div>
          <div>
            {output ? (
              <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "1.75rem", minHeight: 400 }}>
                <h2 style={{ fontSize: "0.9rem", fontWeight: 700, color: "#d1d5db", marginBottom: "1.25rem" }}>Photography Settings</h2>
                <div style={{ color: "#d1d5db", fontSize: "0.875rem", lineHeight: 1.75, overflowY: "auto", maxHeight: "calc(100vh - 380px)" }}>
                  <ReactMarkdown>{output}</ReactMarkdown>
                </div>
              </div>
            ) : (
              <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16, padding: "1.75rem", minHeight: 400, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "1rem" }}>
                <div style={{ width: 56, height: 56, borderRadius: "50%", border: `2px solid ${ACCENT}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem" }}>📷</div>
                <p style={{ color: "#6b7280", fontSize: "0.875rem", textAlign: "center" }}>Enter target and equipment<br /><strong style={{ color: "#9ca3af" }}>to calculate settings</strong></p>
              </div>
            )}
          </div>
        </div>
      </main>
      <footer style={{ borderTop: `1px solid ${ACCENT}22`, padding: "1.25rem 2rem", textAlign: "center", color: "#4b5563", fontSize: "0.75rem", marginTop: "2rem" }}>AI x Astronomy · Cycle 67 · Powered by DeepSeek · For educational and research purposes</footer>
    </div>
  );
}

const labelStyle: React.CSSProperties = { display: "block", fontSize: "0.75rem", fontWeight: 600, color: "#9ca3af", marginBottom: "0.35rem", letterSpacing: "0.04em", textTransform: "uppercase" };
const inputStyle: React.CSSProperties = { width: "100%", padding: "0.6rem 0.85rem", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#f3f4f6", fontSize: "0.875rem", outline: "none", boxSizing: "border-box" };
const buttonStyle: React.CSSProperties = { width: "100%", padding: "0.75rem 1rem", borderRadius: 10, border: "none", color: "#fff", fontSize: "0.875rem", fontWeight: 700, transition: "all 0.2s", marginTop: "0.5rem" };
