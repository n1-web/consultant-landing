"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeInUp, staggerContainer } from "@/lib/motion";

interface Product {
  overline?: string;
  title: string;
  description: string;
  bullets?: string[];
  steps?: string[];
  accent: string;
}

const products: Product[] = [
  {
    overline: "Стратегическая сессия для фаундеров и инвесторов",
    title: "Превращаю идеи в реализуемые планы за 3 часа",
    description:
      "Вы приносите концепцию. Мы разбираем ее один на один. Вы уходите с реалистичным планом действий, без долгосрочной привязки к консультантам.",
    steps: [
      "Список первых шагов",
      "Оценка рисков",
      "Реалистичный бюджет",
      "Жёсткий фильтр: что делаем, а что нет",
    ],
    accent: "01",
  },
  {
    title: "Что произойдёт, если завтра уйдёт ваш ключевой сотрудник?",
    description:
      "Найдите критические зависимости до того, как они ударят по бизнесу.",
    steps: [
      "Выявляем скрытые точки отказа и слепые зоны в процессах",
      "Оцифровываем знания без саботажа и обесценивания труда команды",
      "Защищаем ключевых специалистов от работы «справочным бюро»",
      "Ускоряем адаптацию новых сотрудников",
    ],
    accent: "02",
  },
  {
    title: "Внедряем изменения так, чтобы ими начали пользоваться",
    description:
      "Преодолеваем саботаж сотрудников при переходе на новые ИТ-системы, регламенты или антикризисные меры.",
    steps: [
      "Выявляем настоящую задачу",
      "Находим точки сопротивления",
      "Обучаем и вовлекаем людей",
      "Внедряем изменения",
      "Закрепляем результат",
    ],
    accent: "03",
  },
];

const productNames = [
  "От идеи до пошагового плана",
  "Построение Базы знаний",
  "Внедрение изменений",
];

export function ProductsSection() {
  return (
    <AnimatedSection id="products" alt className="section-padding">
      <div className="section-container">
        <SectionHeading
          overline="Услуги"
          title="Три формата работы — один принцип: результат без зависимости"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-16 grid gap-8 lg:grid-cols-3"
        >
          {products.map((product, index) => (
            <motion.div key={index} variants={fadeInUp}>
              <GlassCard
                hover
                className="group relative flex h-full flex-col p-8 sm:p-9"
              >
                <span className="absolute right-7 top-7 font-display text-5xl font-light text-white/[0.03] transition-colors duration-300 group-hover:text-accent/10">
                  {product.accent}
                </span>

                <div className="mb-7 flex items-center gap-3">
                  <div className="h-px flex-1 bg-gradient-to-r from-accent/50 to-transparent" />
                  <span className="text-[11px] font-semibold tracking-[0.15em] text-accent-light uppercase">
                    {productNames[index]}
                  </span>
                </div>

                {product.overline && (
                  <p className="mb-4 text-xs leading-relaxed text-white/45">
                    {product.overline}
                  </p>
                )}

                <h3 className="mb-5 font-display text-xl font-light leading-snug text-white sm:text-2xl">
                  {product.title}
                </h3>

                <p className="mb-8 flex-1 text-sm leading-[1.7] text-white/60">
                  {product.description}
                </p>

                {product.bullets && (
                  <ul className="space-y-3 border-t border-white/[0.06] pt-7">
                    {product.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm leading-relaxed text-white/60"
                      >
                        <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}

                {product.steps && (
                  <ol className="space-y-3.5 border-t border-white/[0.06] pt-7">
                    {product.steps.map((step, stepIndex) => (
                      <li
                        key={step}
                        className="flex items-start gap-3 text-sm leading-relaxed text-white/60"
                      >
                        <span className="step-marker-accent">
                          {stepIndex + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                )}
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
