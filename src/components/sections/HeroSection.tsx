"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ContactInfo } from "@/components/ui/ContactInfo";
import { KnowledgeGraph } from "@/components/decor/KnowledgeGraph";
import { MAILTO_HREF } from "@/lib/contact";
import { CONFIDENTIALITY_NOTE, CONSULTANT_PHOTO, CONSULTANT_NAME, CONSULTANT_TITLE } from "@/lib/profile";
import { fadeInUp, staggerContainer } from "@/lib/motion";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-24"
    >
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 bg-radial-glow" />
      <div
        className="pointer-events-none absolute inset-0 bg-grid-pattern bg-[length:64px_64px] opacity-30"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute -right-32 top-20 h-[500px] w-[500px] rounded-full bg-amber/5 blur-3xl" />

      <div className="section-container relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex min-w-0 flex-col gap-8"
          >
            <motion.div variants={fadeInUp}>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-widest text-white/50 uppercase backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-amber animate-pulse-slow" />
                Cистемный консалтинг · Внедрение изменений
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="font-display text-4xl font-light leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[4rem]"
            >
              Трансформация{" "}
              <span className="text-amber">с уважением</span>{" "}
              к людям и процессам
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="max-w-xl text-base leading-relaxed text-white/60 sm:text-lg"
            >
              От идеи до пошагового плана: выстраиваю базу знаний и внедряю изменения
              для фаундеров, инвесторов и руководителей цифровой трансформации — с
              опорой на устоявшиеся процессы и наработки вашей команды.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-col gap-4">
              <div className="flex flex-wrap gap-4">
                <Button href={MAILTO_HREF}>Записаться на разбор проекта</Button>
                <Button href="#products" variant="secondary">
                  Услуги
                </Button>
              </div>
              <ContactInfo />
            </motion.div>

            <motion.div variants={fadeInUp} className="border-t border-white/10 pt-8">
              <div className="flex flex-wrap gap-8">
                {[
                  { value: "3ч", label: "до реалистичного плана" },
                  { value: "100%", label: "конфиденциальность" },
                ].map((stat) => (
                  <div key={stat.label} className="min-w-0">
                    <div className="font-display text-2xl font-light text-amber">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-xs text-white/40">{stat.label}</div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-white/40">
                Работаю проектно — без долгосрочных контрактов
              </p>
              <p className="mt-2 text-xs text-white/30">
                100% конфиденциальность — {CONFIDENTIALITY_NOTE}
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden min-w-0 lg:block"
          >
            {CONSULTANT_PHOTO ? (
              <div className="glass-card overflow-hidden p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={CONSULTANT_PHOTO}
                  alt={`Фото ${CONSULTANT_NAME}, ${CONSULTANT_TITLE}`}
                  className="aspect-[4/3] w-full rounded-xl object-cover"
                />
              </div>
            ) : (
              <div className="glass-card relative aspect-[4/3] overflow-hidden p-8">
                <KnowledgeGraph />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-navy/60 px-4 py-3 backdrop-blur-md">
                    <div className="flex h-8 w-8 items-center justify-center rounded border border-amber/30 text-xs font-mono text-amber">
                      →
                    </div>
                    <div>
                      <div className="text-xs text-white/40">Текущий процесс</div>
                      <div className="text-sm text-white/80">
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
