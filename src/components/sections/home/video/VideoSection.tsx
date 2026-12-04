"use client";

import { motion, type MotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import ContentContainer from "@/components/common-ui/containers/ContentContainer";
import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Film, ArrowRight } from "lucide-react";

type VideoSectionProps = {
  className?: string;
  videoClassName?: string;
  src?: string;
  poster?: string;
  motionProps?: MotionProps;
};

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

  return (
    <section className="relative py-12 md:py-16 bg-gradient-to-b from-white to-blue-50/50">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-200/50 to-transparent" />

      <ContentContainer className="items-center justify-center">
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
          <div className="w-full lg:col-span-7">
            <motion.div
              {...defaultMotion}
              {...motionProps}
              className={cn(
                "relative w-full max-w-[min(56rem,128vh)] lg:max-w-none mx-auto rounded-2xl overflow-hidden shadow-xl bg-gradient-to-b from-gray-900 to-gray-800 p-1.5",
                className
              )}
            >
              <div className="rounded-xl overflow-hidden bg-black">
                {src && !videoError ? (
                  <video
                    className={cn(
                      "w-full h-auto aspect-video object-contain bg-black block",
                      videoClassName
                    )}
                    poster={poster}
                    controls
                    muted
                    loop
                    playsInline
                    autoPlay
                    preload="metadata"
                    onError={() => setVideoError(true)}
                  >
                    <source src={src} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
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
              </div>
            </motion.div>
          </div>
        </div>
      </ContentContainer>
    </section>
  );
}
