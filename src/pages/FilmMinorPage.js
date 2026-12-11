import React, { useState, useEffect, useRef } from "react";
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
import { logSocialLinkClick, logFilmInteraction } from "../firebaseUtils";
import { extractYouTubeId, sanitizeExternalUrl } from "../utils/security";

// Smart YouTube thumbnail component that prefers 16:9 maxresdefault and falls back gracefully
// without cropping 4:3 custom poster art like "House Call".
const FilmThumbnail = ({ videoId, alt, className = "" }) => {
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    setUseFallback(false);
  }, [videoId]);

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
  if (!videoId) return null;
  return (
    <div className="relative w-full h-full bg-black">
      <iframe
        className="absolute inset-0 w-full h-full"
        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
        title="YouTube video player"
        frameBorder="0"
        referrerPolicy="strict-origin-when-cross-origin"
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
  const playStartedAtRef = useRef(null);
  const touchStartX = useRef(null);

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

  const stopPlayback = (reason = "exit_button") => {
    if (isPlaying && playStartedAtRef.current) {
      const watchSeconds = Math.round(
        (Date.now() - playStartedAtRef.current) / 1000
      );
      logFilmInteraction("watch_end", films[currentFilm]?.title, {
        watch_seconds: watchSeconds,
        exit_reason: reason,
      });
      playStartedAtRef.current = null;
    }
    setIsPlaying(false);
  };

  const startPlayback = (filmData, trigger = "hero_watch_button") => {
    playStartedAtRef.current = Date.now();
    setIsPlaying(true);
    logFilmInteraction("watch_start", filmData?.title, { trigger });
  };

  // Flush watch duration if component unmounts while playing
  useEffect(() => {
    return () => {
      if (playStartedAtRef.current) {
        const watchSeconds = Math.round(
          (Date.now() - playStartedAtRef.current) / 1000
        );
        logFilmInteraction("watch_end", "film_unmount", {
          watch_seconds: watchSeconds,
          exit_reason: "route_change",
        });
        playStartedAtRef.current = null;
      }
    };
  }, []);

  const switchFilm = (nextIdx, action) => {
    if (isPlaying) stopPlayback("switch_film");
    setCurrentFilm(nextIdx);
    logFilmInteraction(action, films[nextIdx]?.title, { film_index: nextIdx });
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-20 md:pt-24 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto space-y-6 md:space-y-8 animate-pulse">
        <div className="h-[460px] md:h-[480px] rounded-2xl bg-white/[0.04] border border-white/10" />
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
    ? extractYouTubeId(currentFilmData.youtubeUrl)
    : "";
  const safeYoutubeUrl = sanitizeExternalUrl(currentFilmData?.youtubeUrl);
  const hasBehindTheScenes = Boolean(
    currentFilmData?.behindTheScenes &&
      currentFilmData.behindTheScenes.trim().length > 0
  );

  return (
    <div className="min-h-screen pt-16">
      {/* Disney+ Premiere Feature Showcase */}
      <div className="max-w-[1600px] mx-auto px-4 md:px-12 pt-3 md:pt-5">
        <div
          className={`relative w-full rounded-2xl overflow-hidden disney-card-shadow border border-white/15 bg-[#090b13] ${
            isPlaying
              ? "aspect-video md:aspect-auto md:h-[clamp(440px,64vh,640px)]"
              : "min-h-[470px] sm:min-h-[500px] md:h-[clamp(440px,64vh,640px)]"
          }`}
          onTouchStart={(e) => {
            if (!isPlaying && e.touches.length === 1) {
              touchStartX.current = e.touches[0].clientX;
            }
          }}
          onTouchEnd={(e) => {
            if (
              isPlaying ||
              touchStartX.current === null ||
              !e.changedTouches.length ||
              films.length <= 1
            )
              return;
            const dx = e.changedTouches[0].clientX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(dx) > 45) {
              if (dx < 0) {
                switchFilm((currentFilm + 1) % films.length, "swipe_next");
              } else {
                switchFilm(
                  (currentFilm - 1 + films.length) % films.length,
                  "swipe_prev"
                );
              }
            }
          }}
        >
          {isPlaying && currentVideoId ? (
            /* Active Unobstructed Theater Player Mode */
            <div className="relative w-full h-full bg-black">
              <YouTubeEmbed videoId={currentVideoId} />
              <button
                onClick={() => stopPlayback("exit_button")}
                className="absolute top-3 right-3 md:top-4 md:right-4 z-30 inline-flex items-center gap-1.5 md:gap-2 px-3.5 py-2 md:px-4 rounded-lg bg-[#090b13]/90 hover:bg-[#090b13] text-white text-xs font-extrabold uppercase tracking-wider border border-white/20 backdrop-blur-md transition-colors shadow-lg"
              >
                <X size={15} />
                <span>Exit Player</span>
              </button>
            </div>
          ) : (
            /* Disney+ Movie Feature Banner Mode */
            <>
              {/* High-Res Still Backdrop: crisp top stage on mobile, full-bleed on desktop */}
              {currentVideoId && (
                <div className="absolute inset-x-0 top-0 h-[52%] md:inset-0 md:h-full">
                  <FilmThumbnail
                    videoId={currentVideoId}
                    alt={currentFilmData?.title}
                    className="scale-[1.02]"
                  />
                </div>
              )}

              {/* Multi-Stop Disney+ Gradients (left gradient desktop-only so mobile top frame stays bright!) */}
              <div className="hidden md:block absolute inset-0 z-10 bg-gradient-to-r from-[#090b13] via-[#090b13]/90 via-45% to-transparent" />
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#090b13] via-[#090b13]/95 via-46% md:via-[#090b13]/40 to-transparent" />

              {/* Feature Info Column: Centered on mobile, left-aligned on desktop */}
              <div className="relative z-20 min-h-[470px] sm:min-h-[500px] md:min-h-0 md:h-full flex flex-col justify-end md:justify-center items-center md:items-start text-center md:text-left px-5 sm:px-10 md:px-16 pt-48 md:pt-8 pb-12 md:pb-8 max-w-3xl mx-auto md:mx-0">
                {currentFilmData && (
                  <>
                    {/* Metadata Strip */}
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-2.5 md:mb-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#00b4d8]/20 border border-[#00b4d8]/40 text-[#38bdf8] text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.12em] sm:tracking-[0.14em]">
                        <Film size={12} />
                        Purdue Film &amp; Video Studies
                      </span>
                      {currentFilmData.date && (
                        <span className="px-2.5 py-0.5 rounded bg-white/10 border border-white/15 text-[11px] sm:text-xs font-bold text-gray-200">
                          {currentFilmData.date}
                        </span>
                      )}
                      <span className="px-2 py-0.5 rounded bg-white/[0.06] border border-white/10 text-[10px] sm:text-[11px] font-bold text-gray-300">
                        HD
                      </span>
                    </div>

                    {/* Film Title */}
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white mb-2.5 md:mb-3 tracking-tight leading-[1.06] drop-shadow-lg">
                      {currentFilmData.title}
                    </h1>

                    {/* Synopsis */}
                    {currentFilmData.description && (
                      <p className="text-gray-200 text-sm sm:text-base md:text-lg mb-5 leading-relaxed max-w-2xl">
                        {currentFilmData.description}
                      </p>
                    )}

                    {/* Conditional Behind the Scenes */}
                    {hasBehindTheScenes && (
                      <div className="mb-5 md:mb-6 p-3.5 md:p-4 rounded-xl bg-white/[0.05] border border-white/10 backdrop-blur-md max-w-xl text-left">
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
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 w-full sm:w-auto">
                      <button
                        onClick={() =>
                          startPlayback(currentFilmData, "hero_watch_button")
                        }
                        className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 md:py-3.5 bg-white text-[#090b13] hover:bg-[#38bdf8] font-extrabold text-xs md:text-sm uppercase tracking-wider rounded-xl sm:rounded-lg transition-colors shadow-[0_8px_25px_rgba(0,0,0,0.5)] flex-1 sm:flex-initial"
                      >
                        <Play size={15} className="fill-current" />
                        <span>Watch Film</span>
                      </button>

                      {safeYoutubeUrl && (
                        <a
                          href={safeYoutubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            logFilmInteraction(
                              "open_youtube",
                              currentFilmData.title,
                              { target_url: safeYoutubeUrl }
                            )
                          }
                          className="inline-flex items-center justify-center gap-2 px-5 py-3 md:py-3.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs md:text-sm uppercase tracking-wider rounded-xl sm:rounded-lg backdrop-blur-md transition-colors"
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
                      switchFilm(
                        (currentFilm - 1 + films.length) % films.length,
                        "carousel_prev"
                      )
                    }
                    aria-label="Previous film"
                    className="hidden md:flex absolute left-3 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-black/50 hover:bg-black/80 border border-white/15 hover:border-white/40 text-white transition-all hover:scale-110 backdrop-blur-sm"
                  >
                    <ChevronLeft size={26} />
                  </button>
                  <button
                    onClick={() =>
                      switchFilm(
                        (currentFilm + 1) % films.length,
                        "carousel_next"
                      )
                    }
                    aria-label="Next film"
                    className="hidden md:flex absolute right-3 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-black/50 hover:bg-black/80 border border-white/15 hover:border-white/40 text-white transition-all hover:scale-110 backdrop-blur-sm"
                  >
                    <ChevronRight size={26} />
                  </button>

                  {/* Mobile Top-Right Prev/Next Pill */}
                  <div className="flex md:hidden absolute top-3.5 right-3.5 z-30 items-center gap-1.5">
                    <button
                      onClick={() =>
                        switchFilm(
                          (currentFilm - 1 + films.length) % films.length,
                          "carousel_prev"
                        )
                      }
                      aria-label="Previous film"
                      className="p-2 rounded-full bg-black/65 hover:bg-black/80 border border-white/20 text-white backdrop-blur-md"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      onClick={() =>
                        switchFilm(
                          (currentFilm + 1) % films.length,
                          "carousel_next"
                        )
                      }
                      aria-label="Next film"
                      className="p-2 rounded-full bg-black/65 hover:bg-black/80 border border-white/20 text-white backdrop-blur-md"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>

                  {/* Slide Indicator Dots (centered on mobile, bottom-right on desktop) */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:bottom-5 md:right-10 z-30 flex items-center space-x-2">
                    {films.map((f, idx) => (
                      <button
                        key={f.id || idx}
                        aria-label={`Select ${f.title}`}
                        onClick={() => switchFilm(idx, "dot_select")}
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
      <div className="max-w-[1600px] mx-auto px-4 md:px-12 py-10 md:py-12">
        <div className="flex items-center justify-between mb-5 md:mb-6">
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
            const vidId = extractYouTubeId(film.youtubeUrl);
            const isSelected = index === currentFilm;

            return (
              <div
                key={film.id}
                onClick={() => {
                  setCurrentFilm(index);
                  startPlayback(film, "film_grid_card");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="group cursor-pointer flex flex-col active:scale-[0.99] transition-transform"
              >
                <div
                  className={`aspect-video relative rounded-xl overflow-hidden bg-[#141824] disney-card-shadow group-hover:disney-card-shadow-hover border-[2px] transition-all duration-300 md:group-hover:scale-[1.03] ${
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
        <div className="mt-12 md:mt-14 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left bg-gradient-to-r from-[#171c2b]/80 to-[#111420]/80 p-6 md:p-8 rounded-2xl border border-white/10 disney-card-shadow">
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
            className="flex items-center justify-center space-x-3 px-6 py-3.5 bg-[#14181C] hover:bg-[#20262C] rounded-xl text-white font-bold text-sm transition-all shadow-lg border border-white/15 hover:border-white/40 flex-shrink-0 w-full sm:w-auto"
            onClick={() =>
              logSocialLinkClick(
                "Letterboxd",
                "https://letterboxd.com/bharrell1013/",
                "film_minor_callout"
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
