"use client";

import { motion, type MotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import ContentContainer from "@/components/common-ui/containers/ContentContainer";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Volume2, VolumeX, CheckCircle2, Film, ArrowRight, Maximize2, Minimize2 } from "lucide-react";

type VideoSectionProps = {
  className?: string;
  videoClassName?: string;
  src?: string;
  poster?: string;
  motionProps?: MotionProps;
}

const defaultMotion: MotionProps = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.6, ease: "easeOut" },
};

export default function VideoSection({
  className,
  videoClassName,
  src = "/videos/srinivas-tv-edit.mp4",
  poster,
  motionProps,
}: VideoSectionProps) {
  const [videoError, setVideoError] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleFullscreenChange = () => {
      const doc = document as Document & { webkitFullscreenElement?: Element | null };
      setIsFullscreen(Boolean(doc.fullscreenElement || doc.webkitFullscreenElement));
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("webkitfullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      document.removeEventListener("webkitfullscreenchange", handleFullscreenChange);
    };
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (videoRef.current) {
      const nextMuted = !isMuted;
      videoRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
      if (!nextMuted && videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const toggleFullscreen = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const container = playerContainerRef.current as
      | (HTMLDivElement & { webkitRequestFullscreen?: () => Promise<void> | void })
      | null;
    const video = videoRef.current as
      | (HTMLVideoElement & {
          webkitEnterFullscreen?: () => void;
          webkitExitFullscreen?: () => void;
        })
      | null;
    const doc = document as Document & {
      webkitFullscreenElement?: Element | null;
      webkitExitFullscreen?: () => Promise<void> | void;
    };

    try {
      if (doc.fullscreenElement || doc.webkitFullscreenElement) {
        if (doc.exitFullscreen) {
          await doc.exitFullscreen();
        } else if (doc.webkitExitFullscreen) {
          await doc.webkitExitFullscreen();
        }
      } else if (container?.requestFullscreen) {
        await container.requestFullscreen();
      } else if (container?.webkitRequestFullscreen) {
        await container.webkitRequestFullscreen();
      } else if (video?.webkitEnterFullscreen) {
        video.webkitEnterFullscreen();
      }
    } catch {
      if (video?.webkitEnterFullscreen) {
        video.webkitEnterFullscreen();
      }
    }
  };

  return (
    <section className="relative py-12 md:py-16 bg-gradient-to-b from-white to-blue-50/50">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-200/50 to-transparent" />
      
      <ContentContainer className='items-center justify-center'>
        <div className="w-full flex flex-col gap-8 lg:grid lg:grid-cols-12 lg:gap-10 xl:gap-12 lg:items-center">
          {/* Spotlight copy (stacked above video on mobile, left column on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col lg:col-span-5 space-y-4 lg:space-y-5 text-left"
          >
            <span className="inline-flex items-center gap-2 self-start rounded-full bg-blue-100/80 px-3.5 py-1 text-xs font-semibold tracking-wide text-blue-700 uppercase">
              <Film className="w-3.5 h-3.5" />
              Featured Clinic Film
            </span>

            <h2 className="text-2xl sm:text-3xl xl:text-4xl font-bold text-gray-900 leading-tight">
              Precision Care &amp; Confident Smiles with{" "}
              <span className="text-blue-600">Dr. Srinivas S K</span>
            </h2>

            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Step inside SAI Dental Clinic in Mayiladuthurai. Watch how
              Dr. Srinivas S K and our specialist team combine modern dental
              technology, painless techniques, and warm, patient-first care.
            </p>

            <ul className="space-y-2.5 text-sm text-gray-700">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                <span>7+ years of trusted clinical excellence in Mayiladuthurai</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Painless root canals, dental implants, braces &amp; cosmetic care</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Open everyday at Mayiladuthurai &amp; Needur branches</span>
              </li>
            </ul>

            <div className="pt-1">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors"
              >
                Book an Appointment
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          {/* Video Column */}
          <div className="w-full lg:col-span-7 space-y-4">
            <motion.div
              {...defaultMotion}
              {...motionProps}
              className={cn(
                "relative w-full max-w-[min(56rem,128vh)] lg:max-w-none mx-auto rounded-2xl overflow-hidden shadow-xl bg-gradient-to-b from-gray-900 to-gray-800 p-1.5",
                className
              )}
              whileHover={{ 
                scale: 1.01,
                transition: { duration: 0.2 }
              }}
            >
          <div className="rounded-xl overflow-hidden bg-black">
          {src && !videoError ? (
            <div
              ref={playerContainerRef}
              className={cn(
                "relative group bg-black",
                isFullscreen && "w-screen h-screen flex items-center justify-center"
              )}
            >
              <video
                ref={videoRef}
                className={cn(
                  isFullscreen
                    ? "w-full h-full object-contain bg-black"
                    : "w-full h-auto aspect-video object-contain bg-black",
                  videoClassName
                )}
                poster={poster}
                muted={isMuted}
                loop
                playsInline
                autoPlay
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onError={() => setVideoError(true)}
              >
                <source src={src} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              
              <motion.div 
                className="absolute inset-0 flex items-center justify-center cursor-pointer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                onClick={togglePlay}
              >
                <motion.div 
                  className="absolute inset-0 bg-black/0 hover:bg-black/15 transition-all duration-200"
                />
                
                {/* Play/Pause button (always visible when paused, shown on hover while playing) */}
                <motion.div
                  className={cn(
                    "relative w-16 h-16 bg-white/85 rounded-full flex items-center justify-center shadow-lg transition-opacity duration-200",
                    isPlaying ? "opacity-0 group-hover:opacity-100" : "opacity-100"
                  )}
                  whileHover={{ 
                    scale: 1.08,
                    backgroundColor: "rgba(255, 255, 255, 0.95)"
                  }}
                  whileTap={{ scale: 0.92 }}
                >
                  {isPlaying ? (
                    <svg 
                      className="w-6 h-6 text-black" 
                      fill="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path d="M6 4h4v16H6zM14 4h4v16h-4z"/>
                    </svg>
                  ) : (
                    <svg 
                      className="w-6 h-6 text-black ml-0.5" 
                      fill="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  )}
                </motion.div>
              </motion.div>

              {/* Bottom-Right Controls: Sound + Fullscreen */}
              <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-20 flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                  className={cn(
                    "flex items-center gap-2 rounded-full px-3.5 py-2 text-xs sm:text-sm font-medium text-white shadow-lg backdrop-blur-sm transition-all duration-200",
                    isMuted
                      ? "bg-black/75 hover:bg-black/90"
                      : "bg-blue-600/90 hover:bg-blue-700"
                  )}
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="w-4 h-4" />
                      <span>Tap for sound</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4" />
                      <span>Sound on</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={toggleFullscreen}
                  aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                  title={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
                  className="flex items-center justify-center rounded-full bg-black/75 hover:bg-black/90 p-2 sm:p-2.5 text-white shadow-lg backdrop-blur-sm transition-all duration-200"
                >
                  {isFullscreen ? (
                    <Minimize2 className="w-4 h-4" />
                  ) : (
                    <Maximize2 className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          ) : (
            <div className="aspect-video flex items-center justify-center bg-gradient-to-br from-primary/5 to-muted">
              <motion.div 
                className="text-center text-muted-foreground"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
              >
                <div className="text-5xl mb-2">🎬</div>
                <p className="text-lg font-medium">Clinic Tour Video</p>
                <p className="text-sm mt-1">
                  {videoError ? "Video failed to load" : "Add video to public/videos/"}
                </p>
              </motion.div>
            </div>
          )}
          </div>{/* end inner dark frame */}
        </motion.div>

        <motion.div 
          className="text-center max-w-md mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <p className="text-muted-foreground text-sm">
            Click video to play/pause · Tap sound button for audio
          </p>
        </motion.div>
          </div>
        </div>
      </ContentContainer>
    </section>
  );
}