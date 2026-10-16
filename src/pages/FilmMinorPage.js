import React, { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import {
  Play,
  Film,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  X,
  ExternalLink,
} from "lucide-react";
import { db } from "../firebaseConfig";
import { logSocialLinkClick } from "../firebaseUtils";

// Smart YouTube thumbnail component that prefers 16:9 maxresdefault and falls back gracefully
// without cropping 4:3 custom poster art like "House Call".
const FilmThumbnail = ({ videoId, alt, className = "" }) => {
  const [useFallback, setUseFallback] = useState(false);

  const src = useFallback
    ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
    : `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;

  const handleLoad = (e) => {
    // YouTube returns a tiny 120x90 placeholder if maxresdefault doesn't exist
    if (!useFallback && e.target.naturalWidth <= 120) {
      setUseFallback(true);
    }
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#090b13]">
      {useFallback && (
        <img
          src={src}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover scale-125 blur-xl opacity-45 select-none pointer-events-none"
        />
      )}
      <img
        src={src}
        alt={alt}
        onLoad={handleLoad}
        onError={() => !useFallback && setUseFallback(true)}
        className={`relative z-10 w-full h-full ${
          useFallback ? "object-contain" : "object-cover"
        } ${className}`}
      />
    </div>
  );
};

const YouTubeEmbed = ({ videoId }) => {
  return (
    <div className="relative w-full h-full bg-black">
      <iframe
        className="absolute inset-0 w-full h-full"
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
};

const FilmMinorPage = () => {
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentFilm, setCurrentFilm] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const fetchFilms = async () => {
      try {
        const filmsRef = collection(db, "films");
        const snapshot = await getDocs(filmsRef);
        const filmsData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setFilms(filmsData);
      } catch (error) {
        console.error("Error fetching films:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFilms();
  }, []);

  // Reset theater playback when switching films
  useEffect(() => {
    setIsPlaying(false);
  }, [currentFilm]);

  const getYouTubeId = (url) => {
    if (!url) return "";
    const match = url.match(
      /(?:youtu\.be\/|youtube\.com(?:\/embed\/|\/v\/|\/watch\?v=|\/user\/\S+|\/ytscreeningroom\?v=|\/sandalsResorts#\w\/\w\/.*\/))([^/&?]{10,12})/
    );
    return match && match[1];
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-24 px-6 md:px-12 max-w-7xl mx-auto space-y-8 animate-pulse">
        <div className="h-[480px] rounded-2xl bg-white/[0.04] border border-white/10" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="aspect-video rounded-xl bg-white/[0.04] border border-white/10"
            />
          ))}
        </div>
      </div>
    );
  }

  const currentFilmData = films[currentFilm];
  const currentVideoId = currentFilmData
    ? getYouTubeId(currentFilmData.youtubeUrl)
    : "";
  const hasBehindTheScenes = Boolean(
    currentFilmData?.behindTheScenes &&
      currentFilmData.behindTheScenes.trim().length > 0
  );

  return (
    <div className="min-h-screen pt-16">
      {/* Disney+ Premiere Feature Showcase */}
      <div className="max-w-[1600px] mx-auto px-4 md:px-12 pt-5">
        <div
          className="relative w-full rounded-2xl overflow-hidden disney-card-shadow border border-white/15 bg-[#090b13]"
          style={{ height: "clamp(420px, 64vh, 640px)" }}
        >
          {isPlaying && currentVideoId ? (
            /* Active Unobstructed Theater Player Mode */
            <div className="relative w-full h-full bg-black">
              <YouTubeEmbed videoId={currentVideoId} />
              <button
                onClick={() => setIsPlaying(false)}
                className="absolute top-4 right-4 z-30 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#090b13]/85 hover:bg-[#090b13] text-white text-xs font-extrabold uppercase tracking-wider border border-white/20 backdrop-blur-md transition-colors shadow-lg"
              >
                <X size={15} />
                <span>Exit Player</span>
              </button>
            </div>
          ) : (
            /* Disney+ Movie Feature Banner Mode (No YouTube iframe UI overlap!) */
            <>
              {/* High-Res Still Backdrop */}
              {currentVideoId && (
                <div className="absolute inset-0">
                  <FilmThumbnail
                    videoId={currentVideoId}
                    alt={currentFilmData?.title}
                    className="scale-[1.02]"
                  />
                </div>
              )}

              {/* Multi-Stop Disney+ Gradients */}
              <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#090b13] via-[#090b13]/90 via-45% to-transparent" />
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#090b13] via-[#090b13]/40 to-transparent" />

              {/* Left Feature Info */}
              <div className="relative z-20 h-full flex flex-col justify-end md:justify-center px-6 sm:px-12 md:px-16 pb-12 md:pb-8 max-w-3xl">
                {currentFilmData && (
                  <>
                    {/* Metadata Strip */}
                    <div className="flex flex-wrap items-center gap-2.5 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#00b4d8]/20 border border-[#00b4d8]/40 text-[#38bdf8] text-[11px] font-extrabold uppercase tracking-[0.14em]">
                        <Film size={12} />
                        Purdue Film &amp; Video Studies
                      </span>
                      {currentFilmData.date && (
                        <span className="px-2.5 py-0.5 rounded bg-white/10 border border-white/15 text-xs font-bold text-gray-200">
                          {currentFilmData.date}
                        </span>
                      )}
                      <span className="px-2 py-0.5 rounded bg-white/[0.06] border border-white/10 text-[11px] font-bold text-gray-300">
                        HD
                      </span>
                    </div>

                    {/* Film Title */}
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white mb-3 tracking-tight leading-[1.06] drop-shadow-lg">
                      {currentFilmData.title}
                    </h1>

                    {/* Synopsis */}
                    {currentFilmData.description && (
                      <p className="text-gray-200 text-sm sm:text-base md:text-lg mb-5 leading-relaxed max-w-2xl">
                        {currentFilmData.description}
                      </p>
                    )}

                    {/* Conditional Behind the Scenes (Only rendered when non-empty!) */}
                    {hasBehindTheScenes && (
                      <div className="mb-6 p-4 rounded-xl bg-white/[0.05] border border-white/10 backdrop-blur-md max-w-xl">
                        <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#38bdf8] mb-1">
                          <Clapperboard size={14} />
                          <span>Behind the Scenes</span>
                        </div>
                        <p className="text-gray-300 text-xs sm:text-sm leading-relaxed line-clamp-3">
                          {currentFilmData.behindTheScenes}
                        </p>
                      </div>
                    )}

                    {/* Action Bar */}
                    <div className="flex flex-wrap items-center gap-3.5">
                      <button
                        onClick={() => setIsPlaying(true)}
                        className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-white text-[#090b13] hover:bg-[#38bdf8] font-extrabold text-xs md:text-sm uppercase tracking-wider rounded-lg transition-colors shadow-[0_8px_25px_rgba(0,0,0,0.5)]"
                      >
                        <Play size={16} className="fill-current" />
                        <span>Watch Film</span>
                      </button>

                      {currentFilmData.youtubeUrl && (
                        <a
                          href={currentFilmData.youtubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-3.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs md:text-sm uppercase tracking-wider rounded-lg backdrop-blur-md transition-colors"
                        >
                          <span>YouTube</span>
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  </>
                )}
              </div>

              {/* Prev / Next Film Controls */}
              {films.length > 1 && (
                <>
                  {/* Desktop Side Arrows */}
                  <button
                    onClick={() =>
                      setCurrentFilm(
                        (prev) => (prev - 1 + films.length) % films.length
                      )
                    }
                    aria-label="Previous film"
                    className="hidden md:flex absolute left-3 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-black/50 hover:bg-black/80 border border-white/15 hover:border-white/40 text-white transition-all hover:scale-110 backdrop-blur-sm"
                  >
                    <ChevronLeft size={26} />
                  </button>
                  <button
                    onClick={() =>
                      setCurrentFilm((prev) => (prev + 1) % films.length)
                    }
                    aria-label="Next film"
                    className="hidden md:flex absolute right-3 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-black/50 hover:bg-black/80 border border-white/15 hover:border-white/40 text-white transition-all hover:scale-110 backdrop-blur-sm"
                  >
                    <ChevronRight size={26} />
                  </button>

                  {/* Mobile Top-Right Prev/Next Pill */}
                  <div className="flex md:hidden absolute top-4 right-4 z-30 items-center gap-1.5">
                    <button
                      onClick={() =>
                        setCurrentFilm(
                          (prev) => (prev - 1 + films.length) % films.length
                        )
                      }
                      aria-label="Previous film"
                      className="p-2 rounded-full bg-black/60 hover:bg-black/80 border border-white/20 text-white backdrop-blur-md"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      onClick={() =>
                        setCurrentFilm((prev) => (prev + 1) % films.length)
                      }
                      aria-label="Next film"
                      className="p-2 rounded-full bg-black/60 hover:bg-black/80 border border-white/20 text-white backdrop-blur-md"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>

                  {/* Slide Indicator Dots */}
                  <div className="absolute bottom-5 right-6 md:right-10 z-30 flex items-center space-x-2">
                    {films.map((f, idx) => (
                      <button
                        key={f.id || idx}
                        aria-label={`Select ${f.title}`}
                        onClick={() => setCurrentFilm(idx)}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          idx === currentFilm
                            ? "bg-white w-7"
                            : "bg-white/35 hover:bg-white/60 w-2"
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </div>

      {/* All Films Collection Grid */}
      <div className="max-w-[1600px] mx-auto px-4 md:px-12 py-12">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <h2 className="text-xl md:text-2xl font-extrabold text-white tracking-tight">
              All Short Films
            </h2>
            <span className="text-xs font-semibold text-gray-400 bg-white/[0.06] border border-white/10 px-2.5 py-0.5 rounded-full">
              {films.length}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {films.map((film, index) => {
            const vidId = getYouTubeId(film.youtubeUrl);
            const isSelected = index === currentFilm;

            return (
              <div
                key={film.id}
                onClick={() => {
                  setCurrentFilm(index);
                  setIsPlaying(true);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="group cursor-pointer flex flex-col"
              >
                <div
                  className={`aspect-video relative rounded-xl overflow-hidden bg-[#141824] disney-card-shadow group-hover:disney-card-shadow-hover border-[2px] transition-all duration-300 group-hover:scale-[1.03] ${
                    isSelected
                      ? "border-[#38bdf8] ring-2 ring-[#38bdf8]/30"
                      : "border-white/[0.12] group-hover:border-white/90"
                  }`}
                >
                  <FilmThumbnail
                    videoId={vidId}
                    alt={film.title}
                    className="opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                  />

                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/25 group-hover:bg-black/10 transition-colors">
                    <div className="w-12 h-12 rounded-full bg-[#090b13]/80 group-hover:bg-white text-white group-hover:text-[#090b13] border border-white/25 flex items-center justify-center shadow-xl transition-all duration-300 group-hover:scale-110 backdrop-blur-md">
                      <Play size={18} className="fill-current ml-0.5" />
                    </div>
                  </div>

                  {isSelected && (
                    <div className="absolute top-3 left-3 z-20 px-2.5 py-0.5 rounded bg-[#00b4d8] text-[#090b13] text-[10px] font-extrabold uppercase tracking-wider shadow">
                      Now Featured
                    </div>
                  )}
                </div>

                {/* Clean Caption Below Card */}
                <div className="mt-3 px-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-white group-hover:text-[#38bdf8] font-bold text-base truncate transition-colors">
                      {film.title}
                    </h3>
                    {film.date && (
                      <span className="text-gray-400 text-xs font-medium flex-shrink-0">
                        {film.date}
                      </span>
                    )}
                  </div>
                  {film.description && (
                    <p className="text-gray-400 text-xs truncate mt-0.5">
                      {film.description}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Letterboxd Profile Callout */}
        <div className="mt-14 pt-10 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 bg-gradient-to-r from-[#171c2b]/80 to-[#111420]/80 p-6 md:p-8 rounded-2xl border border-white/10">
          <div>
            <h3 className="text-lg font-extrabold text-white mb-1">
              Follow My Film Diary on Letterboxd
            </h3>
            <p className="text-gray-400 text-sm">
              Reviews, ratings, and favorite cinema inspirations that shape how
              I think about pacing and storytelling.
            </p>
          </div>
          <a
            href="https://letterboxd.com/bharrell1013/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-3 px-6 py-3.5 bg-[#14181C] hover:bg-[#20262C] rounded-xl text-white font-bold text-sm transition-all shadow-lg border border-white/15 hover:border-white/40 flex-shrink-0"
            onClick={() =>
              logSocialLinkClick(
                "Letterboxd (Film Page)",
                "https://letterboxd.com/bharrell1013/"
              )
            }
          >
            <img
              src="https://firebasestorage.googleapis.com/v0/b/wbrh-plus.firebasestorage.app/o/about-me%2Fletterboxd_logo.png?alt=media&token=3f4cdd7f-5f6f-4b5d-978f-2c427a367962"
              alt="Letterboxd"
              className="w-5 h-5 object-contain"
            />
            <span>View My Letterboxd</span>
            <ExternalLink size={14} className="text-gray-400" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default FilmMinorPage;
