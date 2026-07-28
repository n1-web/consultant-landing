"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ContactInfo } from "@/components/ui/ContactInfo";
import { KnowledgeGraph } from "@/components/decor/KnowledgeGraph";
import { MAILTO_HREF } from "@/lib/contact";
import {
  BRAND_NAME,
  BRAND_TAGLINE,
  CONFIDENTIALITY_NOTE,
  CONSULTANT_PHOTO,
} from "@/lib/profile";
import { fadeInUp, staggerContainer } from "@/lib/motion";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-radial-glow" />
      <div
        className="pointer-events-none absolute inset-0 bg-grid-pattern bg-[length:72px_72px] opacity-40"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute -right-32 top-20 h-[500px] w-[500px] rounded-full bg-accent/5 blur-3xl" />

      <div className="section-container relative">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex min-w-0 flex-col gap-10"
          >
            <motion.div variants={fadeInUp}>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-2 text-xs font-medium tracking-[0.18em] text-white/50 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-slow" />
                Cистемный консалтинг · Внедрение изменений
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="font-display text-4xl font-light leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]"
            >
              Трансформация{" "}
              <span className="font-medium text-white">с уважением</span> к людям
              и процессам
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="prose-width text-base leading-[1.75] text-white/65 sm:text-lg"
            >
              От идеи до пошагового плана: выстраиваю базу знаний и внедряю
              изменения для фаундеров, инвесторов и руководителей цифровой
              трансформации — с опорой на устоявшиеся процессы и наработки вашей
              команды.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-col gap-5">
              <div className="flex flex-wrap gap-4">
                <Button href={MAILTO_HREF}>Записаться на разбор проекта</Button>
                <Button href="#products" variant="secondary">
                  Услуги
                </Button>
              </div>
              <ContactInfo />
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="border-t border-white/[0.06] pt-10"
            >
              <div className="flex flex-wrap gap-10 sm:gap-14">
                {[
                  { value: "3ч", label: "до реалистичного плана" },
                  { value: "100%", label: "конфиденциальность" },
                ].map((stat) => (
                  <div key={stat.label} className="min-w-0">
                    <div className="font-display text-3xl font-light tracking-tight text-accent-light">
                      {stat.value}
                    </div>
                    <div className="mt-2 text-xs leading-relaxed text-white/45">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm leading-relaxed text-white/45">
                Работаю проектно — без долгосрочных контрактов
              </p>
              <p className="mt-2 text-xs leading-relaxed text-white/35">
                100% конфиденциальность — {CONFIDENTIALITY_NOTE}
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden min-w-0 lg:block"
          >
            {CONSULTANT_PHOTO ? (
              <div className="surface-card overflow-hidden p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={CONSULTANT_PHOTO}
                  alt={`${BRAND_NAME} — ${BRAND_TAGLINE}`}
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                />
              </div>
            ) : (
              <div className="surface-card relative aspect-[4/3] overflow-hidden p-10">
                <KnowledgeGraph />
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="flex items-center gap-4 rounded-xl border border-white/[0.08] bg-navy/80 px-5 py-4 shadow-card">
                    <div className="step-marker-accent text-xs">→</div>
                    <div>
                      <div className="text-xs font-medium uppercase tracking-wider text-white/40">
                        Текущий процесс
                      </div>
                      <div className="mt-1 text-sm leading-relaxed text-white/80">
                        Декомпозиция → Приоритизация → План
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
