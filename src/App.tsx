
import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import {
  Home,
  MessageCircle,
  UserRound,
  ShieldCheck,
  LogOut,
  Users
} from "lucide-react";
import { supabase } from "./utils/supabase";

type Tab = "home" | "chat" | "profile";

export default function App() {
  const [tab, setTab] = useState<Tab>("home");
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [authLoading, setAuthLoading] = useState(false);
  const [isSignup, setIsSignup] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      setLoading(false);
    });

    const { data: listener } =
      supabase.auth.onAuthStateChange((_event, session) => {
        setUser(session?.user ?? null);
      });

    return () => listener.subscription.unsubscribe();
  }, []);

  async function handleAuth(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setMessage("");
    setAuthLoading(true);

    try {
      if (isSignup) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { display_name: name }
          }
        });

        if (error) throw error;

        if (data.session) {
          setMessage("Account created successfully!");
        } else {
          setMessage("Account created. Please verify your email.");
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password
        });

        if (error) throw error;
        setMessage("Login successful!");
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleLogout() {
    const { error } = await supabase.auth.signOut();
    if (error) {
      setError(error.message);
      return;
    }
    setUser(null);
    setMessage("Logged out successfully.");
  }

  if (loading) {
    return <div className="app">Loading MeetNova...</div>;
  }

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <span className="brand-icon">M</span>
          <span>MeetNova</span>
        </div>
        <span className="verified">
          <ShieldCheck size={16} /> Safe Community
        </span>
      </header>

      <main className="container">
        {tab === "home" && (
          <>
            <section className="hero">
              <p className="eyebrow">MEET • CONNECT • SHARE</p>
              <h1>Find your community.</h1>
              <p>
                Discover people who share your hobbies,
                interests and activities.
              </p>
            </section>

            <div className="section-heading">
              <div>
                <h2>Explore Interests</h2>
                <p>Find activities you enjoy</p>
              </div>
              <Users size={22} />
            </div>

            <div className="people-grid">
              {[
                "Music & Singing",
                "Gaming Community",
                "Sports & Fitness",
                "Art & Creativity",
                "Learning Together",
                "Photography"
              ].map((item) => (
                <article className="person-card" key={item}>
                  <h3>{item}</h3>
                  <p>Explore this interest community.</p>
                  <button
                    className="primary-btn"
                    onClick={() => setTab("chat")}
                  >
                    Explore
                  </button>
                </article>
              ))}
            </div>
          </>
        )}

        {tab === "chat" && (
          <section>
            <h1>Community</h1>
            <p className="muted">
              Community messaging features will be added
              after account and privacy setup.
            </p>
          </section>
        )}

        {tab === "profile" && (
          <section className="profile">
            <div className="avatar large">M</div>
            <h1>{user ? "Your Profile" : "Welcome to MeetNova"}</h1>

            {user ? (
              <>
                <p>{user.user_metadata?.display_name || "Member"}</p>
                <p className="muted">{user.email}</p>

                <button className="primary-btn" onClick={handleLogout}>
                  <LogOut size={16} /> Logout
                </button>
              </>
            ) : (
              <>
                <p className="muted">
                  Create your account or sign in.
                </p>

                <form onSubmit={handleAuth}>
                  {isSignup && (
                    <input
                      type="text"
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  )}

                  <input
                    type="email"
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />

                  <input
                    type="password"
                    placeholder="Password (minimum 8 characters)"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    minLength={8}
                    required
                  />

                  <button
                    className="primary-btn"
                    type="submit"
                    disabled={authLoading}
                  >
                    {authLoading
                      ? "Please wait..."
                      : isSignup
                      ? "Create Account"
                      : "Login"}
                  </button>
                </form>

                <button onClick={() => {
                  setIsSignup(!isSignup);
                  setError("");
                  setMessage("");
                }}>
                  {isSignup
                    ? "Already have an account? Login"
                    : "New here? Create Account"}
                </button>
              </>
            )}

            {error && <p style={{ color: "red" }}>{error}</p>}
            {message && <p>{message}</p>}
          </section>
        )}
      </main>

      <nav className="bottom-nav">
        <button
          className={tab === "home" ? "active" : ""}
          onClick={() => setTab("home")}
        >
          <Home />
          <span>Home</span>
        </button>

        <button
          className={tab === "chat" ? "active" : ""}
          onClick={() => setTab("chat")}
        >
          <MessageCircle />
          <span>Community</span>
        </button>

        <button
          className={tab === "profile" ? "active" : ""}
          onClick={() => setTab("profile")}
        >
          <UserRound />
          <span>Profile</span>
        </button>
      </nav>
    </div>
  );
}
