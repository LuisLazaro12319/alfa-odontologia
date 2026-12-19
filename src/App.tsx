import React, { useMemo, useState } from 'react';
import {
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  Clock,
  Gift,
  MapPin,
  Menu,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  TrainFront,
  X,
} from 'lucide-react';
import { SmileComparator } from './components/SmileComparator';
import { SnowOverlay } from './components/SnowOverlay';
import {
  CLINIC_INFO,
  FAQS,
  HOLIDAY_PACKS,
  SCHEDULE,
  SERVICES,
  TESTIMONIALS,
} from './data/clinicData';

function buildWhatsAppUrl(text: string) {
  return `https://wa.me/${CLINIC_INFO.whatsappRaw}?text=${encodeURIComponent(text)}`;
}

export default function App() {
  const [festiveMode, setFestiveMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('Todos');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Estado del turnero interactivo
  const [patientName, setPatientName] = useState('');
  const [selectedService, setSelectedService] = useState(SERVICES[0].title);
  const [selectedDay, setSelectedDay] = useState('Jueves (09:00 – 17:00 hs)');
  const [selectedSlot, setSelectedSlot] = useState('Mañana');
  const [notes, setNotes] = useState('');

  const heroSrc = `${import.meta.env.BASE_URL}images/hero-clinic.jpg`;

  const categories = useMemo(
    () => ['Todos', ...Array.from(new Set(SERVICES.map((s) => s.category)))],
    [],
  );

  const visibleServices = useMemo(() => {
    if (activeCategory === 'Todos') return SERVICES;
    return SERVICES.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nombre = patientName.trim() || 'Paciente';
    const extra = notes.trim() ? `\nConsulta adicional: ${notes.trim()}` : '';
    const msg =
      `Hola *Alfa Odontología*! Quisiera solicitar un turno:\n` +
      `• Nombre: ${nombre}\n` +
      `• Tratamiento: ${selectedService}\n` +
      `• Día preferido: ${selectedDay}\n` +
      `• Franja horaria: ${selectedSlot}${extra}`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="relative min-h-screen bg-[#FAF8F4] text-[#0F2421]">
      <SnowOverlay enabled={festiveMode} />

      {/* Cinta superior festiva */}
      <div className="relative z-40 bg-[#072925] px-4 py-2 text-xs text-[#F5E6C4]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium">
            <Gift className="h-3.5 w-3.5 shrink-0 text-[#E5C158]" />
            <span>
              <strong>Especial Fiestas & Fin de Año:</strong> Turnos prioritarios de Blanqueamiento y Prótesis en Lanús Oeste
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={`tel:${CLINIC_INFO.landlineDisplay.replace(/\s+/g, '')}`}
              className="hidden items-center gap-1 text-[#D8E8E4] transition hover:text-[#E5C158] sm:inline-flex"
            >
              <Phone className="h-3 w-3" />
              {CLINIC_INFO.landlineDisplay}
            </a>
            <button
              type="button"
              onClick={() => setFestiveMode((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E5C158]/35 bg-[#0B3B36] px-2.5 py-0.5 text-[11px] font-semibold text-[#F5E6C4] transition hover:border-[#E5C158]"
            >
              <Sparkles className="h-3 w-3 text-[#E5C158]" />
              {festiveMode ? 'Destellos: ON' : 'Destellos: OFF'}
            </button>
          </div>
        </div>
      </div>

      {/* Header sticky */}
      <header className="sticky top-0 z-50 border-b border-[#E5DEC9]/80 bg-[#FAF8F4]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a href="#inicio" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B3B36] text-[#E5C158] shadow-sm">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <span className="block font-serif-display text-lg font-bold tracking-tight text-[#0B3B36]">
                {CLINIC_INFO.name}
              </span>
              <span className="block text-[11px] font-medium tracking-wide text-[#5A6E6A]">
                Carlos Gardel 69 • Lanús Oeste
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-semibold text-[#23433E] md:flex">
            <a href="#especialidades" className="transition hover:text-[#B38728]">
              Tratamientos
            </a>
            <a href="#fiestas" className="transition hover:text-[#B38728]">
              Packs Fiestas
            </a>
            <a href="#opiniones" className="transition hover:text-[#B38728]">
              Reseñas 5.0★
            </a>
            <a href="#ubicacion" className="transition hover:text-[#B38728]">
              Horarios y Mapa
            </a>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href="#turnos"
              className="inline-flex items-center gap-2 rounded-full bg-[#0B3B36] px-5 py-2.5 text-sm font-semibold text-[#F5E6C4] shadow-md transition hover:bg-[#0F4D47]"
            >
              <CalendarCheck className="h-4 w-4 text-[#E5C158]" />
              Pedir Turno
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DFD8C4] text-[#0B3B36] md:hidden"
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-[#E5DEC9] bg-[#FAF8F4] px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-semibold text-[#0B3B36]">
              <a href="#especialidades" onClick={() => setMobileMenuOpen(false)}>
                Tratamientos
              </a>
              <a href="#fiestas" onClick={() => setMobileMenuOpen(false)}>
                Packs Fiestas
              </a>
              <a href="#opiniones" onClick={() => setMobileMenuOpen(false)}>
                Reseñas 5.0★
              </a>
              <a href="#ubicacion" onClick={() => setMobileMenuOpen(false)}>
                Horarios y Mapa
              </a>
              <a
                href="#turnos"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#0B3B36] px-4 py-2.5 text-[#F5E6C4]"
              >
                <CalendarCheck className="h-4 w-4 text-[#E5C158]" />
                Reservar Turno por WhatsApp
              </a>
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="inicio" className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-0 h-96 w-96 rounded-full bg-[#E5C158]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-[#0B3B36]/10 blur-3xl"
        />

        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#DFD2AE] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0B3B36] shadow-xs">
              <span className="inline-flex items-center gap-1 text-[#C59B38]">
                <Star className="h-3.5 w-3.5 fill-[#E5C158] text-[#C59B38]" />
                {CLINIC_INFO.rating} en Google ({CLINIC_INFO.reviewCount} reseñas)
              </span>
              <span className="text-[#CBD5CE]">•</span>
              <span>A metros de Estación Lanús</span>
            </div>

            <h1 className="mt-5 font-serif-display text-4xl leading-[1.12] font-bold text-[#0B3B36] sm:text-5xl lg:text-[54px]">
              Tu mejor sonrisa en{' '}
              <span className="italic text-[#A88022]">Lanús Oeste</span>, lista para estas fiestas.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#425955] sm:text-lg">
              En <strong>Alfa Odontología</strong> combinamos atención odontológica cercana con
              especialización en <strong>prótesis dentales</strong> y estética. Turnos ágiles,
              diagnóstico claro y soluciones pensadas para que vuelvas a sonreír sin molestias.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#turnos"
                className="inline-flex items-center gap-2 rounded-full bg-[#0B3B36] px-7 py-3.5 text-sm font-bold text-[#F5E6C4] shadow-[0_14px_30px_-10px_rgba(11,59,54,0.55)] transition hover:-translate-y-0.5 hover:bg-[#104E47]"
              >
                <MessageCircle className="h-4 w-4 text-[#E5C158]" />
                Agendar Turno por WhatsApp
              </a>
              <a
                href="#fiestas"
                className="inline-flex items-center gap-2 rounded-full border border-[#D4C59A] bg-white px-6 py-3.5 text-sm font-bold text-[#0B3B36] transition hover:border-[#B38728] hover:bg-[#FFFDF8]"
              >
                <Gift className="h-4 w-4 text-[#B38728]" />
                Ver Packs de Navidad
              </a>
            </div>

            <div className="mt-9 grid grid-cols-3 gap-4 border-t border-[#E5DEC9] pt-6">
              <div>
                <p className="font-serif-display text-2xl font-bold text-[#0B3B36]">5.0 ★</p>
                <p className="text-xs font-medium text-[#5A6E6A]">Calificación real</p>
              </div>
              <div>
                <p className="font-serif-display text-2xl font-bold text-[#0B3B36]">En el día</p>
                <p className="text-xs font-medium text-[#5A6E6A]">Ajuste de prótesis</p>
              </div>
              <div>
                <p className="font-serif-display text-2xl font-bold text-[#0B3B36]">1 cuadra</p>
                <p className="text-xs font-medium text-[#5A6E6A]">De Estación Lanús</p>
              </div>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-[2rem] border border-[#E2D8BC] bg-white p-2.5 shadow-[0_30px_70px_-25px_rgba(11,59,54,0.3)]">
              <img
                src={heroSrc}
                alt="Recepción y consultorio moderno de Alfa Odontología"
                className="aspect-[4/3] w-full rounded-[1.5rem] object-cover"
              />
              <div className="animate-float-slow absolute bottom-6 left-6 right-6 rounded-2xl border border-[#F5E6C4]/40 bg-[#0B3B36]/92 p-4 text-white shadow-xl backdrop-blur-md sm:right-auto sm:max-w-xs">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#E5C158]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Turnos Diciembre Abiertos
                </div>
                <p className="mt-1 text-sm font-medium text-[#EAF2F0]">
                  Atención personalizada en <strong>Carlos Gardel 69</strong>. Consultá disponibilidad por WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN PACKS FIESTAS */}
      <section id="fiestas" className="bg-[#0B3B36] py-18 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5C158]/40 bg-[#124B45] px-3.5 py-1 text-xs font-semibold text-[#F5E6C4]">
                <Gift className="h-3.5 w-3.5 text-[#E5C158]" />
                Campaña Navidad & Año Nuevo
              </span>
              <h2 className="mt-3 font-serif-display text-3xl font-bold text-white sm:text-4xl">
                Llegá con tu sonrisa renovada a las fiestas
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#C7DBD7]">
              Opciones pensadas para resolver limpieza, estética o ajuste de prótesis antes de las reuniones familiares de fin de año.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {HOLIDAY_PACKS.map((pack) => (
              <div
                key={pack.id}
                className={`relative flex flex-col justify-between rounded-3xl border p-7 transition hover:-translate-y-1 ${
                  pack.featured
                    ? 'border-[#E5C158] bg-gradient-to-b from-[#134D46] to-[#082C28] shadow-[0_25px_50px_-20px_rgba(0,0,0,0.6)]'
                    : 'border-white/15 bg-white/5 backdrop-blur-xs'
                }`}
              >
                <div>
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold ${
                      pack.featured
                        ? 'bg-[#E5C158] text-[#072925]'
                        : 'bg-white/10 text-[#F5E6C4]'
                    }`}
                  >
                    {pack.tag}
                  </span>
                  <h3 className="mt-4 font-serif-display text-2xl font-bold text-white">
                    {pack.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#C7DBD7]">{pack.subtitle}</p>

                  <ul className="mt-6 space-y-3">
                    {pack.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-[#EAF2F0]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E5C158]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={buildWhatsAppUrl(pack.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition ${
                    pack.featured
                      ? 'bg-[#E5C158] text-[#072925] hover:bg-[#F1D276]'
                      : 'border border-[#E5C158]/50 text-[#F5E6C4] hover:bg-[#E5C158] hover:text-[#072925]'
                  }`}
                >
                  <MessageCircle className="h-4 w-4" />
                  Consultar disponibilidad
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ESPECIALIDADES + COMPARADOR DE SONRISA */}
      <section id="especialidades" className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="text-xs font-bold tracking-widest text-[#A88022] uppercase">
                Atención Integral & Protésica
              </span>
              <h2 className="mt-2 font-serif-display text-3xl font-bold text-[#0B3B36] sm:text-4xl">
                Precisión clínica y laboratorio propio en un mismo lugar
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#425955]">
                Combinamos odontología general, estética dental y mecánica protésica especializada.
                Menos esperas, ajustes exactos y seguimiento cercano en cada etapa de tu tratamiento.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                      activeCategory === cat
                        ? 'bg-[#0B3B36] text-[#F5E6C4] shadow-sm'
                        : 'border border-[#DED7C2] bg-white text-[#2F4B47] hover:border-[#0B3B36]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <SmileComparator />
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleServices.map((srv) => (
              <article
                key={srv.id}
                className="flex flex-col justify-between rounded-3xl border border-[#E5DEC9] bg-white p-6 shadow-xs transition hover:-translate-y-1 hover:border-[#C59B38] hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold tracking-wide text-[#A88022] uppercase">
                      {srv.category}
                    </span>
                    {srv.badge && (
                      <span className="rounded-full bg-[#0B3B36]/8 px-2.5 py-0.5 text-[11px] font-bold text-[#0B3B36]">
                        {srv.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-serif-display text-xl font-bold text-[#0B3B36]">
                    {srv.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4C635F]">{srv.shortDesc}</p>

                  <ul className="mt-4 space-y-2 border-t border-[#F0EBE0] pt-4">
                    {srv.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs font-medium text-[#2A4540]">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0B3B36]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#F0EBE0] pt-4 text-xs">
                  <span className="inline-flex items-center gap-1 font-semibold text-[#5A6E6A]">
                    <Clock className="h-3.5 w-3.5 text-[#A88022]" />
                    {srv.duration}
                  </span>
                  <a
                    href="#turnos"
                    onClick={() => setSelectedService(srv.title)}
                    className="font-bold text-[#0B3B36] underline decoration-[#E5C158] decoration-2 underline-offset-4 hover:text-[#A88022]"
                  >
                    Solicitar turno →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* OPINIONES */}
      <section id="opiniones" className="border-y border-[#E5DEC9] bg-[#F3EFE5] py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-1.5 text-sm font-bold text-[#A88022]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-[#E5C158] text-[#C59B38]" />
                ))}
                <span className="ml-1 text-[#0B3B36]">5.0 / 5.0 en Google Maps</span>
              </div>
              <h2 className="mt-2 font-serif-display text-3xl font-bold text-[#0B3B36]">
                Lo que valoran nuestros pacientes en Lanús
              </h2>
            </div>
            <a
              href={CLINIC_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-bold text-[#0B3B36] underline decoration-[#C59B38] underline-offset-4"
            >
              Ver ubicación en Google Maps →
            </a>
          </div>

          <div className="mt-9 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.author}
                className="rounded-3xl border border-[#E5DEC9] bg-white p-6 shadow-xs"
              >
                <div className="flex items-center gap-1 text-[#E5C158]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-[#E5C158]" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#2F4B47]">“{t.text}”</p>
                <div className="mt-5 flex items-center justify-between border-t border-[#F2EDE2] pt-3 text-xs">
                  <div>
                    <p className="font-bold text-[#0B3B36]">{t.author}</p>
                    <p className="text-[#697E7A]">{t.zone}</p>
                  </div>
                  <span className="rounded-full bg-[#FAF8F4] px-2.5 py-1 font-semibold text-[#0B3B36]">
                    {t.treatment}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TURNERO + HORARIOS Y UBICACIÓN */}
      <section id="turnos" className="py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
          {/* Turnero WhatsApp */}
          <div className="lg:col-span-7">
            <div className="rounded-[2rem] border border-[#E2D8BC] bg-white p-6 shadow-[0_24px_60px_-28px_rgba(11,59,54,0.28)] sm:p-9">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B3B36]/8 px-3 py-1 text-xs font-bold text-[#0B3B36]">
                <CalendarCheck className="h-3.5 w-3.5 text-[#A88022]" />
                Turnero Directo Sin Esperas
              </span>
              <h2 className="mt-3 font-serif-display text-3xl font-bold text-[#0B3B36]">
                Reservá tu consulta en 30 segundos
              </h2>
              <p className="mt-2 text-sm text-[#4C635F]">
                Completá tus preferencias y se abre nuestro WhatsApp con el mensaje armado para confirmarte horario al instante.
              </p>

              <form onSubmit={handleBookingSubmit} className="mt-7 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#0B3B36]">
                      Tu nombre y apellido
                    </label>
                    <input
                      type="text"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="Ej: Laura Fernández"
                      className="w-full rounded-xl border border-[#DDD5C0] bg-[#FAF8F4] px-4 py-3 text-sm text-[#0F2421] outline-none transition focus:border-[#0B3B36] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#0B3B36]">
                      Tratamiento o motivo
                    </label>
                    <select
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="w-full rounded-xl border border-[#DDD5C0] bg-[#FAF8F4] px-4 py-3 text-sm text-[#0F2421] outline-none transition focus:border-[#0B3B36] focus:bg-white"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="Pack Sonrisa Brillante Fiestas">
                        Pack Sonrisa Brillante Fiestas
                      </option>
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#0B3B36]">
                      Día preferido (horarios reales)
                    </label>
                    <select
                      value={selectedDay}
                      onChange={(e) => setSelectedDay(e.target.value)}
                      className="w-full rounded-xl border border-[#DDD5C0] bg-[#FAF8F4] px-4 py-3 text-sm text-[#0F2421] outline-none transition focus:border-[#0B3B36] focus:bg-white"
                    >
                      {SCHEDULE.filter((d) => d.open).map((d) => (
                        <option key={d.day} value={`${d.day} (${d.hours})`}>
                          {d.day} ({d.hours})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#0B3B36]">
                      Franja horaria
                    </label>
                    <select
                      value={selectedSlot}
                      onChange={(e) => setSelectedSlot(e.target.value)}
                      className="w-full rounded-xl border border-[#DDD5C0] bg-[#FAF8F4] px-4 py-3 text-sm text-[#0F2421] outline-none transition focus:border-[#0B3B36] focus:bg-white"
                    >
                      <option value="Mañana">Por la mañana</option>
                      <option value="Mediodía / Siesta">Mediodía</option>
                      <option value="Tarde">Por la tarde</option>
                      <option value="Primer horario disponible">Primer horario disponible</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#0B3B36]">
                    Mensaje opcional (dolor, prótesis a reparar, obra social)
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Contanos brevemente qué necesitás..."
                    className="w-full rounded-xl border border-[#DDD5C0] bg-[#FAF8F4] px-4 py-2.5 text-sm text-[#0F2421] outline-none transition focus:border-[#0B3B36] focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0B3B36] px-6 py-4 text-sm font-bold text-[#F5E6C4] shadow-lg transition hover:bg-[#104E47]"
                >
                  <MessageCircle className="h-4 w-4 text-[#E5C158]" />
                  Enviar solicitud por WhatsApp ({CLINIC_INFO.whatsappDisplay})
                </button>
              </form>
            </div>
          </div>

          {/* Horarios y Mapa */}
          <div id="ubicacion" className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#E5DEC9] bg-white p-6 shadow-xs">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-serif-display text-2xl font-bold text-[#0B3B36]">
                    Horarios & Contacto
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[#5A6E6A]">
                    <TrainFront className="h-3.5 w-3.5 text-[#A88022]" />
                    {CLINIC_INFO.landmark}
                  </p>
                </div>
                <ShieldCheck className="h-6 w-6 text-[#0B3B36]" />
              </div>

              <div className="mt-5 space-y-2 border-y border-[#F0EBE0] py-4">
                {SCHEDULE.map((item) => (
                  <div
                    key={item.day}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="font-semibold text-[#23433E]">{item.day}</span>
                    <span
                      className={
                        item.open
                          ? 'font-medium text-[#0B3B36]'
                          : 'text-xs font-semibold text-[#9BA8A5]'
                      }
                    >
                      {item.hours}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 space-y-3 text-sm">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A88022]" />
                  <span>
                    <strong>{CLINIC_INFO.address}</strong>, {CLINIC_INFO.city}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#0B3B36]" />
                  <a
                    href={buildWhatsAppUrl('Hola Alfa Odontología! Quisiera hacer una consulta.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#0B3B36] hover:underline"
                  >
                    WhatsApp: {CLINIC_INFO.whatsappDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#A88022]" />
                  <a
                    href={`tel:${CLINIC_INFO.landlineDisplay.replace(/\s+/g, '')}`}
                    className="font-medium text-[#2F4B47] hover:underline"
                  >
                    Tel. Línea: {CLINIC_INFO.landlineDisplay}
                  </a>
                </div>
              </div>

              <a
                href={CLINIC_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#0B3B36] px-4 py-2.5 text-xs font-bold text-[#0B3B36] transition hover:bg-[#0B3B36] hover:text-[#F5E6C4]"
              >
                <Navigation className="h-3.5 w-3.5" />
                Cómo llegar en Google Maps
              </a>
            </div>

            <div className="relative z-0 overflow-hidden rounded-3xl border border-[#E5DEC9] bg-white shadow-xs">
              <iframe
                title="Mapa Alfa Odontología Carlos Gardel 69 Lanús"
                src="https://www.google.com/maps?q=Carlos+Gardel+69,+Lanus,+Buenos+Aires,+Argentina&output=embed"
                className="h-56 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* PREGUNTAS FRECUENTES */}
      <section className="border-t border-[#E5DEC9] bg-[#F5F1E8] py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="text-center font-serif-display text-3xl font-bold text-[#0B3B36]">
            Preguntas frecuentes
          </h2>
          <div className="mt-8 space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-[#E5DEC9] bg-white px-5 py-4"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left text-sm font-bold text-[#0B3B36]"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#A88022] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm leading-relaxed text-[#4C635F]">{faq.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#072925] pt-10 pb-24 text-sm text-[#C7DBD7] sm:pb-16">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 sm:pr-52">
          <div>
            <p className="font-serif-display text-lg font-bold text-[#F5E6C4]">
              {CLINIC_INFO.name}
            </p>
            <p className="mt-1 text-xs text-[#9AB8B2]">
              {CLINIC_INFO.address} • Tel: {CLINIC_INFO.landlineDisplay} • WhatsApp:{' '}
              {CLINIC_INFO.whatsappDisplay}
            </p>
          </div>
          <p className="text-xs text-[#9AB8B2]">
            © {new Date().getFullYear()} Alfa Odontología — Lanús Oeste, Buenos Aires.
          </p>
        </div>
      </footer>

      {/* Botón flotante WhatsApp */}
      <a
        href={buildWhatsAppUrl(
          'Hola Alfa Odontología! Vi su página web y quisiera consultar por un turno.',
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir por WhatsApp a Alfa Odontología"
        className="fixed right-5 bottom-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#128C7E] px-5 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_-8px_rgba(18,140,126,0.7)] transition hover:scale-105 hover:bg-[#0E7468]"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp Turnos</span>
      </a>
    </div>
  );
}
