import { useState, useEffect, useRef } from "react";
import videoSrc from "@assets/CRIATIVO_01_1776789875850.mp4";
import {
  Brain,
  Heart,
  Hand,
  Eye,
  Play,
  ChevronDown,
  ChevronUp,
  Shield,
  CheckCircle,
  Star,
  Clock,
  Lock,
  Infinity,
  MessageCircle,
} from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/5531995784741?text=" +
  encodeURIComponent("Quero saber mais informações sobre o Guia de 0 a 3 anos");

function useCountdown(minutes: number) {
  const totalSeconds = minutes * 60;
  const [seconds, setSeconds] = useState(totalSeconds);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((s) => (s <= 1 ? totalSeconds : s - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [totalSeconds]);

  const m = String(Math.floor(seconds / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");
  return `${m}:${s}`;
}

const benefits = [
  {
    icon: <Brain className="w-8 h-8 text-blue-600" />,
    title: "Desenvolvimento Cognitivo",
    desc: "Atividades que estimulam raciocínio, memória e resolução de problemas desde os primeiros meses.",
    bg: "bg-blue-50",
    border: "border-blue-100",
  },
  {
    icon: <Heart className="w-8 h-8 text-pink-500" />,
    title: "Fortalecimento de Vínculos",
    desc: "Momentos de conexão que fortalecem o laço afetivo entre pais e bebê com segurança e amor.",
    bg: "bg-pink-50",
    border: "border-pink-100",
  },
  {
    icon: <Hand className="w-8 h-8 text-amber-500" />,
    title: "Coordenação Motora Fina",
    desc: "Exercícios práticos para desenvolver a destreza manual e preparar o bebê para novos desafios.",
    bg: "bg-amber-50",
    border: "border-amber-100",
  },
  {
    icon: <Eye className="w-8 h-8 text-purple-500" />,
    title: "Estímulo Visual e Auditivo",
    desc: "Atividades coloridas e sonoras que aguçam os sentidos e promovem o desenvolvimento sensorial.",
    bg: "bg-purple-50",
    border: "border-purple-100",
  },
];

const ageGroups = [
  {
    range: "0 – 3 meses",
    emoji: "🌱",
    desc: "Primeiros contatos visuais, reconhecimento de voz e estímulos suaves de toque.",
    bg: "bg-sky-50",
    accent: "bg-sky-400",
    text: "text-sky-700",
    border: "border-sky-200",
  },
  {
    range: "4 – 6 meses",
    emoji: "🌼",
    desc: "Exploração de objetos, primeiros sorrisos sociais e controle de cabeça.",
    bg: "bg-yellow-50",
    accent: "bg-yellow-400",
    text: "text-yellow-700",
    border: "border-yellow-200",
  },
  {
    range: "7 – 9 meses",
    emoji: "🌿",
    desc: "Engatinhar, sentar sem apoio e jogos de esconder e achar.",
    bg: "bg-green-50",
    accent: "bg-green-400",
    text: "text-green-700",
    border: "border-green-200",
  },
  {
    range: "10 – 12 meses",
    emoji: "🦋",
    desc: "Primeiros passos assistidos, imitação e pinça com os dedos.",
    bg: "bg-pink-50",
    accent: "bg-pink-400",
    text: "text-pink-700",
    border: "border-pink-200",
  },
  {
    range: "13 – 18 meses",
    emoji: "🚀",
    desc: "Linguagem em expansão, empilhar blocos e brincadeiras de faz de conta.",
    bg: "bg-orange-50",
    accent: "bg-orange-400",
    text: "text-orange-700",
    border: "border-orange-200",
  },
  {
    range: "2 – 3 anos",
    emoji: "🌟",
    desc: "Criatividade, socialização, pintura com dedos e histórias interativas.",
    bg: "bg-violet-50",
    accent: "bg-violet-400",
    text: "text-violet-700",
    border: "border-violet-200",
  },
];

const testimonials = [
  {
    name: "Ana Paula M.",
    avatar: "AP",
    avatarBg: "bg-green-500",
    time: "Hoje, 09:14",
    messages: [
      "Meninas! Precisei contar aqui no grupo 😍",
      "Comprei o Guia semana passada e JÁ fiz a atividade do Espelho com meu João de 5 meses",
      "Ele ficou olhando pra própria cara por uns 10 minutos!! nunca vi ele tão focado rsrsrs",
      "Recomendo MUITO! Vale cada centavo 🙌",
    ],
    ticks: "✓✓",
  },
  {
    name: "Mariana C.",
    avatar: "MC",
    avatarBg: "bg-blue-500",
    time: "Ontem, 21:47",
    messages: [
      "Gente, a atividade de Bolha de Sabão do guia é INCRÍVEL 🫧",
      "Minha Laís de 8 meses tentou pegar as bolhas e depois gargalhou tanto que eu filmei tudo",
      "Ela dorme melhor depois que faço as atividades do dia! Isso é real",
      "Amei o guia, super didático e fácil de seguir ❤️",
    ],
    ticks: "✓✓",
  },
  {
    name: "Fernanda R.",
    avatar: "FR",
    avatarBg: "bg-purple-500",
    time: "Segunda, 14:22",
    messages: [
      "Oi meninas, aqui mãe de primeira viagem com um bebê de 3 meses 😅",
      "Sempre tive medo de não estimular direito o meu Enzo",
      "Com o guia fiquei muito mais segura! Tem tudo passo a passo",
      "Já fiz as atividades de estímulo visual e ele respondeu super bem",
      "Compra sem medo! Garantia de 7 dias 🌟",
    ],
    ticks: "✓✓",
  },
];

const faqs = [
  {
    q: "Como recebo o acesso ao guia?",
    a: "Após a confirmação do pagamento, você recebe um e-mail com o link para download do PDF em até 5 minutos. O acesso é imediato e funciona em qualquer dispositivo — celular, tablet ou computador.",
  },
  {
    q: "Serve para bebês que ainda não engatinham?",
    a: "Sim! O guia começa com atividades para bebês de 0 a 3 meses, adaptadas para cada fase do desenvolvimento. Há exercícios específicos para bebês que ainda estão no colo, sem nenhum pré-requisito motor.",
  },
  {
    q: "O material é digital?",
    a: "Sim, é 100% digital em formato PDF. Você pode ler no celular, tablet ou computador, e também imprimir em casa para deixar à mão no dia a dia.",
  },
  {
    q: "Preciso comprar materiais especiais?",
    a: "Não! Todas as atividades foram pensadas para usar itens que você já tem em casa — panos coloridos, espelhos, potes, bolinhas e mais. Simples, econômico e eficaz.",
  },
  {
    q: "E se eu não gostar?",
    a: "Oferecemos garantia total de 7 dias. Se por qualquer motivo você não ficar satisfeita, basta enviar um e-mail e devolvemos 100% do seu dinheiro. Sem perguntas.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={`border rounded-2xl overflow-hidden transition-all duration-300 ${open ? "border-blue-200 bg-blue-50" : "border-gray-200 bg-white"}`}
    >
      <button
        className="w-full flex items-center justify-between px-5 py-4 text-left gap-3"
        onClick={() => setOpen(!open)}
      >
        <span className="font-semibold text-gray-800 text-sm leading-snug">{q}</span>
        {open ? (
          <ChevronUp className="w-5 h-5 text-blue-500 shrink-0" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-400 shrink-0" />
        )}
      </button>
      {open && (
        <div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed border-t border-blue-100 pt-3">
          {a}
        </div>
      )}
    </div>
  );
}

function WhatsAppBubble({
  message,
  isLast,
}: {
  message: string;
  isLast: boolean;
}) {
  return (
    <div className="flex justify-end mb-1">
      <div
        className={`bg-green-100 rounded-2xl rounded-tr-sm px-3 py-2 max-w-[85%] text-sm text-gray-800 shadow-sm`}
        style={{ borderRadius: isLast ? "12px 4px 12px 12px" : "12px 4px 4px 12px" }}
      >
        {message}
      </div>
    </div>
  );
}

export default function LandingPage() {
  const countdown = useCountdown(5);
  const videoElRef = useRef<HTMLVideoElement>(null);
  const [videoPlaying, setVideoPlaying] = useState(false);

  return (
    <div className="bg-gray-50 min-h-screen font-sans relative">
      {/* Floating WhatsApp Button */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
        className="fixed bottom-5 right-5 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 active:bg-green-700 rounded-full shadow-2xl flex items-center justify-center transition-colors pulse-cta"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          className="w-7 h-7 fill-white"
          aria-hidden="true"
        >
          <path d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.032 1.318-1.06 2.264v.114c-.015.99.472 1.977 1.017 2.78 1.23 1.82 2.506 3.41 4.554 4.34.616.287 2.035.888 2.722.888.817 0 2.15-.515 2.478-1.318.13-.302.155-.63.155-.946 0-.36-1.43-.918-1.732-1.075M16.005 30c-3.235 0-6.27-1.247-8.566-3.515L2 28l1.572-5.382A11.94 11.94 0 0 1 1.94 16C1.94 8.27 8.273 2 16.005 2 19.74 2 23.21 3.453 25.83 6.075a13.91 13.91 0 0 1 4.16 9.93C30 23.73 23.736 30 16 30Zm0-23.5c-5.302 0-9.625 4.323-9.625 9.625 0 1.957.587 3.842 1.69 5.453l.262.36-.95 3.226 3.298-.94.34.246a9.586 9.586 0 0 0 5.5 1.713c5.3 0 9.624-4.323 9.624-9.625a9.7 9.7 0 0 0-9.625-9.625" />
        </svg>
      </a>

      <div className="max-w-md mx-auto">

        {/* TOP BAR URGÊNCIA */}
        <div className="bg-red-600 text-white text-center py-3 px-4 sticky top-0 z-50 shadow-md">
          <div className="flex items-center justify-center gap-2 text-xs font-bold tracking-wide uppercase">
            <Clock className="w-4 h-4 animate-pulse" />
            <span>OFERTA POR TEMPO LIMITADO</span>
          </div>
          <div className="text-2xl font-black tabular-nums tracking-widest mt-0.5">
            {countdown}
          </div>
        </div>

        {/* HERO */}
        <section className="bg-white px-5 pt-8 pb-6">
          <div className="text-center mb-5">
            <span className="inline-block bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-3 uppercase tracking-wide">
              Guia Completo para Pais
            </span>
            <h1 className="text-2xl font-black text-blue-700 leading-tight mb-3">
              Estimule o Desenvolvimento do seu Bebê em casa com Atividades Simples e Divertidas!
            </h1>
            <p className="text-gray-600 text-sm leading-relaxed">
              O passo a passo prático para pais que querem transformar o tempo de tela em momentos de conexão e aprendizado.
            </p>
          </div>

          {/* Video Container */}
          <div
            className="relative mx-auto bg-black rounded-2xl overflow-hidden shadow-xl"
            style={{ aspectRatio: "4/5", maxWidth: "100%" }}
          >
            <video
              ref={videoElRef}
              src={videoSrc}
              className="absolute inset-0 w-full h-full object-cover"
              playsInline
              controls={videoPlaying}
              onPlay={() => setVideoPlaying(true)}
              onPause={() => setVideoPlaying(false)}
              onEnded={() => setVideoPlaying(false)}
            />
            {!videoPlaying && (
              <button
                type="button"
                onClick={() => {
                  const v = videoElRef.current;
                  if (v) {
                    v.muted = false;
                    v.play().catch(() => {
                      v.muted = true;
                      v.play();
                    });
                  }
                }}
                className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center bg-gradient-to-b from-blue-900/70 via-blue-800/40 to-blue-900/80 cursor-pointer"
              >
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm border-2 border-white/40 shadow-xl">
                  <Play className="w-10 h-10 text-white fill-white ml-1" />
                </div>
                <p className="text-white font-bold text-lg leading-snug drop-shadow">
                  Veja como funciona na prática!
                </p>
                <p className="text-blue-100 text-sm drop-shadow">
                  Atividades testadas e aprovadas por especialistas em desenvolvimento infantil
                </p>
                <div className="flex items-center gap-2 bg-white/10 rounded-xl px-4 py-2 border border-white/20 backdrop-blur-sm">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <span className="text-white text-xs ml-1 font-semibold">4.9 • +2.400 famílias</span>
                </div>
              </button>
            )}
          </div>

          {/* CTA Principal */}
          <div className="mt-6">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="pulse-cta block w-full bg-green-500 hover:bg-green-600 active:bg-green-700 text-white font-black text-lg py-5 rounded-2xl text-center shadow-lg transition-colors"
            >
              QUERO O GUIA AGORA 🎉
            </a>
            <p className="text-center text-xs text-gray-500 mt-2 flex items-center justify-center gap-1">
              <Lock className="w-3 h-3" />
              Atendimento direto pelo WhatsApp
            </p>
          </div>
        </section>

        {/* O QUE SEU BEBÊ VAI APRENDER */}
        <section className="px-5 py-8">
          <h2 className="text-xl font-black text-center text-gray-800 mb-1">
            O que seu bebê vai
          </h2>
          <h2 className="text-xl font-black text-center text-blue-600 mb-6">
            desenvolver e aprender
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {benefits.map((b) => (
              <div
                key={b.title}
                className={`${b.bg} ${b.border} border rounded-2xl p-4 flex flex-col gap-2`}
              >
                <div>{b.icon}</div>
                <p className="font-bold text-sm text-gray-800 leading-tight">{b.title}</p>
                <p className="text-xs text-gray-600 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* O QUE TEM DENTRO DO GUIA */}
        <section className="bg-white px-5 py-8">
          <h2 className="text-xl font-black text-center text-gray-800 mb-1">
            O que tem dentro
          </h2>
          <h2 className="text-xl font-black text-center text-blue-600 mb-2">
            do Guia
          </h2>
          <p className="text-center text-sm text-gray-500 mb-6">
            Atividades para cada fase do desenvolvimento
          </p>
          <div className="flex flex-col gap-3">
            {ageGroups.map((g) => (
              <div
                key={g.range}
                className={`${g.bg} ${g.border} border rounded-2xl p-4 flex items-start gap-3`}
              >
                <div className={`${g.accent} w-2 rounded-full self-stretch min-h-[40px]`} />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-2xl">{g.emoji}</span>
                    <span className={`font-black text-base ${g.text}`}>{g.range}</span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{g.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 bg-blue-50 border border-blue-100 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-blue-500" />
              <span className="font-bold text-sm text-blue-700">Mais de 60 atividades no total</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-blue-500" />
              <span className="font-bold text-sm text-blue-700">Passo a passo ilustrado</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-blue-500" />
              <span className="font-bold text-sm text-blue-700">Materiais simples e acessíveis</span>
            </div>
          </div>
        </section>

        {/* PROVA SOCIAL - DEPOIMENTOS */}
        <section className="px-5 py-8 bg-gray-50">
          <h2 className="text-xl font-black text-center text-gray-800 mb-1">
            O que as mães estão
          </h2>
          <h2 className="text-xl font-black text-center text-green-600 mb-2">
            falando no grupo
          </h2>
          <p className="text-center text-xs text-gray-400 mb-6 flex items-center justify-center gap-1">
            <MessageCircle className="w-3 h-3" />
            Depoimentos reais de mães que aplicaram o guia
          </p>

          <div className="flex flex-col gap-5">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
              >
                {/* WhatsApp Header */}
                <div className="bg-green-600 px-4 py-2.5 flex items-center gap-3">
                  <div
                    className={`w-8 h-8 ${t.avatarBg} rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0`}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-white text-xs font-bold">{t.name}</p>
                    <p className="text-green-200 text-xs">online</p>
                  </div>
                </div>
                {/* Messages */}
                <div className="bg-[#e5ddd5] bg-opacity-40 px-3 py-4">
                  <p className="text-center text-xs text-gray-400 mb-3">{t.time}</p>
                  {t.messages.map((msg, i) => (
                    <WhatsAppBubble
                      key={i}
                      message={msg}
                      isLast={i === t.messages.length - 1}
                    />
                  ))}
                  <div className="flex justify-end mt-1">
                    <span className="text-xs text-gray-400">{t.ticks}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* OFERTA */}
        <section id="oferta" className="bg-white px-5 py-8">
          <div className="bg-gradient-to-b from-blue-700 to-blue-900 rounded-2xl p-6 text-center text-white shadow-xl">
            <span className="inline-block bg-yellow-400 text-yellow-900 text-xs font-black uppercase px-3 py-1 rounded-full mb-4 tracking-wide">
              🔥 Oferta Especial — Tempo Limitado
            </span>
            <h2 className="text-xl font-black leading-tight mb-4">
              Guia de Atividades para Bebês de 0 a 3 anos
            </h2>

            <div className="mb-4">
              <p className="text-blue-200 text-sm mb-1 line-through">De R$ 69,00</p>
              <div className="flex items-end justify-center gap-1">
                <span className="text-white text-xl font-bold">R$</span>
                <span className="text-5xl font-black text-white leading-none">4</span>
                <span className="text-white text-xl font-bold mb-1">,90</span>
              </div>
              <p className="text-green-300 text-xs mt-1 font-semibold">
                Você economiza R$ 64,10 hoje!
              </p>
            </div>

            <div className="bg-white/10 rounded-xl p-4 mb-5 text-left flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <Infinity className="w-4 h-4 text-green-300 shrink-0" />
                <span className="text-sm text-white font-semibold">Acesso Vitalício</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-green-300 shrink-0" />
                <span className="text-sm text-white font-semibold">Garantia de 7 dias sem risco</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-300 shrink-0" />
                <span className="text-sm text-white font-semibold">+60 atividades passo a passo</span>
              </div>
            </div>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="pulse-cta block w-full bg-green-500 hover:bg-green-400 text-white font-black text-xl py-5 rounded-2xl shadow-lg transition-colors"
            >
              QUERO O GUIA AGORA 🎉
            </a>
            <p className="text-blue-200 text-xs mt-3 flex items-center justify-center gap-1">
              <Lock className="w-3 h-3" />
              Pagamento seguro via Pix ou Cartão
            </p>
          </div>

          {/* Selos */}
          <div className="mt-5 flex items-center justify-center gap-4">
            <div className="flex flex-col items-center gap-1 text-center">
              <div className="w-12 h-12 bg-green-50 border-2 border-green-200 rounded-full flex items-center justify-center">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-xs text-gray-500 font-semibold">Pagamento<br />Seguro</span>
            </div>
            <div className="flex flex-col items-center gap-1 text-center">
              <div className="w-12 h-12 bg-blue-50 border-2 border-blue-200 rounded-full flex items-center justify-center">
                <Lock className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-xs text-gray-500 font-semibold">Dados<br />Protegidos</span>
            </div>
            <div className="flex flex-col items-center gap-1 text-center">
              <div className="w-12 h-12 bg-yellow-50 border-2 border-yellow-200 rounded-full flex items-center justify-center">
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
              </div>
              <span className="text-xs text-gray-500 font-semibold">Satisfação<br />Garantida</span>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-5 py-8 bg-gray-50">
          <h2 className="text-xl font-black text-center text-gray-800 mb-1">
            Dúvidas frequentes
          </h2>
          <p className="text-center text-sm text-gray-500 mb-6">
            Respondemos tudo para você
          </p>
          <div className="flex flex-col gap-3">
            {faqs.map((f) => (
              <FAQItem key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </section>

        {/* RODAPÉ / GARANTIA */}
        <footer className="bg-white px-5 pt-8 pb-12">
          {/* Garantia Banner */}
          <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-5 flex gap-4 items-center mb-6">
            <div className="w-16 h-16 bg-green-100 border-2 border-green-300 rounded-full flex items-center justify-center shrink-0">
              <Shield className="w-8 h-8 text-green-600" />
            </div>
            <div>
              <p className="font-black text-green-700 text-base">Garantia de 7 dias</p>
              <p className="text-sm text-gray-600 leading-relaxed mt-0.5">
                Se não ficar 100% satisfeita, devolvemos cada centavo. Sem perguntas, sem complicação.
              </p>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-6 text-center">
            <p className="text-xs text-gray-400 leading-relaxed mb-3">
              © 2025 Guia de Atividades para Bebês. Todos os direitos reservados.
            </p>
            <div className="flex items-center justify-center gap-3 text-xs text-gray-400">
              <a href="#" className="hover:text-gray-600 underline">Termos de Uso</a>
              <span>•</span>
              <a href="#" className="hover:text-gray-600 underline">Política de Privacidade</a>
              <span>•</span>
              <a href="#" className="hover:text-gray-600 underline">Contato</a>
            </div>
            <p className="text-xs text-gray-300 mt-3">
              Este produto é digital. O acesso é enviado por e-mail após a confirmação do pagamento.
            </p>
          </div>
        </footer>

      </div>
    </div>
  );
}
