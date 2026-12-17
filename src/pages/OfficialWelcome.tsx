import {ArrowRight} from 'lucide-react';
import hero from '@/assets/gas-delivery.webp';
import Logo from '@/components/features/Logo';

const APP_URL = 'https://app.gasmais.online/';
const STEPS = [
  ['Indica a morada', 'Abre a app e indica onde queres receber a botija.'],
  ['Escolhe a botija', 'Consulta as opções da tua zona e revê o total antes de confirmar.'],
  ['Acompanha a entrega', 'Quando o pedido estiver a caminho, segue a entrega na app.'],
] as const;

export default function OfficialWelcome() {
  return <>
    <header className="border-b border-line bg-cream/95">
      <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-x-5 gap-y-2 px-5 py-3 md:px-10">
        <Logo/>
        <a href="#como-funciona" className="flex min-h-12 items-center text-sm font-semibold hover:underline">Como funciona</a>
      </div>
    </header>
    <main className="mx-auto max-w-[1320px] px-5 md:px-10">
      <section className="grid items-center gap-9 py-10 sm:py-14 lg:grid-cols-[1fr_1.06fr] lg:py-16">
        <div>
          <span className="eyebrow">Entrega de gás no Namibe</span>
          <h1 className="mt-4 font-heading text-[clamp(2.75rem,7vw,4.75rem)] font-semibold leading-[1.06] tracking-[-.055em]">Gás em casa.<br/>Sem fila.</h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">A cozinha não pode parar. Abre o +Gás para veres as botijas disponíveis na tua zona e fazeres o teu pedido.</p>
          <a href={APP_URL} className="btn-primary mt-7 !min-h-[56px] !px-6">Pedir gás <ArrowRight size={21} className="ml-4" aria-hidden="true"/></a>
          <p className="mt-3 text-sm text-muted">A app abre no navegador. Não precisas instalar nada.</p>
        </div>
        <img src={hero} alt="Entregador de gás a entregar uma botija à porta de casa" fetchPriority="high" className="h-[320px] w-full rounded-[28px] object-cover shadow-soft sm:h-[420px]"/>
      </section>
      <section id="como-funciona" className="scroll-mt-6 border-t border-line py-10">
        <h2 className="font-heading text-3xl font-semibold tracking-tight">Como funciona</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {STEPS.map(([title, description], index) => <li key={title} className="rounded-2xl border border-line bg-paper p-5">
            <span aria-hidden="true" className="text-sm font-bold text-ink">0{index + 1}</span>
            <h3 className="mt-2 font-heading text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
          </li>)}
        </ol>
        <a href={APP_URL} className="btn-primary mt-6">Abrir a app <ArrowRight size={18} className="ml-3" aria-hidden="true"/></a>
      </section>
    </main>
    <footer className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-4 border-t border-line px-5 py-5 md:px-10">
      <Logo compact/>
      <p className="text-sm text-muted">Feito para Angola. Entregue com cuidado.</p>
    </footer>
  </>;
}
