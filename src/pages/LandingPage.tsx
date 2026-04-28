import { useState, useEffect } from "react";
import { Shield, Eye, EyeOff, ArrowRight, Wifi, Lock, AlertTriangle, Activity, ChevronRight } from "lucide-react";
import { useNavigate } from 'react-router-dom';


type View = "landing" | "login" | "signup" | "forgot";

export default function LandingPage() {
  const [view, setView] = useState<View>("landing");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [mounted, setMounted] = useState(false);
  // component ke andar (return se pehle):
  const navigate = useNavigate();

  // form states
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [signupData, setSignupData] = useState({ name: "", email: "", password: "", confirm: "" });
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotSent, setForgotSent] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleForgot = (e: React.FormEvent) => {
    e.preventDefault();
    setForgotSent(true);
    setTimeout(() => { setForgotSent(false); setView("login"); }, 3000);
  };

  /* ── LANDING ── */
  if (view === "landing") return (
    <div style={styles.root}>
      <canvas id="bg-canvas" style={styles.canvas} />
      <AnimatedGrid />

      <nav style={styles.nav}>
        <div style={styles.navBrand}>
          <div style={styles.shieldWrap}>
            <Shield size={22} color="#4F9CF9" />
          </div>
          <span style={styles.brandText}>ShieldNet</span>
        </div>
        <div style={styles.navActions}>
          <button style={styles.ghostBtn} onClick={() => setView("login")}>Sign In</button>
          <button style={styles.primaryBtn} onClick={() => setView("signup")}>
            Get Started <ArrowRight size={15} />
          </button>
        </div>
      </nav>

      <main style={styles.hero}>
        <div style={mounted ? { ...styles.heroContent, ...styles.fadeIn } : styles.heroContent}>
          <div style={styles.badge}>
            <span style={styles.badgeDot} />
            Live Threat Monitoring — Active
          </div>

          <h1 style={styles.heroTitle}>
            Smart Home IoT<br />
            <span style={styles.heroAccent}>Security Monitor</span>
          </h1>

          <p style={styles.heroSub}>
            Real-time anomaly detection, behavioral analysis, and attack simulation
            for your entire IoT network. Built for the next generation of home security.
          </p>

          <div style={styles.heroCtas}>
            <button style={styles.heroPrimary} onClick={() => setView("signup")}>
              Start Monitoring <ArrowRight size={16} />
            </button>
            <button style={styles.heroSecondary} onClick={() => setView("login")}>
              Sign In to Dashboard
            </button>
          </div>
        </div>

        <div style={mounted ? { ...styles.statsRow, ...styles.fadeInDelay } : styles.statsRow}>
          {[
            { icon: Wifi, label: "Connected Devices", val: "24" },
            { icon: AlertTriangle, label: "Threats Blocked", val: "1,337" },
            { icon: Activity, label: "Uptime", val: "99.9%" },
            { icon: Lock, label: "Protocols Tracked", val: "6" },
          ].map(({ icon: Icon, label, val }) => (
            <div key={label} style={styles.statCard}>
              <div style={styles.statIcon}><Icon size={18} color="#4F9CF9" /></div>
              <span style={styles.statVal}>{val}</span>
              <span style={styles.statLabel}>{label}</span>
            </div>
          ))}
        </div>
      </main>

      <footer style={styles.footer}>
        <span style={{ color: "#4a5568" }}>© 2026 ShieldNet — College Project</span>
        <button style={styles.footerLink} onClick={() => setView("login")}>
          Sign In <ChevronRight size={12} />
        </button>
      </footer>
    </div>
  );

  /* ── AUTH SHELL ── */
  return (
    <div style={styles.root}>
      <AnimatedGrid />

      <div style={styles.authWrap}>
        {/* Back to landing */}
        <button style={styles.backBtn} onClick={() => { setView("landing"); setForgotSent(false); }}>
          ← Back
        </button>

        <div style={mounted ? { ...styles.card, ...styles.fadeIn } : styles.card}>
          {/* Brand */}
          <div style={styles.cardBrand}>
            <div style={styles.shieldWrapLg}><Shield size={28} color="#4F9CF9" /></div>
            <span style={styles.brandTextLg}>ShieldNet</span>
          </div>

          {/* ── LOGIN ── */}
          {view === "login" && (
            <>
              <h2 style={styles.cardTitle}>Welcome back</h2>
              <p style={styles.cardSub}>Sign in to your security dashboard</p>
              <form
                  style={styles.form}
                  onSubmit={(e) => {
                    e.preventDefault();

                    if (!loginData.email || !loginData.password) {
                      alert("Enter email & password");
                      return;
                    }

                    // 🔥 ROLE LOGIC YAHAN
                    if (loginData.email === "admin@gmail.com") {
                      navigate("/admin");
                    } else {
                      navigate("/dashboard");
                    }
                  }}
                >
                <label style={styles.label}>Email</label>
                <input
                  type="email" required placeholder="you@example.com"
                  style={styles.input}
                  value={loginData.email}
                  onChange={e => setLoginData(p => ({ ...p, email: e.target.value }))}
                />
                <label style={styles.label}>Password</label>
                <div style={styles.pwWrap}>
                  <input
                    type={showPassword ? "text" : "password"} required placeholder="••••••••"
                    style={{ ...styles.input, marginBottom: 0, paddingRight: 44 }}
                    value={loginData.password}
                    onChange={e => setLoginData(p => ({ ...p, password: e.target.value }))}
                  />
                  <button type="button" style={styles.eyeBtn} onClick={() => setShowPassword(p => !p)}>
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                <div style={styles.forgotRow}>
                  <button type="button" style={styles.forgotLink} onClick={() => setView("forgot")}>
                    Forgot password?
                  </button>
                </div>
                <button type="submit" style={styles.submitBtn}>
                  Sign In <ArrowRight size={15} />
                </button>
              </form>
              <p style={styles.switchText}>
                Don't have an account?{" "}
                <button style={styles.switchLink} onClick={() => setView("signup")}>Sign up</button>
              </p>
            </>
          )}

          {/* ── SIGNUP ── */}
          {view === "signup" && (
            <>
              <h2 style={styles.cardTitle}>Create account</h2>
              <p style={styles.cardSub}>Start monitoring your IoT network</p>
              <form style={styles.form} // login form onSubmit
                    onSubmit={(e) => {
                        e.preventDefault();

                        if (
                          !signupData.name ||
                          !signupData.email ||
                          !signupData.password ||
                          !signupData.confirm
                        ) {
                          alert("Please fill all fields");
                          return;
                        }

                        if (signupData.password !== signupData.confirm) {
                          alert("Passwords do not match");
                          return;
                        }

                        navigate('/dashboard'); }}>
                <label style={styles.label}>Full Name</label>
                <input
                  type="text" required placeholder="Jane Doe"
                  style={styles.input}
                  value={signupData.name}
                  onChange={e => setSignupData(p => ({ ...p, name: e.target.value }))}
                />
                <label style={styles.label}>Email</label>
                <input
                  type="email" required placeholder="you@example.com"
                  style={styles.input}
                  value={signupData.email}
                  onChange={e => setSignupData(p => ({ ...p, email: e.target.value }))}
                />
                <label style={styles.label}>Password</label>
                <div style={styles.pwWrap}>
                  <input
                    type={showPassword ? "text" : "password"} required placeholder="Min. 8 characters"
                    style={{ ...styles.input, marginBottom: 0, paddingRight: 44 }}
                    value={signupData.password}
                    onChange={e => setSignupData(p => ({ ...p, password: e.target.value }))}
                  />
                  <button type="button" style={styles.eyeBtn} onClick={() => setShowPassword(p => !p)}>
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                <label style={{ ...styles.label, marginTop: 14 }}>Confirm Password</label>
                <div style={styles.pwWrap}>
                  <input
                    type={showConfirm ? "text" : "password"} required placeholder="••••••••"
                    style={{ ...styles.input, marginBottom: 0, paddingRight: 44 }}
                    value={signupData.confirm}
                    onChange={e => setSignupData(p => ({ ...p, confirm: e.target.value }))}
                  />
                  <button type="button" style={styles.eyeBtn} onClick={() => setShowConfirm(p => !p)}>
                    {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                <button type="submit" style={{ ...styles.submitBtn, marginTop: 20 }}>
                  Create Account <ArrowRight size={15} />
                </button>
              </form>
              <p style={styles.switchText}>
                Already have an account?{" "}
                <button style={styles.switchLink} onClick={() => setView("login")}>Sign in</button>
              </p>
            </>
          )}

          {/* ── FORGOT PASSWORD ── */}
          {view === "forgot" && (
            <>
              <h2 style={styles.cardTitle}>Reset password</h2>
              <p style={styles.cardSub}>We'll send a reset link to your email</p>
              {forgotSent ? (
                <div style={styles.successBox}>
                  <div style={styles.successIcon}>✓</div>
                  <p style={{ color: "#4ade80", fontWeight: 600, marginBottom: 4 }}>Email sent!</p>
                  <p style={{ color: "#9BA6B2", fontSize: 13 }}>Redirecting to login…</p>
                </div>
              ) : (
                <form style={styles.form} onSubmit={handleForgot}>
                  <label style={styles.label}>Email Address</label>
                  <input
                    type="email" required placeholder="you@example.com"
                    style={styles.input}
                    value={forgotEmail}
                    onChange={e => setForgotEmail(e.target.value)}
                  />
                  <button type="submit" style={styles.submitBtn}>
                    Send Reset Link <ArrowRight size={15} />
                  </button>
                </form>
              )}
              <p style={styles.switchText}>
                <button style={styles.switchLink} onClick={() => setView("login")}>← Back to Sign In</button>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Animated grid background ── */
function AnimatedGrid() {
  return (
    <div style={styles.gridBg}>
      {Array.from({ length: 80 }).map((_, i) => (
        <div key={i} style={{
          ...styles.gridCell,
          animationDelay: `${(i * 0.07) % 4}s`,
          opacity: Math.random() > 0.85 ? 0.08 : 0.03,
        }} />
      ))}
      {/* Radial glow blobs */}
      <div style={{ ...styles.blob, top: "-120px", right: "-80px", background: "radial-gradient(circle, rgba(79,156,249,0.18), transparent 60%)" }} />
      <div style={{ ...styles.blob, bottom: "-100px", left: "-60px", background: "radial-gradient(circle, rgba(139,92,246,0.12), transparent 60%)" }} />
    </div>
  );
}

/* ── Styles ── */
const styles: Record<string, React.CSSProperties> = {
  root: {
    minHeight: "100vh",
    background: "#0B1120",
    color: "#E6EDF3",
    fontFamily: "'DM Sans', 'Syne', sans-serif",
    position: "relative",
    overflow: "hidden",
  },
  canvas: { position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none" },
  gridBg: {
    position: "fixed", inset: 0, zIndex: 0,
    display: "grid", gridTemplateColumns: "repeat(10, 1fr)",
    pointerEvents: "none",
  },
  gridCell: {
    border: "1px solid rgba(79,156,249,0.15)",
    animation: "pulse 4s ease-in-out infinite alternate",
  },
  blob: {
    position: "absolute", width: 600, height: 600, borderRadius: "50%", zIndex: 1,
  },

  /* nav */
  nav: {
    position: "relative", zIndex: 10,
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "18px 32px",
    borderBottom: "1px solid rgba(255,255,255,0.06)",
    backdropFilter: "blur(12px)",
    background: "rgba(11,17,32,0.7)",
  },
  navBrand: { display: "flex", alignItems: "center", gap: 10 },
  shieldWrap: {
    background: "rgba(79,156,249,0.12)", borderRadius: 10,
    width: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center",
    border: "1px solid rgba(79,156,249,0.25)",
  },
  brandText: { fontSize: 18, fontWeight: 700, letterSpacing: "-0.3px", color: "#E6EDF3" },
  navActions: { display: "flex", gap: 10, alignItems: "center" },
  ghostBtn: {
    background: "transparent", border: "1px solid rgba(255,255,255,0.12)",
    color: "#9BA6B2", padding: "8px 18px", borderRadius: 10,
    cursor: "pointer", fontSize: 14, fontWeight: 500,
    transition: "all 0.2s",
  },
  primaryBtn: {
    background: "#4F9CF9", border: "none",
    color: "#fff", padding: "8px 18px", borderRadius: 10,
    cursor: "pointer", fontSize: 14, fontWeight: 600,
    display: "flex", alignItems: "center", gap: 6,
    transition: "all 0.2s",
  },

  /* hero */
  hero: {
    position: "relative", zIndex: 5,
    maxWidth: 860, margin: "0 auto",
    padding: "80px 32px 60px",
    display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center",
  },
  heroContent: { width: "100%" },
  badge: {
    display: "inline-flex", alignItems: "center", gap: 8,
    background: "rgba(79,156,249,0.08)", border: "1px solid rgba(79,156,249,0.22)",
    borderRadius: 999, padding: "6px 16px", fontSize: 12, fontWeight: 500,
    color: "#4F9CF9", marginBottom: 28, letterSpacing: "0.5px",
  },
  badgeDot: {
    width: 7, height: 7, borderRadius: "50%",
    background: "#4ade80",
    boxShadow: "0 0 8px #4ade80",
    animation: "blink 1.5s ease-in-out infinite",
  },
  heroTitle: {
    fontSize: "clamp(36px, 6vw, 64px)",
    fontWeight: 800, lineHeight: 1.1,
    letterSpacing: "-2px", marginBottom: 20,
    color: "#E6EDF3",
  },
  heroAccent: {
    background: "linear-gradient(90deg, #4F9CF9, #a78bfa)",
    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
  },
  heroSub: {
    fontSize: 17, lineHeight: 1.7, color: "#9BA6B2",
    maxWidth: 580, margin: "0 auto 36px",
  },
  heroCtas: { display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" },
  heroPrimary: {
    background: "linear-gradient(135deg, #4F9CF9, #7c3aed)",
    border: "none", color: "#fff", padding: "14px 28px", borderRadius: 12,
    cursor: "pointer", fontSize: 15, fontWeight: 600,
    display: "flex", alignItems: "center", gap: 8,
    boxShadow: "0 0 30px rgba(79,156,249,0.3)",
  },
  heroSecondary: {
    background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.12)",
    color: "#E6EDF3", padding: "14px 28px", borderRadius: 12,
    cursor: "pointer", fontSize: 15, fontWeight: 500,
  },
  statsRow: {
    display: "flex", gap: 16, marginTop: 64,
    flexWrap: "wrap", justifyContent: "center", width: "100%",
  },
  statCard: {
    flex: "1 1 140px",
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 16, padding: "20px 18px",
    display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
    backdropFilter: "blur(8px)",
  },
  statIcon: {
    background: "rgba(79,156,249,0.1)", borderRadius: 10,
    width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center",
    marginBottom: 4,
  },
  statVal: { fontSize: 22, fontWeight: 700, color: "#E6EDF3" },
  statLabel: { fontSize: 11, color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.6px", textAlign: "center" },

  /* footer */
  footer: {
    position: "relative", zIndex: 5,
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "16px 32px",
    borderTop: "1px solid rgba(255,255,255,0.05)",
    fontSize: 13,
  },
  footerLink: {
    background: "transparent", border: "none", color: "#4F9CF9",
    cursor: "pointer", fontSize: 13, display: "flex", alignItems: "center", gap: 4,
  },

  /* auth */
  authWrap: {
    position: "relative", zIndex: 10,
    minHeight: "100vh", display: "flex",
    alignItems: "center", justifyContent: "center",
    padding: 24,
  },
  backBtn: {
    position: "fixed", top: 20, left: 24, zIndex: 20,
    background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
    color: "#9BA6B2", padding: "8px 16px", borderRadius: 10,
    cursor: "pointer", fontSize: 13, fontWeight: 500,
  },
  card: {
    width: "100%", maxWidth: 420,
    background: "rgba(18,24,33,0.85)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 20, padding: "36px 32px",
    backdropFilter: "blur(20px)",
    boxShadow: "0 24px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(79,156,249,0.05)",
  },
  cardBrand: {
    display: "flex", alignItems: "center", gap: 10, marginBottom: 28,
  },
  shieldWrapLg: {
    background: "rgba(79,156,249,0.12)", borderRadius: 12,
    width: 46, height: 46, display: "flex", alignItems: "center", justifyContent: "center",
    border: "1px solid rgba(79,156,249,0.3)",
  },
  brandTextLg: { fontSize: 20, fontWeight: 700, letterSpacing: "-0.3px" },
  cardTitle: { fontSize: 22, fontWeight: 700, marginBottom: 6, letterSpacing: "-0.5px" },
  cardSub: { fontSize: 14, color: "#9BA6B2", marginBottom: 24 },

  /* form */
  form: { display: "flex", flexDirection: "column" },
  label: { fontSize: 12, fontWeight: 600, color: "#9BA6B2", textTransform: "uppercase", letterSpacing: "0.6px", marginBottom: 6 },
  input: {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 10, padding: "11px 14px",
    color: "#E6EDF3", fontSize: 14, outline: "none",
    marginBottom: 16, width: "100%", boxSizing: "border-box" as const,
    transition: "border-color 0.2s",
  },
  pwWrap: { position: "relative", marginBottom: 4 },
  eyeBtn: {
    position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
    background: "transparent", border: "none", color: "#9BA6B2", cursor: "pointer",
    display: "flex", alignItems: "center",
  },
  forgotRow: { display: "flex", justifyContent: "flex-end", marginBottom: 20, marginTop: 8 },
  forgotLink: {
    background: "transparent", border: "none",
    color: "#4F9CF9", fontSize: 13, cursor: "pointer", fontWeight: 500,
  },
  submitBtn: {
    background: "linear-gradient(135deg, #4F9CF9, #7c3aed)",
    border: "none", color: "#fff", padding: "13px",
    borderRadius: 11, cursor: "pointer", fontSize: 15, fontWeight: 600,
    display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
    boxShadow: "0 4px 20px rgba(79,156,249,0.3)",
    transition: "opacity 0.2s",
  },
  switchText: { textAlign: "center" as const, marginTop: 20, fontSize: 14, color: "#9BA6B2" },
  switchLink: {
    background: "transparent", border: "none",
    color: "#4F9CF9", cursor: "pointer", fontWeight: 600, fontSize: 14,
  },
  successBox: {
    display: "flex", flexDirection: "column" as const, alignItems: "center",
    padding: "28px 0", gap: 8,
  },
  successIcon: {
    width: 48, height: 48, borderRadius: "50%",
    background: "rgba(74,222,128,0.15)", border: "2px solid #4ade80",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 22, color: "#4ade80", marginBottom: 8,
  },

  /* animations */
  fadeIn: { animation: "fadeUp 0.6s ease both" },
  fadeInDelay: { animation: "fadeUp 0.6s ease 0.2s both" },
};