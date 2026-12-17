"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Headphones, Search, Play, Pause, SkipBack, SkipForward, Volume2, ListMusic, Music2, Sparkles, Menu, X } from "lucide-react";

const occasions = [
  { title: "Wedding", subtitle: "The grand celebration", emoji: "💍", color: "occasion-rose" },
  { title: "Haldi", subtitle: "A little sunshine", emoji: "🌼", color: "occasion-yellow" },
  { title: "Mehendi", subtitle: "Colourful & carefree", emoji: "🌿", color: "occasion-green" },
  { title: "Sangeet", subtitle: "Dance like nobody's watching", emoji: "💃", color: "occasion-purple" },
  { title: "Engagement", subtitle: "The beginning of forever", emoji: "💖", color: "occasion-peach" },
  { title: "Baraat", subtitle: "Bring on the band baaja", emoji: "🥁", color: "occasion-yellow" },
  { title: "Vidaai", subtitle: "A heartfelt farewell", emoji: "🕊️", color: "occasion-blue" },
  { title: "Reception", subtitle: "An evening to remember", emoji: "🥂", color: "occasion-rose" },
  { title: "Cocktail Night", subtitle: "Glamour after dark", emoji: "✨", color: "occasion-purple" },
  { title: "Bride Entry", subtitle: "Her unforgettable moment", emoji: "👑", color: "occasion-peach" },
  { title: "Groom Entry", subtitle: "Make way for the groom", emoji: "🤵", color: "occasion-green" },
  { title: "Anniversary", subtitle: "Celebrate your forever", emoji: "❤️", color: "occasion-rose" },
  { title: "Birthday", subtitle: "It's your day!", emoji: "🎂", color: "occasion-blue" },
  { title: "Baby Shower", subtitle: "A little one on the way", emoji: "🍼", color: "occasion-yellow" },
  { title: "Puja", subtitle: "Devotion and good wishes", emoji: "🪔", color: "occasion-peach" },
  { title: "Housewarming", subtitle: "A beautiful new beginning", emoji: "🏡", color: "occasion-green" },
  { title: "Festivals", subtitle: "Traditions in full colour", emoji: "🪷", color: "occasion-purple" },
  { title: "Family Gathering", subtitle: "Together is the best place", emoji: "🧡", color: "occasion-blue" },
];

const languages = ["Hindi", "Punjabi", "Bhojpuri", "Haryanvi", "Rajasthani", "Marathi", "Gujarati", "Bengali", "Tamil", "Telugu", "Malayalam", "Kannada", "Assamese", "Odia", "Urdu"];
const moods = ["All moods", "High energy", "Romantic", "Feel good", "Traditional", "Emotional", "Chill", "Devotional"];
const genres = ["All genres", "Bollywood", "Folk", "Bhangra", "Regional hits", "Indie", "Classical", "Devotional", "Pop"];

type AudioTrack = {
  id: string;
  title: string;
  artist: string;
  src: string;
  cover?: string;
};

// Add only audio files that Gana Bajana has permission to host.
// Place files inside public/music and reference them with a path such as /music/wedding/song.mp3.


const playlists = [
  { title: "The Big Fat Indian Wedding", event: "Wedding", languages: ["Hindi", "Punjabi"], songs: 32, time: "1 hr 48 min", mood: "High energy", genre: "Bollywood", color: "rose", emoji: "💍", tracks: "London Thumakda · Gallan Goodiyaan", tag: "THE BIG DAY" },
  { title: "Haldi Hai!", event: "Haldi", languages: ["Hindi", "Marathi"], songs: 24, time: "1 hr 12 min", mood: "Feel good", genre: "Folk", color: "yellow", emoji: "🌼", tracks: "Navrai Majhi · Gud Naal Ishq Mitha", tag: "SUNSHINE MIX" },
  { title: "Mehendi Nights", event: "Mehendi", languages: ["Hindi", "Punjabi"], songs: 28, time: "1 hr 26 min", mood: "Chill", genre: "Bollywood", color: "green", emoji: "🌿", tracks: "Mehndi Laga Ke Rakhna · Cutiepie", tag: "MEHENDI EDITION" },
  { title: "Dance Floor Dhamaal", event: "Sangeet", languages: ["Hindi", "Punjabi", "Haryanvi"], songs: 36, time: "2 hr 05 min", mood: "High energy", genre: "Bhangra", color: "purple", emoji: "🪩", tracks: "Kala Chashma · Aankh Marey", tag: "DANCE ALL NIGHT" },
  { title: "Birthday Bash", event: "Birthday", languages: ["Hindi", "Punjabi"], songs: 22, time: "58 min", mood: "Feel good", genre: "Pop", color: "blue", emoji: "🎂", tracks: "Baar Baar Din Ye Aaye · Abhi Toh Party", tag: "MAKE A WISH" },
  { title: "Made for Each Other", event: "Engagement", languages: ["Hindi", "Punjabi"], songs: 20, time: "1 hr 03 min", mood: "Romantic", genre: "Bollywood", color: "peach", emoji: "💖", tracks: "Ranjha · Raataan Lambiyan", tag: "THE YES MOMENT" },
  { title: "Baraat Beats", event: "Baraat", languages: ["Hindi", "Punjabi", "Haryanvi"], songs: 30, time: "1 hr 35 min", mood: "High energy", genre: "Bhangra", color: "marigold", emoji: "🥁", tracks: "Mauja Hi Mauja · Sauda Khara Khara", tag: "BAND BAAJA" },
  { title: "Aashirwad & Vidaai", event: "Vidaai", languages: ["Hindi", "Bengali"], songs: 18, time: "1 hr 02 min", mood: "Emotional", genre: "Bollywood", color: "lavender", emoji: "🕊️", tracks: "Dilbaro · Madhaniya", tag: "FROM THE HEART" },
  { title: "Reception Royale", event: "Reception", languages: ["Hindi", "English"], songs: 26, time: "1 hr 30 min", mood: "Romantic", genre: "Pop", color: "midnight", emoji: "🥂", tracks: "Perfect · Kesariya", tag: "AFTER THE VOWS" },
  { title: "Desi Cocktail Club", event: "Cocktail Night", languages: ["Hindi", "Punjabi"], songs: 28, time: "1 hr 42 min", mood: "High energy", genre: "Pop", color: "plum", emoji: "✨", tracks: "Bijlee Bijlee · What Jhumka?", tag: "AFTER DARK" },
  { title: "A Royal Entrance", event: "Bride Entry", languages: ["Hindi", "Punjabi"], songs: 16, time: "52 min", mood: "Romantic", genre: "Bollywood", color: "rose", emoji: "👑", tracks: "Din Shagna Da · Ranjha", tag: "HER MOMENT" },
  { title: "Groom's Grand Entry", event: "Groom Entry", languages: ["Hindi", "Punjabi"], songs: 16, time: "49 min", mood: "High energy", genre: "Bhangra", color: "midnight", emoji: "🤵", tracks: "Azeemo Shaan Shahenshah · Tenu Leke", tag: "HIS MOMENT" },
  { title: "Forever & Always", event: "Anniversary", languages: ["Hindi", "Tamil"], songs: 24, time: "1 hr 20 min", mood: "Romantic", genre: "Indie", color: "peach", emoji: "❤️", tracks: "Tum Se Hi · Vaseegara", tag: "LOVE NOTES" },
  { title: "Little Star Celebration", event: "Baby Shower", languages: ["Hindi", "Marathi"], songs: 20, time: "1 hr 05 min", mood: "Feel good", genre: "Pop", color: "blue", emoji: "🍼", tracks: "Madhaniya · Laadki", tag: "LITTLE MIRACLE" },
  { title: "Shubh Aarambh", event: "Puja", languages: ["Hindi", "Gujarati", "Marathi"], songs: 25, time: "1 hr 18 min", mood: "Devotional", genre: "Devotional", color: "saffron", emoji: "🪔", tracks: "Shendur Lal Chadhayo · Jai Ganesh", tag: "AUSPICIOUS NOTES" },
  { title: "Ghar Aaya Mera Pardesi", event: "Housewarming", languages: ["Hindi", "Gujarati"], songs: 19, time: "1 hr 04 min", mood: "Traditional", genre: "Folk", color: "green", emoji: "🏡", tracks: "Ghar More Pardesiya · Mor Bani", tag: "NEW BEGINNINGS" },
  { title: "Rang Barse", event: "Festivals", languages: ["Hindi", "Bhojpuri", "Bengali"], songs: 31, time: "1 hr 44 min", mood: "Feel good", genre: "Regional hits", color: "marigold", emoji: "🪷", tracks: "Rang Barse · Dholida", tag: "FESTIVE FAVOURITES" },
  { title: "Apno Ka Jashn", event: "Family Gathering", languages: ["Hindi", "Tamil", "Telugu"], songs: 27, time: "1 hr 29 min", mood: "Traditional", genre: "Folk", color: "lavender", emoji: "🧡", tracks: "Gallan Goodiyaan · Butta Bomma", tag: "TOGETHER TIME" },
];

export default function Home() {
  const [active, setActive] = useState("All celebrations");
  const [query, setQuery] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [language, setLanguage] = useState("All languages");
  const [mood, setMood] = useState("All moods");
  const [genre, setGenre] = useState("All genres");
  const [selectedPlaylist, setSelectedPlaylist] = useState<string | null>(null);
  const [queue, setQueue] = useState<AudioTrack[]>([]);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [playerMessage, setPlayerMessage] = useState("Choose a playlist to see its available tracks.");
  const [audioLibrary, setAudioLibrary] = useState<Record<string, AudioTrack[]>>({});
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentTrack = queue[trackIndex] ?? null;

  const filtered = useMemo(() => playlists.filter((playlist) => {
    const matchesCategory = active === "All celebrations" || playlist.event === active;
    const matchesLanguage = language === "All languages" || playlist.languages.includes(language);
    const matchesMood = mood === "All moods" || playlist.mood === mood;
    const matchesGenre = genre === "All genres" || playlist.genre === genre;
    const searchableText = [playlist.title, playlist.event, playlist.mood, playlist.genre, playlist.tracks, ...playlist.languages].join(" ").toLowerCase();
    return matchesCategory && matchesLanguage && matchesMood && matchesGenre && searchableText.includes(query.trim().toLowerCase());
  }), [active, language, mood, genre, query]);

  const selected = playlists.find((playlist) => playlist.title === selectedPlaylist);

  useEffect(() => {
    fetch("/music/library.json")
      .then((response) => {
        if (!response.ok) throw new Error("Music library not found");
        return response.json();
      })
      .then((library: Record<string, AudioTrack[]>) => setAudioLibrary(library))
      .catch(() => setPlayerMessage("The music library could not be loaded. Please try again later."));
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;
    audio.load();
    if (isPlaying) {
      audio.play().catch(() => {
        setIsPlaying(false);
        setPlayerMessage("This audio file could not be played. Check that the file exists and is a supported format.");
      });
    }
  }, [currentTrack]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  const startPlaylist = (event: string) => {
    const tracks = audioLibrary[event] ?? [];
    setSelectedPlaylist(playlists.find((playlist) => playlist.event === event)?.title ?? null);
    setQueue(tracks);
    setTrackIndex(0);
    setCurrentTime(0);
    setDuration(0);
    if (tracks.length === 0) {
      setIsPlaying(false);
      setPlayerMessage(`Audio for ${event} has not been added yet. Add licensed audio files to the music library to enable playback.`);
      return;
    }
    setPlayerMessage("");
    setIsPlaying(true);
  };

  const togglePlayback = () => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(() => {
        setPlayerMessage("Playback could not start. Please check the audio file.");
      });
    }
  };

  const changeTrack = (direction: number) => {
    if (!queue.length) return;
    const nextIndex = (trackIndex + direction + queue.length) % queue.length;
    setTrackIndex(nextIndex);
    setCurrentTime(0);
    setDuration(0);
    setIsPlaying(true);
  };

  const formatTime = (seconds: number) => {
    if (!Number.isFinite(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${String(secs).padStart(2, "0")}`;
  };
  const chooseCategory = (name: string) => {
    setActive(name);
    document.getElementById("playlists")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main>
      <nav className="navbar">
        <a className="brand" href="#"><span className="brand-mark"><Music2 size={21} /></span><span>gana<span className="brand-accent">bajana</span><i>.</i></span></a>
        <div className={`nav-links ${mobileMenu ? "nav-open" : ""}`}>
          <a href="#occasions" onClick={() => setMobileMenu(false)}>Explore occasions</a>
          <a href="#playlists" onClick={() => setMobileMenu(false)}>Playlists</a>
          <a href="#about" onClick={() => setMobileMenu(false)}>Our vibe</a>
        </div>
        <a className="nav-cta" href="#playlists">Find your music <ArrowRight size={16} /></a>
        <button className="mobile-toggle" aria-label="Toggle menu" onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X /> : <Menu />}</button>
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
          <div className="art-sun" /><div className="art-card card-back"><span>♪</span></div>
          <div className="art-card card-front"><div className="record"><div className="record-center">♫</div></div><div className="art-card-label">DANCE<br />LIKE IT'S<br /><em>YOUR DAY.</em></div></div>
          <span className="float-note note-one">♫</span><span className="float-note note-two">✳</span><span className="float-note note-three">✦</span>
          <div className="art-caption"><Headphones size={16} /> YOUR CELEBRATION, YOUR SOUND</div>
        </div>
        <div className="hero-bottom"><span>01 / THE CELEBRATION STARTS HERE</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="occasion-section section-wrap" id="occasions">
        <div className="section-heading">
          <div><span className="section-kicker">PICK YOUR OCCASION</span><h2>What's the <em>celebration?</em></h2></div>
          <p>From wedding rituals to family milestones.<br />Find a soundtrack for every gathering.</p>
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
          <div className="filter-row" aria-label="Filter by occasion">
            <button onClick={() => setActive("All celebrations")} aria-pressed={active === "All celebrations"} className={active === "All celebrations" ? "filter-chip active" : "filter-chip"}>✨ All celebrations</button>
            {occasions.map((item) => <button key={item.title} onClick={() => setActive(item.title)} aria-pressed={active === item.title} className={active === item.title ? "filter-chip active" : "filter-chip"}>{item.emoji} {item.title}</button>)}
          </div>
          <div className="filter-panel">
            <div className="filter-group"><span>LANGUAGE</span><div className="filter-options">{["All languages", ...languages].map((item) => <button key={item} onClick={() => setLanguage(item)} aria-pressed={language === item} className={language === item ? "language-chip active" : "language-chip"}>{item}</button>)}</div></div>
            <div className="filter-group"><span>MOOD</span><div className="filter-options">{moods.map((item) => <button key={item} onClick={() => setMood(item)} aria-pressed={mood === item} className={mood === item ? "language-chip active" : "language-chip"}>{item}</button>)}</div></div>
            <div className="filter-group"><span>GENRE</span><div className="filter-options">{genres.map((item) => <button key={item} onClick={() => setGenre(item)} aria-pressed={genre === item} className={genre === item ? "language-chip active" : "language-chip"}>{item}</button>)}</div></div>
          </div>
          <div className="results-line"><span>{filtered.length} PLAYLIST{filtered.length === 1 ? "" : "S"} TO EXPLORE</span><button onClick={() => { setActive("All celebrations"); setLanguage("All languages"); setMood("All moods"); setGenre("All genres"); setQuery(""); }}>Reset filters</button></div>
          <div className="playlist-grid">
            {filtered.map((item, index) => <article className="playlist-card" key={item.title}>
              <div className={`playlist-art art-${item.color}`}>
                <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
                <span className="art-index">GB / {String(index + 1).padStart(2, "0")}</span>
                <span className="playlist-emoji">{item.emoji}</span>
                <span className="art-title">{item.tag}</span>
                <span className="playlist-stamp">GANA<br />BAJANA</span>
                <button className="play-button" onClick={() => startPlaylist(item.event)} aria-label={`Play ${item.title}`}><Play size={17} fill="currentColor" /></button>
              </div>
              <div className="playlist-info"><div className="playlist-meta">{item.event.toUpperCase()} <span>·</span> {item.songs} SONGS</div><h3>{item.title}</h3><p>{item.mood} · {item.genre}</p><div className="track-line">{item.languages.join(" / ")} · {item.time}</div><button className="playlist-load-link" onClick={() => startPlaylist(item.event)}>Play this playlist <Play size={12} fill="currentColor" /></button></div>
            </article>)}
          </div>
          {filtered.length === 0 && <div className="empty-state">No playlists match those filters. Try another language, mood or genre.</div>}
          {selected && <div className="track-details"><div><span className="section-kicker">PLAYLIST DETAILS</span><h3>{selected.title}</h3><p>{selected.tracks}</p><small>{selected.languages.join(" / ")} · {selected.songs} songs · {selected.time}</small><button className="playlist-load-link" onClick={() => startPlaylist(selected.event)}>Play playlist <Play size={12} fill="currentColor" /></button></div><button onClick={() => setSelectedPlaylist(null)} aria-label="Close playlist details">Close</button></div>}
          <section className="hosted-player-panel" aria-label="Gana Bajana hosted music player">
            <div className="hosted-player-heading"><span className="section-kicker">THE GANA BAJANA PLAYER</span><h3>Your music, all in one place.</h3><p>Play audio hosted by Gana Bajana. Select a celebration above to load its available tracks.</p></div>
            <div className="hosted-player-main">
              <div className="hosted-cover"><Music2 size={34} /><span>GANA<br />BAJANA</span></div>
              <div className="hosted-track-details">
                <strong>{currentTrack?.title ?? "Nothing playing yet"}</strong>
                <span>{currentTrack?.artist ?? (selectedPlaylist ?? "Choose a celebration playlist")}</span>
                <div className="hosted-progress">
                  <span>{formatTime(currentTime)}</span>
                  <input aria-label="Track progress" type="range" min="0" max={duration || 0} step="1" value={Math.min(currentTime, duration || 0)} disabled={!currentTrack || !duration} onChange={(event) => { const next = Number(event.target.value); if (audioRef.current) audioRef.current.currentTime = next; setCurrentTime(next); }} />
                  <span>{formatTime(duration)}</span>
                </div>
                <div className="hosted-controls">
                  <button aria-label="Previous track" disabled={!currentTrack || queue.length < 2} onClick={() => changeTrack(-1)}><SkipBack size={17} fill="currentColor" /></button>
                  <button className="hosted-main-control" aria-label={isPlaying ? "Pause" : "Play"} disabled={!currentTrack} onClick={togglePlayback}>{isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}</button>
                  <button aria-label="Next track" disabled={!currentTrack || queue.length < 2} onClick={() => changeTrack(1)}><SkipForward size={17} fill="currentColor" /></button>
                </div>
              </div>
              <label className="hosted-volume"><Volume2 size={16} /><input aria-label="Volume" type="range" min="0" max="1" step="0.05" value={volume} onChange={(event) => setVolume(Number(event.target.value))} /></label>
            </div>
            {playerMessage && <p className="hosted-player-message" role="status">{playerMessage}</p>}
            {currentTrack && <p className="hosted-queue-note">Track {trackIndex + 1} of {queue.length}</p>}
            <audio ref={audioRef} src={currentTrack?.src} preload="metadata" onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)} onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)} onEnded={() => { if (trackIndex < queue.length - 1) changeTrack(1); else setIsPlaying(false); }} onError={() => { setIsPlaying(false); setPlayerMessage("We couldn't load this audio file. Verify its path in the music library."); }} />
          </section>
          <p className="demo-note">The player is ready for licensed audio. No copyrighted songs are bundled with this site. Add your audio files and track details to the music library to make playlists playable.</p>
        </div>
      </section>

      <section className="closing-section" id="about">
        <div className="closing-inner"><span className="section-kicker">LIFE IS BETTER WITH A BEAT</span><h2>Big or small,<br /><em>make it memorable.</em></h2><p>The right song turns a moment into a memory. Let's find yours.</p><a className="primary-button" href="#occasions">Find your celebration <ArrowRight size={17} /></a><span className="closing-doodle">♫ ✳ ♪</span></div>
      </section>

      <footer className="footer"><a className="brand" href="#"><span className="brand-mark"><Music2 size={19} /></span><span>gana<span className="brand-accent">bajana</span><i>.</i></span></a><span>Made for moments that matter. <b>♥</b></span><span>© 2026 Gana Bajana</span></footer>
    </main>
  );
}
