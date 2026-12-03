import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Clock, MapPin, Menu, Navigation, Phone, Scissors, Star, X, ChevronLeft, ChevronRight, Sparkles, Baby, PenTool } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { WhatsAppIcon, InstagramIcon } from "@/components/site/brand-icons";
import logo from "@/assets/imperium-logo.webp.asset.json";
import frente from "@/assets/frente.webp.asset.json";
import frente2 from "@/assets/frente2.webp.asset.json";
import interior from "@/assets/interior.webp.asset.json";
import corte from "@/assets/corte.webp.asset.json";
import c5 from "@/assets/cliente5.webp.asset.json";
import c6 from "@/assets/cliente6.webp.asset.json";
import c7 from "@/assets/cliente7.webp.asset.json";
import c9 from "@/assets/cliente9.webp.asset.json";
import c10 from "@/assets/cliente10.webp.asset.json";

const WHATSAPP = "https://wa.me/5511947402392?text=" + encodeURIComponent("Olá! Gostaria de agendar um horário na Imperium.");
const PHONE = "tel:+5511947402392";
const INSTAGRAM = "https://www.instagram.com/imperium_barbershopofc/";
const ADDRESS = "R. Francisco Pereira, 27 — Vila Galvão, Guarulhos — SP, 07071-060";
const MAPS = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("IMPERIUM BARBERSHOP OFICIAL, Rua Francisco Pereira 27, Vila Galvão, Guarulhos");
const MAP_EMBED = "https://maps.google.com/maps?q=-23.456946,-46.566648&z=17&output=embed";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Imperium Barber Shop Oficial — Barbearia em Vila Galvão, Guarulhos" },
      { name: "description", content: "Cortes, degradê, barba, desenhos e tranças em Vila Galvão, Guarulhos. Seg a sáb, 9h às 19h. Agende pelo WhatsApp." },
      { property: "og:title", content: "Imperium Barber Shop Oficial" },
      { property: "og:description", content: "Barbearia em Vila Galvão, Guarulhos. Agende pelo WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Cat = "Cortes" | "Barba" | "Desenhos" | "Tranças";
const works: { src: string; alt: string; cat: Cat }[] = [
  { src: c7.url, alt: "Barba e corte finalizados pelo barbeiro da Imperium", cat: "Barba" },
  { src: c6.url, alt: "Corte social com degradê em cliente jovem", cat: "Cortes" },
  { src: c9.url, alt: "Corte com risco desenhado na lateral", cat: "Desenhos" },
  { src: c10.url, alt: "Tranças com degradê lateral e barba alinhada", cat: "Tranças" },
  { src: c5.url, alt: "Corte infantil com degradê e risco", cat: "Desenhos" },
  { src: corte.url, alt: "Degradê baixo em cliente com tatuagens", cat: "Cortes" },
];
const cats: ("Todos" | Cat)[] = ["Todos", "Cortes", "Barba", "Desenhos", "Tranças"];

const services = [
  { icon: Scissors, title: "Corte masculino", text: "Social, degradê e acabamento na navalha." },
  { icon: Sparkles, title: "Barba", text: "Modelagem, alinhamento e acabamento." },
  { icon: PenTool, title: "Desenhos e riscos", text: "Detalhes feitos à mão na lateral." },
  { icon: Baby, title: "Corte infantil", text: "Cortes para os pequenos, com paciência." },
];

const nav = [["Sobre", "#sobre"], ["Serviços", "#servicos"], ["Portfólio", "#portfolio"], ["Avaliações", "#avaliacoes"], ["Contato", "#contato"]] as const;

function Index() {
  const [open, setOpen] = useState(false);
  const [cat, setCat] = useState<(typeof cats)[number]>("Todos");
  const [idx, setIdx] = useState<number | null>(null);
  const list = cat === "Todos" ? works : works.filter((w) => w.cat === cat);
  const current = idx === null ? undefined : list[idx];
  const step = (d: number) => setIdx((i) => (i === null ? i : (i + d + list.length) % list.length));

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#inicio" className="flex items-center gap-3">
            <img src={logo.url} alt="Logotipo Imperium Barbershop" className="h-11 w-auto rounded-sm" />
            <span className="font-display text-lg font-semibold tracking-wide">Imperium</span>
          </a>
          <nav className="hidden items-center gap-7 md:flex">
            {nav.map(([l, h]) => <a key={h} href={h} className="text-sm font-medium text-muted-foreground transition-colors hover:text-gold">{l}</a>)}
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md bg-gold px-4 py-2 text-sm font-semibold text-gold-foreground hover:opacity-90"><WhatsAppIcon className="size-4" />Agendar</a>
          </nav>
          <button className="md:hidden" aria-label={open ? "Fechar menu" : "Abrir menu"} onClick={() => setOpen(!open)}>{open ? <X className="size-6" /> : <Menu className="size-6" />}</button>
        </div>
        {open && (
          <nav className="flex flex-col gap-1 border-t border-border bg-background px-5 py-4 md:hidden">
            {nav.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="py-2 font-medium">{l}</a>)}
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-gold px-4 py-3 font-semibold text-gold-foreground"><WhatsAppIcon className="size-4" />Agendar pelo WhatsApp</a>
          </nav>
        )}
      </header>

      {/* Hero */}
      <section id="inicio" className="relative overflow-hidden pt-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-[1.1fr_1fr] md:py-20">
          <div>
            <img src={logo.url} alt="" className="mb-6 h-24 w-auto rounded-md md:hidden" />
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">Imperium Barber Shop Oficial</p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">Seu estilo,<br />bem cuidado.</h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">Cortes, degradê, barba, desenhos e tranças no coração da Vila Galvão, em Guarulhos. Atendimento de segunda a sábado.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md bg-gold px-6 py-3 font-semibold text-gold-foreground shadow-lg hover:opacity-90"><WhatsAppIcon className="size-5" />Agendar pelo WhatsApp</a>
              <a href="#sobre" className="inline-flex items-center gap-2 rounded-md border border-gold/50 px-6 py-3 font-semibold hover:bg-accent">Conheça a barbearia</a>
            </div>
            <div className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
              <Star className="size-4 fill-gold text-gold" /><span><strong className="text-foreground">5,0</strong> no Google · 28 avaliações</span>
            </div>
          </div>
          <div className="relative">
            <img src={frente.url} alt="Fachada da Imperium Barbershop com o logotipo dourado e o salão iluminado" fetchPriority="high" className="aspect-[4/5] w-full rounded-xl border border-border object-cover shadow-2xl" />
            <img src={c7.url} alt="Cliente com barba feita na Imperium" className="absolute -bottom-6 -left-6 hidden w-40 rounded-lg border-4 border-background object-cover shadow-xl sm:block" />
          </div>
        </div>
      </section>

      {/* Sobre */}
      <section id="sobre" className="border-t border-border bg-card py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2 md:items-center">
          <div className="grid grid-cols-2 gap-3">
            <img src={interior.url} alt="Estações de atendimento da Imperium" loading="lazy" className="aspect-[3/4] w-full rounded-lg object-cover" />
            <img src={frente2.url} alt="Entrada da Imperium à noite" loading="lazy" className="mt-10 aspect-[3/4] w-full rounded-lg object-cover" />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">A Imperium</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Um espaço feito para você sair renovado</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">Na Rua Francisco Pereira, a Imperium reúne estações completas, ambiente climatizado e uma equipe atenta aos detalhes — do degradê mais limpo à barba bem desenhada.</p>
            <ul className="mt-6 space-y-3 text-muted-foreground">
              <li className="flex gap-3"><Clock className="mt-0.5 size-5 shrink-0 text-gold" />Segunda a sábado, das 9h às 19h</li>
              <li className="flex gap-3"><MapPin className="mt-0.5 size-5 shrink-0 text-gold" />{ADDRESS}</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="py-20">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">Serviços</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">O que fazemos</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-xl border border-border bg-card p-6">
                <Icon className="size-7 text-gold" strokeWidth={1.75} />
                <h3 className="mt-4 font-sans text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted-foreground">Valores e outros serviços (como tranças) sob consulta pelo WhatsApp.</p>
        </div>
      </section>

      {/* Portfólio */}
      <section id="portfolio" className="border-t border-border bg-card py-20">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">Portfólio</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Trabalhos da casa</h2>
          <div className="mt-8 flex flex-wrap gap-2" role="tablist">
            {cats.map((c) => (
              <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)} className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${cat === c ? "border-gold bg-gold text-gold-foreground" : "border-border text-muted-foreground hover:text-foreground"}`}>{c}</button>
            ))}
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
            {list.map((w, i) => (
              <button key={w.src} onClick={() => setIdx(i)} className="group relative overflow-hidden rounded-lg border border-border" aria-label={`Ampliar: ${w.alt}`}>
                <img src={w.src} alt={w.alt} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute bottom-2 left-2 rounded bg-background/80 px-2 py-0.5 text-xs font-medium">{w.cat}</span>
              </button>
            ))}
          </div>
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 font-semibold text-gold hover:underline"><InstagramIcon className="size-5" />Veja mais no Instagram</a>
        </div>
      </section>

      <Dialog open={current !== undefined} onOpenChange={(o) => !o && setIdx(null)}>
        <DialogContent className="max-w-3xl border-border bg-background p-3">
          <DialogTitle className="sr-only">{current?.cat ?? "Foto"}</DialogTitle>
          <DialogDescription className="sr-only">{current?.alt}</DialogDescription>
          {current && <img src={current.src} alt={current.alt} className="max-h-[80vh] w-full rounded object-contain" />}
          <div className="flex items-center justify-between">
            <button onClick={() => step(-1)} aria-label="Foto anterior" className="rounded-full p-2 hover:bg-accent"><ChevronLeft className="size-6" /></button>
            <p className="text-sm text-muted-foreground">{current?.alt}</p>
            <button onClick={() => step(1)} aria-label="Próxima foto" className="rounded-full p-2 hover:bg-accent"><ChevronRight className="size-6" /></button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Avaliações */}
      <section id="avaliacoes" className="py-20">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">Avaliações</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Nota 5,0 no Google</h2>
          <div className="mt-5 flex justify-center gap-1">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="size-7 fill-gold text-gold" />)}</div>
          <p className="mt-4 text-lg text-muted-foreground">Com base em 28 avaliações de clientes, que destacam o atendimento, o ambiente acolhedor e o preço justo.</p>
          <a href={MAPS} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-md border border-gold/50 px-5 py-2.5 font-semibold hover:bg-accent"><Star className="size-4" />Ler as avaliações no Google</a>
        </div>
      </section>

      {/* Localização e contato */}
      <section id="contato" className="border-t border-border bg-card py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">Contato e agendamento</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Venha nos visitar</h2>
            <ul className="mt-6 space-y-4 text-lg">
              <li className="flex gap-3"><MapPin className="mt-1 size-5 shrink-0 text-gold" />{ADDRESS}</li>
              <li className="flex gap-3"><Clock className="mt-1 size-5 shrink-0 text-gold" />Seg a sáb, 9h às 19h · Domingo fechado</li>
              <li className="flex gap-3"><Phone className="mt-1 size-5 shrink-0 text-gold" /><a href={PHONE} className="hover:text-gold">(11) 94740-2392</a></li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md bg-gold px-5 py-3 font-semibold text-gold-foreground hover:opacity-90"><WhatsAppIcon className="size-5" />WhatsApp</a>
              <a href={PHONE} className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 font-semibold hover:bg-accent"><Phone className="size-5" />Ligar</a>
              <a href={MAPS} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 font-semibold hover:bg-accent"><Navigation className="size-5" />Como chegar</a>
            </div>
          </div>
          <iframe title="Mapa da Imperium Barbershop" src={MAP_EMBED} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-80 w-full rounded-xl border border-border md:h-full md:min-h-80" />
        </div>
      </section>

      <footer className="border-t border-border py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 text-center sm:flex-row sm:justify-between sm:text-left">
          <div className="flex items-center gap-3">
            <img src={logo.url} alt="Imperium Barbershop" loading="lazy" className="h-12 w-auto rounded-sm" />
            <div><p className="font-display font-semibold">Imperium Barber Shop Oficial</p><p className="text-sm text-muted-foreground">Vila Galvão · Guarulhos — SP</p></div>
          </div>
          <div className="flex gap-3">
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="rounded-full border border-border p-2.5 hover:text-gold"><InstagramIcon className="size-5" /></a>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="rounded-full border border-border p-2.5 hover:text-gold"><WhatsAppIcon className="size-5" /></a>
            <a href={MAPS} target="_blank" rel="noopener noreferrer" aria-label="Google Maps" className="rounded-full border border-border p-2.5 hover:text-gold"><MapPin className="size-5" /></a>
          </div>
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Imperium Barbershop</p>
        </div>
      </footer>

      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="Agendar pelo WhatsApp" className="fixed bottom-5 right-5 z-30 rounded-full bg-gold p-4 text-gold-foreground shadow-xl md:hidden"><WhatsAppIcon className="size-6" /></a>
    </div>
  );
}
