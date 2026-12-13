import { useState } from "react";
import {
  Home, MessageCircle, UserRound, Search,
  MapPin, ShieldCheck, Heart, CalendarDays,
  Phone, Video, Menu
} from "lucide-react";

type Tab = "home" | "chat" | "profile";

function App() {
  const [tab, setTab] = useState<Tab>("home");
  const [search, setSearch] = useState("");

  const people = [
    { name: "Aarav", city: "Pune", distance: "1.2 km", price: "₹300/hr", activity: "Dinner & Company" },
    { name: "Riya", city: "Pune", distance: "2.5 km", price: "₹400/hr", activity: "Dance & Events" },
    { name: "Kabir", city: "Pune", distance: "3.8 km", price: "₹250/hr", activity: "Games & Activities" }
  ];

  const chats = [
    { name: "Aarav", message: "Hello! Are you available today?" },
    { name: "Riya", message: "Let's discuss the meeting." }
  ];

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <span className="brand-icon">T</span>
          <span>TimePartner</span>
        </div>
        <span className="verified"><ShieldCheck size={16}/> Safe Connections</span>
      </header>

      <main className="container">
        {tab === "home" && (
          <>
            <section className="hero">
              <p className="eyebrow">MEET • CONNECT • EXPERIENCE</p>
              <h1>Find people.<br/><span>Share your time.</span></h1>
              <p>Discover verified adults nearby and book shared experiences.</p>
            </section>

            <div className="search">
              <Search size={19}/>
              <input
                placeholder="Search people or activities..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>

            <div className="section-heading">
              <div>
                <h2>People Nearby</h2>
                <p>Explore available profiles</p>
              </div>
              <MapPin size={21}/>
            </div>

            <div className="people-grid">
              {people.filter(p =>
                `${p.name} ${p.activity}`.toLowerCase()
                  .includes(search.toLowerCase())
              ).map(person => (
                <article className="person-card" key={person.name}>
                  <div className="avatar">
                    {person.name.charAt(0)}
                    <span className="online"/>
                  </div>
                  <div className="person-info">
                    <h3>{person.name} <ShieldCheck size={14}/></h3>
                    <p>{person.activity}</p>
                    <div className="meta">
                      <span><MapPin size={13}/>{person.distance}</span>
                      <span>{person.city}</span>
                    </div>
                    <strong>{person.price}</strong>
                  </div>
                  <button className="primary-btn"
                    onClick={() => setTab("chat")}>
                    Connect
                  </button>
                </article>
              ))}
            </div>
          </>
        )}

        {tab === "chat" && (
          <section>
            <h1>Messages</h1>
            <p className="muted">Your private conversations</p>
            {chats.map(chat => (
              <article className="chat-card" key={chat.name}>
                <div className="avatar">{chat.name[0]}</div>
                <div className="person-info">
                  <h3>{chat.name}</h3>
                  <p>{chat.message}</p>
                  <div className="call-actions">
                    <button><MessageCircle size={15}/> Chat</button>
                    <button><Phone size={15}/> Voice</button>
                    <button><Video size={15}/> Video</button>
                  </div>
                </div>
              </article>
            ))}
          </section>
        )}

        {tab === "profile" && (
          <section className="profile">
            <div className="avatar large">T</div>
            <h1>Your Profile</h1>
            <p className="muted">Sign in to manage your account.</p>
            <div className="profile-links">
              <button><UserRound/> Edit Profile</button>
              <button><CalendarDays/> Booking History</button>
              <button><Heart/> Favorites</button>
              <button><ShieldCheck/> Security & Privacy</button>
            </div>
            <p className="muted">Login and registration will be connected in the next stage.</p>
          </section>
        )}
      </main>

      <nav className="bottom-nav">
        <button className={tab === "home" ? "active" : ""}
          onClick={() => setTab("home")}>
          <Home/><span>Home</span>
        </button>
        <button className={tab === "chat" ? "active" : ""}
          onClick={() => setTab("chat")}>
          <MessageCircle/><span>Chat</span>
        </button>
        <button className={tab === "profile" ? "active" : ""}
          onClick={() => setTab("profile")}>
          <UserRound/><span>Profile</span>
        </button>
      </nav>
    </div>
  );
}

export default App;
