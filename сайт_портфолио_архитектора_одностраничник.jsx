import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Phone, Mail, MapPin, Award, Ruler, Layers, Home, Calendar, Instagram, Linkedin, Github, ChevronRight, Sparkles, Star, FileDown } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// ---------- Настройки (меняйте под себя) ----------
const NAME = "Алексей Петров"; // Ваше имя
const ROLE = "Архитектор / Урбанист"; // Специализация
const CITY = "Москва"; // Город
const EMAIL = "alex@studio.example"; // Почта
const PHONE = "+7 (900) 000‑00‑00"; // Телефон
const INSTAGRAM = "https://instagram.com/";
const LINKEDIN = "https://linkedin.com/";
const GITHUB = "https://github.com/"; // если не нужен — удалите и иконку ниже
const CV_URL = "#"; // ссылка на резюме (PDF)

// Превью-картинки проектов (можно заменить своими)
const projects = [
  {
    title: "ЖК \"Северный свет\"",
    year: "2024",
    location: "Санкт‑Петербург",
    cover:
      "https://images.unsplash.com/photo-1496307653780-42ee777d4833?q=80&w=1600&auto=format&fit=crop",
    tags: ["жилой комплекс", "BIM", "бренд‑архитектура"],
  },
  {
    title: "Музей современного искусства",
    year: "2023",
    location: "Казань",
    cover:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=80&w=1600&auto=format&fit=crop",
    tags: ["общественное", "конкурс", "LEED Gold"],
  },
  {
    title: "Пассивный дом у озера",
    year: "2022",
    location: "Карелия",
    cover:
      "https://images.unsplash.com/photo-1505691723518-36a5ac3b2d95?q=80&w=1600&auto=format&fit=crop",
    tags: ["частная резиденция", "дерево", "энергоэффективность"],
  },
  {
    title: "Офисный кампус IT‑компании",
    year: "2025",
    location: "Екатеринбург",
    cover:
      "https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1600&auto=format&fit=crop",
    tags: ["офисы", "многофункциональный", "ландшафт"],
  },
];

const services = [
  { icon: <Home className="w-5 h-5" />, title: "Концепция", desc: "Формирование образа, сценарии использования, градостроительный анализ." },
  { icon: <Ruler className="w-5 h-5" />, title: "Проектирование", desc: "АР/КР, BIM‑модели, спецификации, рабочая документация." },
  { icon: <Layers className="w-5 h-5" />, title: "Авторский надзор", desc: "Сопровождение стройки, контроль качества и бюджетов." },
];

const awards = [
  { year: "2025", text: "Finalist — World Architecture Community Awards, Public Buildings" },
  { year: "2024", text: "Победитель — АрхМосква: Лучший жилой проект" },
  { year: "2023", text: "Shortlist — Golden Trezzini Awards" },
];

const processSteps = [
  { step: "01", title: "Диагностика", desc: "Бриф, цели, ограничения, сбор исходных данных." },
  { step: "02", title: "Идея", desc: "Скетчи, 3D‑массы, быстрые тест‑фиты и ТЭП." },
  { step: "03", title: "Проект", desc: "BIM, инженерные разделы, согласования." },
  { step: "04", title: "Реализация", desc: "Авторский надзор и сдача объекта." },
];

const nav = [
  { id: "projects", label: "Проекты" },
  { id: "services", label: "Услуги" },
  { id: "about", label: "Обо мне" },
  { id: "awards", label: "Награды" },
  { id: "contact", label: "Контакты" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.6 } }),
};

export default function ArchitectPortfolio() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 selection:bg-black selection:text-white">
      {/* Шапка */}
      <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-2 font-semibold tracking-tight">
            <Building2 className="w-5 h-5" />
            <span>{NAME}</span>
          </a>
          <nav className="hidden md:flex items-center gap-2">
            {nav.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="px-3 py-1.5 rounded-full hover:bg-neutral-100 transition">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href={`mailto:${EMAIL}`} className="hidden sm:inline-block">
              <Button className="rounded-2xl">Связаться</Button>
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="hero" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_50%_10%,_rgba(0,0,0,0.08),_transparent_70%)]" />
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-20 md:py-28 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <span className="inline-flex items-center gap-1 text-sm text-neutral-600">
              <Sparkles className="w-4 h-4" /> {ROLE}
            </span>
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight mt-3">
              Архитектура, которая <span className="underline decoration-4 decoration-neutral-900 underline-offset-4">работает</span> для людей
            </h1>
            <p className="text-neutral-600 mt-4 max-w-xl">
              Превращаю сложные требования в лаконичные и устойчивые решения. Жилые и общественные пространства, BIM‑подход, внимание к деталям.
            </p>
            <div className="flex flex-wrap gap-3 mt-6">
              <a href="#projects"><Button className="rounded-2xl"><ArrowRight className="w-4 h-4 mr-2" /> Смотреть проекты</Button></a>
              {CV_URL !== "#" && (
                <a href={CV_URL} target="_blank" rel="noreferrer">
                  <Button variant="outline" className="rounded-2xl"><FileDown className="w-4 h-4 mr-2" />Скачать CV</Button>
                </a>
              )}
            </div>
            <div className="flex items-center gap-4 mt-6 text-neutral-600">
              <span className="inline-flex items-center gap-2"><MapPin className="w-4 h-4" />{CITY}</span>
              <span className="inline-flex items-center gap-2"><Calendar className="w-4 h-4" />Доступен к сотрудничеству</span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.98 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1487956382158-bb926046304a?q=80&w=1600&auto=format&fit=crop"
                alt="Hero building"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow p-4 flex items-center gap-3">
              <Award className="w-5 h-5" />
              <div className="text-sm"><span className="font-medium">12+ лет</span> практики</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Проекты */}
      <section id="projects" className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="flex items-end justify-between gap-4 mb-6">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Избранные проекты</h2>
          <a href="#contact" className="text-sm inline-flex items-center gap-1 hover:underline">Запросить портфолио <ChevronRight className="w-4 h-4" /></a>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.div key={p.title} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp}>
              <Card className="rounded-3xl overflow-hidden group border-neutral-200 hover:shadow-xl transition">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={p.cover} alt={p.title} className="w-full h-full object-cover group-hover:scale-[1.03] transition" />
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between text-sm text-neutral-500">
                    <span>{p.location}</span>
                    <span>{p.year}</span>
                  </div>
                  <h3 className="mt-1 font-medium text-lg">{p.title}</h3>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {p.tags.map((t) => (
                      <span key={t} className="text-xs px-2 py-1 rounded-full bg-neutral-100">{t}</span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Услуги */}
      <section id="services" className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Чем помогу</h2>
            <p className="text-neutral-600 mt-3">Полный цикл — от концепции до сдачи. Гибкая команда и проверенные подрядчики.</p>
          </div>
          {services.map((s, i) => (
            <motion.div key={s.title} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp}>
              <div className="p-6 rounded-3xl border border-neutral-200 bg-white hover:shadow-md transition">
                <div className="w-10 h-10 rounded-xl bg-neutral-100 inline-flex items-center justify-center">{s.icon}</div>
                <h3 className="mt-3 font-medium text-lg">{s.title}</h3>
                <p className="text-neutral-600 mt-1 text-sm">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Обо мне */}
      <section id="about" className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <div className="text-sm text-neutral-600">Обо мне</div>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mt-2">Создаю честную и выразительную архитектуру</h2>
            <p className="text-neutral-600 mt-3">
              Работаю на стыке архитектуры, урбанистики и дизайна. Верю в силу простых форм, натуральных
              материалов и продуманной функциональности. Руководил проектами от 300 м² до 120 000 м².
            </p>
            <ul className="mt-4 space-y-2 text-neutral-700">
              <li className="flex items-center gap-2"><Star className="w-4 h-4" /> 12+ лет практики, 50+ реализованных объектов</li>
              <li className="flex items-center gap-2"><Star className="w-4 h-4" /> BIM и координация разделов</li>
              <li className="flex items-center gap-2"><Star className="w-4 h-4" /> Устойчивые решения и энергоэффективность</li>
            </ul>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=1600&auto=format&fit=crop"
                alt="About"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Награды */}
      <section id="awards" className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="rounded-3xl border border-neutral-200 bg-white p-6 md:p-10">
          <div className="flex items-center gap-2 text-sm text-neutral-600"><Award className="w-4 h-4" /> Признание</div>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mt-2">Награды и шорт‑листы</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-6">
            {awards.map((a, i) => (
              <motion.div key={a.text} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp} className="p-5 rounded-2xl border border-neutral-200">
                <div className="text-neutral-500 text-sm">{a.year}</div>
                <div className="mt-1 font-medium">{a.text}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Процесс */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Как работаю</h2>
        <div className="grid md:grid-cols-4 gap-4 mt-6">
          {processSteps.map((s, i) => (
            <motion.div key={s.step} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp} className="p-5 rounded-2xl border border-neutral-200 bg-white">
              <div className="text-sm text-neutral-500">Шаг {s.step}</div>
              <div className="font-medium mt-1">{s.title}</div>
              <p className="text-neutral-600 text-sm mt-2">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Контакты */}
      <section id="contact" className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Давайте обсудим проект</h2>
            <p className="text-neutral-600 mt-3">Коротко опишите задачу — пришлю ориентир по срокам и шагам уже сегодня.</p>
            <div className="mt-6 space-y-3 text-neutral-700">
              <div className="flex items-center gap-2"><Phone className="w-4 h-4" /> {PHONE}</div>
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 hover:underline"><Mail className="w-4 h-4" /> {EMAIL}</a>
              <div className="flex items-center gap-3 pt-2">
                <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="p-2 rounded-full border hover:bg-neutral-50"><Instagram className="w-4 h-4" /></a>
                <a href={LINKEDIN} target="_blank" rel="noreferrer" className="p-2 rounded-full border hover:bg-neutral-50"><Linkedin className="w-4 h-4" /></a>
                <a href={GITHUB} target="_blank" rel="noreferrer" className="p-2 rounded-full border hover:bg-neutral-50"><Github className="w-4 h-4" /></a>
              </div>
            </div>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="p-6 rounded-3xl border border-neutral-200 bg-white space-y-4">
            <div>
              <label className="text-sm text-neutral-600">Имя</label>
              <input className="mt-1 w-full px-3 py-2 rounded-xl border focus:outline-none focus:ring-2 focus:ring-neutral-900" placeholder="Как к вам обращаться" />
            </div>
            <div>
              <label className="text-sm text-neutral-600">Email</label>
              <input type="email" className="mt-1 w-full px-3 py-2 rounded-xl border focus:outline-none focus:ring-2 focus:ring-neutral-900" placeholder="name@mail.com" />
            </div>
            <div>
              <label className="text-sm text-neutral-600">Сообщение</label>
              <textarea rows={4} className="mt-1 w-full px-3 py-2 rounded-xl border focus:outline-none focus:ring-2 focus:ring-neutral-900" placeholder="Кратко опишите задачу" />
            </div>
            <Button className="rounded-2xl w-full">Отправить запрос</Button>
            <p className="text-xs text-neutral-500">Нажимая кнопку, вы соглашаетесь с обработкой персональных данных.</p>
          </form>
        </div>
      </section>

      {/* Футер */}
      <footer className="border-t border-neutral-200 py-8">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-neutral-600">
          <div className="flex items-center gap-2"><Building2 className="w-4 h-4" /> © {new Date().getFullYear()} {NAME}. Все права защищены.</div>
          <div className="flex items-center gap-3">
            <a href="#projects" className="hover:underline">Проекты</a>
            <a href="#services" className="hover:underline">Услуги</a>
            <a href="#about" className="hover:underline">Обо мне</a>
            <a href="#contact" className="hover:underline">Контакты</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
