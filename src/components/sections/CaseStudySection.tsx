"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeInUp, staggerContainer } from "@/lib/motion";

interface CaseStudy {
  id: string;
  title: string;
  tag: string;
  problem: {
    quote?: string;
    bullets: string[];
  };
  process: string[];
  result: {
    bullets: string[];
    metrics?: { value: string; label: string }[];
  };
}

const cases: CaseStudy[] = [
  {
    id: "crm",
    title: "Разработка CRM-системы",
    tag: "От идеи до пошагового плана",
    problem: {
      quote:
        "«Разработать CRM с ИИ с нуля, чтобы автоматизировать весь отдел продаж»",
      bullets: [
        "6–9 месяцев кастомной разработки и миллионные бюджеты",
        "ИИ ради ИИ — без учёта того, как менеджеры работают сейчас",
        "Новая система усложнила бы работу и вызвала саботаж команды",
      ],
    },
    process: [
      "анализ текущего состояния (As-Is): чем реально пользуются сотрудники и нужен ли код с нуля",
      "Фокус на рутине и перегруженных интерфейсах, а не на отсутствии ИИ",
      "Отказ от разработки с нуля → коробочное решение с кастомизацией и ИИ-модулями",
    ],
    result: {
      bullets: [
        "Дорожная карта MVP (минимально жизнеспособный продукт): запуск за 3–4 недели вместо месяцев разработки",
        "Перенос привычной логики из старых инструментов — ИИ работает под капотом",
        "Понятно, на каком этапе гипотеза с ИИ начнёт приносить деньги",
      ],
    },
  },
  {
    id: "bus-factor",
    title: "Безопасное масштабирование ИТ-стартапа",
    tag: "Построение Базы Знаний",
    problem: {
      bullets: [
        "Архитектура и бэкенд — только в голове технического директора (CTO) и пары разработчиков",
        "Онбординг новых программистов занимал до 2 месяцев",
        "Уход двух ключевых специалистов парализовал бы релизы и сжёг бы бюджет",
      ],
    },
    process: [
      "Карта критических узлов и скрытых точек отказа в DevOps и разработке",
      "Глубинные интервью → оцифровка опыта в корпоративную базу знаний",
      "Регламенты онбординга, матрица компетенций, перекрёстное обучение",
    ],
    result: {
      bullets: [
        "Знания стали активом компании, а не личной собственностью специалистов",
        "Ключевые разработчики освободились от рутинных консультаций",
        "Бизнес готов к безопасному масштабированию без кадровых рисков",
      ],
      metrics: [
        {
          value: "3 → 7",
          label: "показатель кадровой независимости (bus-фактор) по модулям",
        },
        { value: "8 → 3", label: "недели онбординга" },
      ],
    },
  },
];

function CaseBlock({
  label,
  variant,
  children,
}: {
  label: string;
  variant: "problem" | "process" | "result";
  children: ReactNode;
}) {
  const styles = {
    problem: {
      bar: "from-white/20 to-white/5",
      badge: "border-white/15 text-white/50 bg-white/[0.02]",
    },
    process: {
      bar: "from-white/25 to-white/5",
      badge: "border-white/15 text-white/50 bg-white/[0.02]",
    },
    result: {
      bar: "from-accent/70 to-accent/10",
      badge: "border-accent/30 text-accent-light bg-accent-subtle",
    },
  };

  const s = styles[variant];

  return (
    <div className="relative flex flex-col">
      <div
        className={`absolute left-0 top-0 h-full w-px bg-gradient-to-b ${s.bar}`}
      />
      <div className="pl-6">
        <span
          className={`mb-4 inline-block rounded-md border px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] uppercase ${s.badge}`}
        >
          {label}
        </span>
        {children}
      </div>
    </div>
  );
}

function CaseStudyCard({ study, index }: { study: CaseStudy; index: number }) {
  return (
    <motion.article variants={fadeInUp}>
      <GlassCard className="min-w-0 overflow-hidden p-8 sm:p-10">
        <div className="mb-10 flex flex-wrap items-start justify-between gap-5 border-b border-white/[0.06] pb-8">
          <div>
            <span className="font-display text-5xl font-light text-white/[0.03]">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-2 font-display text-2xl font-light leading-snug text-white sm:text-3xl">
              {study.title}
            </h3>
          </div>
          <span className="rounded-full border border-accent/25 bg-accent-subtle px-4 py-1.5 text-xs font-medium tracking-wide text-accent-light">
            {study.tag}
          </span>
        </div>

        <div className="grid gap-10 lg:grid-cols-3 lg:gap-12">
          <CaseBlock label="С чем пришли" variant="problem">
            {study.problem.quote && (
              <blockquote className="mb-5 font-display text-base font-light italic leading-[1.65] text-white/70 sm:text-lg">
                {study.problem.quote}
              </blockquote>
            )}
            <ul className="space-y-3">
              {study.problem.bullets.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-white/50"
                >
                  <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-white/30" />
                  {item}
                </li>
              ))}
            </ul>
          </CaseBlock>

          <CaseBlock label="Что сделали" variant="process">
            <ol className="space-y-3.5">
              {study.process.map((step, i) => (
                <li
                  key={step}
                  className="flex items-start gap-3 text-sm leading-relaxed text-white/60"
                >
                  <span className="step-marker">{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </CaseBlock>

          <CaseBlock label="Результат" variant="result">
            {study.result.metrics && (
              <div className="mb-6 flex flex-wrap gap-6">
                {study.result.metrics.map((m) => (
                  <div key={m.label} className="min-w-0">
                    <div className="font-display text-2xl font-light tracking-tight text-accent-light">
                      {m.value}
                    </div>
                    <div className="mt-1 max-w-[12rem] text-xs leading-relaxed text-white/40">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            )}
            <ul className="space-y-3">
              {study.result.bullets.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-white/65"
                >
                  <svg
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-light"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 8.5L6.5 12L13 4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </CaseBlock>
        </div>
      </GlassCard>
    </motion.article>
  );
}

export function CaseStudySection() {
  return (
    <AnimatedSection id="case" className="section-padding">
      <div className="section-container">
        <SectionHeading
          overline="Примеры из практики"
          title="Разбор кейсов"
          description=""
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-16 space-y-10"
        >
          {cases.map((study, index) => (
            <CaseStudyCard key={study.id} study={study} index={index} />
          ))}
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
