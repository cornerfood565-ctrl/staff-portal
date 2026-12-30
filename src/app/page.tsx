"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import {
  Activity, ArrowRight, Bell, CheckCircle2, ClipboardList, Eye, EyeOff,
  LayoutDashboard, LockKeyhole, Mail, Shield, Users, Zap
} from "lucide-react";

type Mode = "login" | "signup";

export default function Home() {
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setBusy(true);
    try {
      const supabase = createClient();
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin }
        });
        if (error) throw error;
        setMessage("Account request submitted. Check your email if confirmation is enabled. Staff access still requires an approved invitation.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        setMessage("Signed in. Dashboard routing will be enabled after staff profile provisioning is configured.");
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Something went wrong. Check your Supabase configuration.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="portal-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="/" aria-label="Staff Portal home">
          <span className="brand-mark">S<span>/</span></span>
          <span className="brand-name">STAFF<span>PORTAL</span></span>
        </a>
        <div className="secure-label"><span className="status-dot" /> SECURE WORKSPACE</div>
      </header>

      <section className="hero-grid">
        <div className="hero-copy">
          <div className="eyebrow"><span /> OPERATIONS CENTER <span className="eyebrow-line" /></div>
          <h1>One team.<br /><em>One standard.</em></h1>
          <p className="hero-description">Your central workspace for staff operations, assignments, updates and performance.</p>
          <div className="feature-list">
            <div className="feature"><span className="feature-icon"><ClipboardList size={18} /></span><div><b>Task control</b><small>Track assignments from start to approval.</small></div></div>
            <div className="feature"><span className="feature-icon"><Users size={18} /></span><div><b>Team visibility</b><small>Keep roles, people and responsibilities clear.</small></div></div>
            <div className="feature"><span className="feature-icon"><Activity size={18} /></span><div><b>Live operations</b><small>Stay up to date with staff activity.</small></div></div>
          </div>
          <div className="hero-foot"><Shield size={15} /> ROLE-BASED ACCESS CONTROL <span /> BUILT FOR YOUR TEAM</div>
        </div>

        <div className="auth-wrap">
          <div className="auth-card">
            <div className="card-topline"><span>STAFF ACCESS</span><span className="card-code">AUTH / 001</span></div>
            <div className="auth-heading">
              <div className="auth-icon"><LockKeyhole size={21} /></div>
              <h2>{mode === "login" ? "Welcome back" : "Create access"}</h2>
              <p>{mode === "login" ? "Sign in to continue to your workspace." : "Register with your approved staff email."}</p>
            </div>
            <div className="mode-switch">
              <button className={mode === "login" ? "active" : ""} onClick={() => { setMode("login"); setMessage(""); }}>SIGN IN</button>
              <button className={mode === "signup" ? "active" : ""} onClick={() => { setMode("signup"); setMessage(""); }}>SIGN UP</button>
            </div>
            <form onSubmit={submit}>
              <label htmlFor="email">EMAIL ADDRESS</label>
              <div className="input-wrap"><Mail size={17} /><input id="email" type="email" autoComplete="email" placeholder="name@example.com" value={email} onChange={e => setEmail(e.target.value)} required /></div>
              <div className="password-label"><label htmlFor="password">PASSWORD</label>{mode === "login" && <button type="button" className="text-button" onClick={() => setMessage("Ask an administrator for a password reset link, or configure Supabase password recovery.")}>FORGOT?</button>}</div>
              <div className="input-wrap"><LockKeyhole size={17} /><input id="password" type={showPassword ? "text" : "password"} autoComplete={mode === "login" ? "current-password" : "new-password"} placeholder="Enter your password" value={password} onChange={e => setPassword(e.target.value)} minLength={8} required /><button type="button" className="eye-button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div>
              <button className="submit-button" disabled={busy} type="submit">{busy ? "PLEASE WAIT..." : mode === "login" ? "ACCESS WORKSPACE" : "REQUEST ACCOUNT"} <ArrowRight size={17} /></button>
            </form>
            {message && <div className="notice" role="status">{message}</div>}
            <div className="auth-bottom"><span><CheckCircle2 size={14} /> ENCRYPTED SESSION</span><span>STAFF ONLY</span></div>
          </div>
          <p className="access-note"><Zap size={14} /> Access is provisioned by your Discord staff role and administrator approval.</p>
        </div>
      </section>

      <footer className="footer"><span>© {new Date().getFullYear()} STAFF PORTAL</span><span>OPERATIONS · TRUST · ACCOUNTABILITY</span><span className="footer-live"><i /> SYSTEM READY</span></footer>
    </main>
  );
}
