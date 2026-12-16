"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Headphones, Search, Play, Heart, Music2, Sparkles, Menu } from "lucide-react";

const categories = [
  { name: "All celebrations", emoji: "✨" },
  { name: "Wedding", emoji: "💍" },
  { name: "Haldi", emoji: "🌼" },
  { name: "Mehendi", emoji: "🌿" },
  { name: "Sangeet", emoji: "💃" },
  { name: "Birthday", emoji: "🎂" },
  { name: "Engagement", emoji: "💖" },
];

const playlists = [
  { title: "The Big Fat Indian Wedding", event: "Wedding", language: "Hindi", songs: 32, time: "1 hr 48 min", mood: "Full-on celebration", color: "rose", emoji: "💍", tracks: "London Thumakda · Gallan Goodiyaan" },
  { title: "Haldi Hai!", event: "Haldi", language: "Hindi", songs: 24, time: "1 hr 12 min", mood: "Sunshine & marigolds", color: "yellow", emoji: "🌼", tracks: "Navrai Majhi · Gud Naal Ishq Mitha" },
  { title: "Mehendi Nights", event: "Mehendi", language: "Hindi", songs: 28, time: "1 hr 26 min", mood: "Pretty, playful & filmy", color: "green", emoji: "🌿", tracks: "Mehndi Laga Ke Rakhna · Cutiepie" },
  { title: "Dance Floor Dhamaal", event: "Sangeet", language: "Hindi + Punjabi", songs: 36, time: "2 hr 05 min", mood: "No sitting allowed", color: "purple", emoji: "🪩", tracks: "Kala Chashma · Aankh Marey" },
  { title: "Birthday Bash", event: "Birthday", language: "Hindi", songs: 22, time: "58 min", mood: "Make a wish, then dance", color: "blue", emoji: "🎂", tracks: "Baar Baar Din Ye Aaye · Abhi Toh Party" },
  { title: "Made for Each Other", event: "Engagement", language: "Hindi + Punjabi", songs: 20, time: "1 hr 03 min", mood: "A little romance", color: "peach", emoji: "💖", tracks: "Ranjha · Raataan Lambiyan" },
];

const occasions = [
  { title: "Wedding", subtitle: "The grand celebration", emoji: "💍", color: "occasion-rose" },
  { title: "Haldi", subtitle: "A little sunshine", emoji: "🌼", color: "occasion-yellow" },
  { title: "Mehendi", subtitle: "Colourful & carefree", emoji: "🌿", color: "occasion-green" },
  { title: "Sangeet", subtitle: "Dance like nobody's watching", emoji: "💃", color: "occasion-purple" },
  { title: "Birthday", subtitle: "It's your day!", emoji: "🎂", color: "occasion-blue" },
  { title: "Engagement", subtitle: "The beginning of forever", emoji: "💖", color: "occasion-peach" },
];

export default function Home() {
  const [active, setActive] = useState("All celebrations");
  const [query, setQuery] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [language, setLanguage] = useState("All languages");
  const [selectedPlaylist, setSelectedPlaylist] = useState<string | null>(null);

  const filtered = useMemo(() => playlists.filter((playlist) => {
    const matchesCategory = active === "All celebrations" || playlist.event === active;
    const matchesLanguage = language === "All languages" || playlist.language.includes(language);
    const searchableText = [playlist.title, playlist.event, playlist.mood, playlist.tracks, playlist.language].join(" ").toLowerCase();
    const matchesSearch = searchableText.includes(query.trim().toLowerCase());
    return matchesCategory && matchesLanguage && matchesSearch;
  }), [active, language, query]);

  const selected = playlists.find((playlist) => playlist.title === selectedPlaylist);

  const chooseCategory = (name: string) => {
    setActive(name);
    document.getElementById("playlists")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main>
      <nav className="navbar">
        <a className="brand" href="#"><span className="brand-mark"><Music2 size={21} /></span><span>gana<span className="brand-accent">bajana</span><i>.</i></span></a>
        <div className={`nav-links ${mobileMenu ? "nav-open" : ""}`}>
          <a href="#occasions">Explore occasions</a>
          <a href="#playlists">Playlists</a>
          <a href="#about">Our vibe</a>
        </div>
        <a className="nav-cta" href="#playlists">Find your music <ArrowRight size={16} /></a>
        <button className="mobile-toggle" aria-label="Toggle menu" onClick={() => setMobileMenu(!mobileMenu)}><Menu /></button>
      </nav>

      <section className="hero">
        <div className="hero-glow glow-one" /><div className="hero-glow glow-two" />
        <div className="hero-content">
          <div className="eyebrow"><Sparkles size={14} /> EVERY CELEBRATION HAS A SOUNDTRACK</div>
          <h1>Make every moment<br />sound <span>like a celebration.</span></h1>
          <p className="hero-copy">From the first Haldi splash to the last dance at the wedding. Find the perfect music for every moment that matters.</p>
          <div className="hero-actions">
            <a href="#occasions" className="primary-button">Explore music <ArrowRight size={17} /></a>
            <a href="#playlists" className="text-button"><Play size={15} fill="currentColor" /> Browse playlists</a>
          </div>
          <div className="hero-note"><span className="avatar-stack"><b>🎶</b><b>🥁</b><b>💃</b></span><span>For the moments you'll remember forever</span></div>
        </div>
        <div className="hero-art" aria-label="Celebration music illustration">
          <div className="art-sun" />
          <div className="art-card card-back"><span>♪</span></div>
          <div className="art-card card-front"><div className="record"><div className="record-center">♫</div></div><div className="art-card-label">DANCE<br />LIKE IT'S<br /><em>YOUR DAY.</em></div></div>
          <span className="float-note note-one">♫</span><span className="float-note note-two">✳</span><span className="float-note note-three">✦</span>
          <div className="art-caption"><Headphones size={16} /> YOUR CELEBRATION, YOUR SOUND</div>
        </div>
        <div className="hero-bottom"><span>01 / THE CELEBRATION STARTS HERE</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="occasion-section section-wrap" id="occasions">
        <div className="section-heading">
          <div><span className="section-kicker">PICK YOUR OCCASION</span><h2>What's the <em>celebration?</em></h2></div>
          <p>Every function has its own vibe.<br />We've got the music for all of them.</p>
        </div>
        <div className="occasion-grid">
          {occasions.map((item) => <button key={item.title} className={`occasion-card ${item.color}`} onClick={() => chooseCategory(item.title)}>
            <span className="occasion-emoji">{item.emoji}</span><span className="occasion-arrow"><ArrowRight size={17} /></span>
            <strong>{item.title}</strong><small>{item.subtitle}</small>
          </button>)}
        </div>
      </section>

      <section className="playlist-section" id="playlists">
        <div className="section-wrap">
          <div className="section-heading playlist-heading">
            <div><span className="section-kicker">HANDPICKED FOR YOUR BIG DAYS</span><h2>Play the <em>perfect vibe.</em></h2></div>
            <div className="search-box"><Search size={17} /><input aria-label="Search playlists" placeholder="Search an occasion or vibe..." value={query} onChange={(e) => setQuery(e.target.value)} /></div>
          </div>
          <div className="filter-row" aria-label="Filter by occasion">{categories.map((item) => <button key={item.name} onClick={() => setActive(item.name)} aria-pressed={active === item.name} className={active === item.name ? "filter-chip active" : "filter-chip"}>{item.emoji} {item.name}</button>)}</div>
          <div className="language-row"><span>LANGUAGE</span>{["All languages", "Hindi", "Punjabi"].map((item) => <button key={item} onClick={() => setLanguage(item)} aria-pressed={language === item} className={language === item ? "language-chip active" : "language-chip"}>{item}</button>)}</div>
          <div className="playlist-grid">
            {filtered.map((item) => <article className="playlist-card" key={item.title}>
              <div className={`playlist-art art-${item.color}`}><span className="playlist-emoji">{item.emoji}</span><span className="playlist-stamp">GB <i>♫</i></span><button className="play-button" onClick={() => setSelectedPlaylist(item.title)} aria-label={`View tracks in ${item.title}`}><Play size={18} fill="currentColor" /></button></div>
              <div className="playlist-info"><div className="playlist-meta">{item.event.toUpperCase()} <span>·</span> {item.songs} SONGS</div><h3>{item.title}</h3><p>{item.mood}</p><div className="track-line">{item.tracks}</div></div>
            </article>)}
          </div>
          {filtered.length === 0 && <div className="empty-state">No playlists match those filters. Try another language or occasion.</div>}
          {selected && <div className="track-details"><div><span className="section-kicker">PLAYLIST DETAILS</span><h3>{selected.title}</h3><p>{selected.tracks}</p><small>{selected.language} · {selected.songs} songs · {selected.time}</small></div><button onClick={() => setSelectedPlaylist(null)} aria-label="Close playlist details">Close</button></div>}
          <p className="demo-note">Playlist details are curated examples for now. Audio previews and streaming links will be added after a music provider is connected.</p>
        </div>
      </section>

      <section className="closing-section" id="about">
        <div className="closing-inner"><span className="section-kicker">LIFE IS BETTER WITH A BEAT</span><h2>Big or small,<br /><em>make it memorable.</em></h2><p>The right song turns a moment into a memory. Let's find yours.</p><a className="primary-button" href="#occasions">Find your celebration <ArrowRight size={17} /></a><span className="closing-doodle">♫ ✳ ♪</span></div>
      </section>

      <footer className="footer"><a className="brand" href="#"><span className="brand-mark"><Music2 size={19} /></span><span>gana<span className="brand-accent">bajana</span><i>.</i></span></a><span>Made for moments that matter. <b>♥</b></span><span>© 2026 Gana Bajana</span></footer>
    </main>
  );
}