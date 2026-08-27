import React, { useState, useEffect, useRef } from 'react';
import { 
  Calendar, Clock, Scissors, MapPin, Phone, MessageSquare, Star, Play, Pause, 
  Volume2, VolumeX, Maximize, X, ChevronLeft, ChevronRight, CheckCircle2, 
  Instagram, Facebook, Award, Shield, Coffee, Users, Sparkles, Filter, Zap
} from 'lucide-react';
import { BarbersCarousel } from './components/BarbersCarousel';
import { FloatingWhatsApp, WHATSAPP_CONFIG } from './components/FloatingWhatsApp';
import logoImg from './assets/images/pb_logo_1786578642268.jpg';

// Data Types
interface Service {
  id: string;
  name: string;
  desc: string;
  duration: string;
  category: string;
}

interface CaseStudy {
  id: number;
  title: string;
  category: 'Cortes' | 'Barbas' | 'Estilos';
  img: string;
  optImg: string;
  driveId: string;
  driveUrl: string;
}

interface Review {
  id: number;
  author: string;
  initials: string;
  stars: number;
  text: string;
  date: string;
}

const SERVICES: Service[] = [
  { id: 'corte', name: 'Corte Masculino', desc: 'Tesoura, máquina ou degradê perfeito adaptado ao seu formato de rosto e estilo.', duration: '35 min', category: 'Corte' },
  { id: 'barba', name: 'Barba Tradicional', desc: 'Desenho, alinhamento preciso e modelagem da barba com acabamento impecável na navalha.', duration: '30 min', category: 'Barba' },
  { id: 'barboterapia', name: 'Barboterapia', desc: 'Toalha quente, óleos essenciais, massagem facial e navalha afiada para máximo relaxamento.', duration: '45 min', category: 'Tratamento' },
  { id: 'combo', name: 'Combo Pena Branca', desc: 'O pacote completo de Corte + Barba para renovar o visual com desconto e agilidade.', duration: '60 min', category: 'Combo' },
  { id: 'limpeza', name: 'Limpeza de Pele', desc: 'Esfoliação, hidratação profunda e remoção de impurezas para revitalizar seu rosto.', duration: '40 min', category: 'Tratamento' },
  { id: 'infantil', name: 'Corte Infantil', desc: 'Atendimento paciente, rápido e carinhoso para os pequenos saírem felizes e estilosos.', duration: '30 min', category: 'Corte' },
];

const REVIEWS: Review[] = [
  { id: 1, author: 'Lucas Silva', initials: 'LS', stars: 5, text: 'Lugar sensacional! O atendimento é nota 1000, o café é bom e o corte sai perfeito todas as vezes. Não troco por nada!', date: 'há 2 semanas' },
  { id: 2, author: 'Matheus Ribeiro', initials: 'MR', stars: 5, text: 'Barbearia top de linha em Joinville. Ambiente limpo, organizado e os caras mandam muito bem na navalha e tesoura.', date: 'há 1 mês' },
  { id: 3, author: 'Fernando Souza', initials: 'FS', stars: 5, text: 'Atendimento rápido e com muita qualidade. Sempre faço a barboterapia com a toalha quente, é relaxamento puro!', date: 'há 3 semanas' },
  { id: 4, author: 'Gabriel Santos', initials: 'GS', stars: 5, text: 'Melhor barbearia do Vila Nova! Preço justo pelo serviço de altíssimo nível. Recomendo a todos da região.', date: 'há 1 mês' },
  { id: 5, author: 'Rodrigo Oliveira', initials: 'RO', stars: 5, text: 'Cheguei sem agendar e fui super bem atendido. Barbeiros extremamente atenciosos, cerveja trincando e conversa boa.', date: 'há 2 meses' },
];

const CASES: CaseStudy[] = [
  { 
    id: 1, 
    title: 'Fade Navalhado com Risco Lateral', 
    category: 'Cortes', 
    img: '/media/cases/case-01.jpg', 
    optImg: '/media/opt/case-01-800.jpg',
    driveId: '18bGH4IwAKfZ-0OmR3Ouy8z31nzRQVAOh',
    driveUrl: 'https://drive.google.com/file/d/18bGH4IwAKfZ-0OmR3Ouy8z31nzRQVAOh/view?usp=drive_link'
  },
  { 
    id: 2, 
    title: 'Barba Alinhada com Contorno Na Navalha', 
    category: 'Barbas', 
    img: '/media/cases/case-02.jpg', 
    optImg: '/media/cases/case-02.jpg',
    driveId: '16bfF5WXqf0xzpcCEXmFU4IryjBEoykou',
    driveUrl: 'https://drive.google.com/file/d/16bfF5WXqf0xzpcCEXmFU4IryjBEoykou/view?usp=drive_link'
  },
  { 
    id: 3, 
    title: 'Corte Clássico Social com Pomada Matte', 
    category: 'Estilos', 
    img: '/media/cases/case-03.jpg', 
    optImg: '/media/opt/case-03-800.jpg',
    driveId: '1nD3ItDMwwq0i7nVyv8crmqzA1czFDFLR',
    driveUrl: 'https://drive.google.com/file/d/1nD3ItDMwwq0i7nVyv8crmqzA1czFDFLR/view?usp=drive_link'
  },
  { 
    id: 4, 
    title: 'Low Fade Texturizado', 
    category: 'Cortes', 
    img: '/media/cases/case-04.jpg', 
    optImg: '/media/opt/case-04-800.jpg',
    driveId: '15QAK2xV2BygjyBirKja5QKiCj5_l0oNx',
    driveUrl: 'https://drive.google.com/file/d/15QAK2xV2BygjyBirKja5QKiCj5_l0oNx/view?usp=drive_link'
  },
  { 
    id: 5, 
    title: 'Barboterapia com Hidratação de Fios', 
    category: 'Barbas', 
    img: '/media/cases/case-05.jpg', 
    optImg: '/media/cases/case-05.jpg',
    driveId: '1aRTGg4ponRkHRYU0uyLiK1F8xs533z8i',
    driveUrl: 'https://drive.google.com/file/d/1aRTGg4ponRkHRYU0uyLiK1F8xs533z8i/view?usp=drive_link'
  },
  { 
    id: 6, 
    title: 'Executive Contour Tradicional', 
    category: 'Estilos', 
    img: '/media/cases/case-06.jpg', 
    optImg: '/media/opt/case-06-800.jpg',
    driveId: '1a4-uad77laCOcXzK7ssN_OartNUmUNkG',
    driveUrl: 'https://drive.google.com/file/d/1a4-uad77laCOcXzK7ssN_OartNUmUNkG/view?usp=drive_link'
  },
  { 
    id: 7, 
    title: 'Taper Fade Moderno', 
    category: 'Cortes', 
    img: '/media/cases/case-07.jpg', 
    optImg: '/media/opt/case-07-800.jpg',
    driveId: '1HMbJSCtADmEEwIoOSDEiFs7-WdqfgZzd',
    driveUrl: 'https://drive.google.com/file/d/1HMbJSCtADmEEwIoOSDEiFs7-WdqfgZzd/view?usp=drive_link'
  },
  { 
    id: 8, 
    title: 'Barba Lenhador Desenhada', 
    category: 'Barbas', 
    img: '/media/cases/case-08.jpg', 
    optImg: '/media/opt/case-08-800.jpg',
    driveId: '1A0h2Bg-KlCsro47nORKX0n4l2Ym0J9O4',
    driveUrl: 'https://drive.google.com/file/d/1A0h2Bg-KlCsro47nORKX0n4l2Ym0J9O4/view?usp=drive_link'
  },
  { 
    id: 9, 
    title: 'Slick Back Retrô com Brilho', 
    category: 'Estilos', 
    img: '/media/cases/case-09.jpg', 
    optImg: '/media/cases/case-09.jpg',
    driveId: '1OxtULNwbpxUT_UJpiLmQ1hXiLzf4Kmvw',
    driveUrl: 'https://drive.google.com/file/d/1OxtULNwbpxUT_UJpiLmQ1hXiLzf4Kmvw/view?usp=drive_link'
  },
  { 
    id: 10, 
    title: 'Mid Fade com Topete Modelado', 
    category: 'Cortes', 
    img: '/media/cases/case-10.jpg', 
    optImg: '/media/opt/case-10-800.jpg',
    driveId: '1_nGGEPzUTHqVhti6lmIEKfUslXFDOx53',
    driveUrl: 'https://drive.google.com/file/d/1_nGGEPzUTHqVhti6lmIEKfUslXFDOx53/view?usp=drive_link'
  },
  { 
    id: 11, 
    title: 'Barba Curta Quadrada Alinhada', 
    category: 'Barbas', 
    img: '/media/cases/case-11.jpg', 
    optImg: '/media/cases/case-11.jpg',
    driveId: '1xQptG0UiPMpvwTfjtFDCoDXIvpR6HUFF',
    driveUrl: 'https://drive.google.com/file/d/1xQptG0UiPMpvwTfjtFDCoDXIvpR6HUFF/view?usp=drive_link'
  },
  { 
    id: 12, 
    title: 'Pompadour Moderno', 
    category: 'Estilos', 
    img: '/media/cases/case-12.jpg', 
    optImg: '/media/opt/case-12-800.jpg',
    driveId: '12Tw2dSLqMmY0rH2gMpjEPLkwklFmlKAw',
    driveUrl: 'https://drive.google.com/file/d/12Tw2dSLqMmY0rH2gMpjEPLkwklFmlKAw/view?usp=drive_link'
  },
  { 
    id: 13, 
    title: 'Buzz Cut Fade', 
    category: 'Cortes', 
    img: '/media/cases/case-13.jpg', 
    optImg: '/media/cases/case-13.jpg',
    driveId: '1THyNC8wzTJ8VRUNZOTLTA5FlRIlAcc25',
    driveUrl: 'https://drive.google.com/file/d/1THyNC8wzTJ8VRUNZOTLTA5FlRIlAcc25/view?usp=drive_link'
  },
  { 
    id: 14, 
    title: 'Barba com Toalha Quente & Óleos', 
    category: 'Barbas', 
    img: '/media/cases/case-14.jpg', 
    optImg: '/media/opt/case-14-800.jpg',
    driveId: '1cPORGM-hB7Np8ojm3fKIchmB3Z7JsXYF',
    driveUrl: 'https://drive.google.com/file/d/1cPORGM-hB7Np8ojm3fKIchmB3Z7JsXYF/view?usp=drive_link'
  },
  { 
    id: 15, 
    title: 'Side Part Clássico Dividido', 
    category: 'Estilos', 
    img: '/media/cases/case-15.jpg', 
    optImg: '/media/opt/case-15-800.jpg',
    driveId: '1a6dhOXz0UX0KrEt1ACGqn8-mFMOTPqYX',
    driveUrl: 'https://drive.google.com/file/d/1a6dhOXz0UX0KrEt1ACGqn8-mFMOTPqYX/view?usp=drive_link'
  },
  { 
    id: 16, 
    title: 'High Fade Degradê Marcado', 
    category: 'Cortes', 
    img: '/media/cases/case-16.jpg', 
    optImg: '/media/cases/case-16.jpg',
    driveId: '1VO5sZj2Ve8wlIm2qw0Xl3DJc91afcLFk',
    driveUrl: 'https://drive.google.com/file/d/1VO5sZj2Ve8wlIm2qw0Xl3DJc91afcLFk/view?usp=drive_link'
  },
  { 
    id: 17, 
    title: 'Barba Esfumada Degradê', 
    category: 'Barbas', 
    img: '/media/cases/case-17.jpg', 
    optImg: '/media/cases/case-17.jpg',
    driveId: '1_fx4wD892h7md46u01n5EKziHC_lSDYa',
    driveUrl: 'https://drive.google.com/file/d/1_fx4wD892h7md46u01n5EKziHC_lSDYa/view?usp=drive_link'
  },
  { 
    id: 18, 
    title: 'Visual Premium Pena Branca', 
    category: 'Estilos', 
    img: '/media/cases/case-18.jpg', 
    optImg: '/media/cases/case-18.jpg',
    driveId: '1MMQqFwLvz1a7kOT7GR1GH7KJkGdqgik2',
    driveUrl: 'https://drive.google.com/file/d/1MMQqFwLvz1a7kOT7GR1GH7KJkGdqgik2/view?usp=drive_link'
  },
];

export default function App() {
  // State
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<'Todos' | 'Cortes' | 'Barbas' | 'Estilos' | 'Google Drive'>('Todos');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  
  // Video Player State
  const [isPlaying, setIsPlaying] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState('0:00');
  const [duration, setDuration] = useState('0:00');
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Direct WhatsApp Booking Handler (no forms/questions asked)
  const handleDirectWhatsApp = (serviceName?: string) => {
    const message = serviceName
      ? `Olá! Gostaria de agendar o serviço *${serviceName}* na Pena Branca Barbearia.`
      : `Olá! Gostaria de agendar um horário na Pena Branca Barbearia.`;
    window.open(`https://wa.me/${WHATSAPP_CONFIG.phone}?text=${encodeURIComponent(message)}`, '_blank');
  };

  // Scroll detection
  useEffect(() => {
    document.body.classList.add('js');
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when overlay/modal is active
  useEffect(() => {
    if (mobileMenuOpen || lightboxIndex !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen, lightboxIndex]);

  // Keyboard & Touch controls for Lightbox
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') handlePrevLightbox();
      if (e.key === 'ArrowRight') handleNextLightbox();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diffX = touchStartX.current - touchEndX;

    if (Math.abs(diffX) > 40) {
      if (diffX > 0) {
        handleNextLightbox();
      } else {
        handlePrevLightbox();
      }
    }
    touchStartX.current = null;
  };

  // Video time update
  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const current = videoRef.current.currentTime;
    const dur = videoRef.current.duration || 1;
    setVideoProgress((current / dur) * 100);

    const formatTime = (secs: number) => {
      const mins = Math.floor(secs / 60);
      const s = Math.floor(secs % 60);
      return `${mins}:${s < 10 ? '0' : ''}${s}`;
    };

    setCurrentTime(formatTime(current));
    if (!isNaN(dur) && dur > 1) setDuration(formatTime(dur));
  };

  const handleLoadedMetadata = () => {
    if (!videoRef.current) return;
    const dur = videoRef.current.duration;
    if (!isNaN(dur) && dur > 0) {
      const mins = Math.floor(dur / 60);
      const s = Math.floor(dur % 60);
      setDuration(`${mins}:${s < 10 ? '0' : ''}${s}`);
    }
  };

  const togglePlayVideo = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      setIsStarted(true);
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch((err) => {
            console.warn('Playback prevented by browser policy, retrying muted:', err);
            if (videoRef.current) {
              videoRef.current.muted = true;
              setIsMuted(true);
              videoRef.current.play()
                .then(() => setIsPlaying(true))
                .catch((e2) => {
                  console.error('Video play error:', e2);
                  setIsPlaying(false);
                });
            }
          });
      }
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    videoRef.current.currentTime = Math.max(0, Math.min(pos * (videoRef.current.duration || 0), videoRef.current.duration || 0));
  };

  const filteredCases = (selectedCategory === 'Todos' || selectedCategory === 'Google Drive') 
    ? CASES 
    : CASES.filter(c => c.category === selectedCategory);

  const handlePrevLightbox = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === 0 ? filteredCases.length - 1 : lightboxIndex - 1);
  };

  const handleNextLightbox = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === filteredCases.length - 1 ? 0 : lightboxIndex + 1);
  };

  return (
    <div className="min-h-screen bg-[#0A0705] text-white selection:bg-[#FECD40] selection:text-[#0A0705]">
      {/* Noise overlay */}
      <div className="noise" />

      {/* Skip to Content */}
      <a href="#servicos" className="skip-link">Pular para os serviços</a>

      {/* SITE HEADER */}
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="wrap">
          <div className="header-in">
            <a href="#" className="header-logo" aria-label="Pena Branca Barbearia">
              <img 
                src={logoImg} 
                alt="Logo Pena Branca Barbearia" 
                width={160} 
                height={48} 
                fetchPriority="high"
                decoding="sync"
              />
              <span className="header-logo-txt">Pena Branca</span>
            </a>

            <nav className="header-nav" aria-label="Navegação principal">
              <ul>
                <li><a href="#servicos">Serviços</a></li>
                <li><a href="#equipe">Equipe</a></li>
                <li><a href="#experiencia">Experiência</a></li>
                <li><a href="#galeria">Galeria</a></li>
                <li><a href="#localizacao">Localização</a></li>
              </ul>
            </nav>

            <div className="header-right">
              <button 
                onClick={() => handleDirectWhatsApp()} 
                className="btn-cta header-cta"
              >
                <Calendar className="w-4 h-4 mr-1" />
                Agendar Horário
              </button>

              <button 
                className={`nav-burger ${mobileMenuOpen ? 'is-open' : ''}`}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
                aria-expanded={mobileMenuOpen}
              >
                <span />
                <span />
                <span />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* MOBILE NAV OVERLAY */}
      <div className={`nav-mobile ${mobileMenuOpen ? 'is-open' : ''}`}>
        <ul>
          <li><a href="#servicos" onClick={() => setMobileMenuOpen(false)}>Serviços</a></li>
          <li><a href="#equipe" onClick={() => setMobileMenuOpen(false)}>Equipe</a></li>
          <li><a href="#experiencia" onClick={() => setMobileMenuOpen(false)}>Experiência</a></li>
          <li><a href="#galeria" onClick={() => setMobileMenuOpen(false)}>Galeria</a></li>
          <li><a href="#localizacao" onClick={() => setMobileMenuOpen(false)}>Localização</a></li>
        </ul>
        <button 
          onClick={() => { setMobileMenuOpen(false); handleDirectWhatsApp(); }}
          className="btn-cta text-center justify-center w-full max-w-[320px]"
        >
          Agendar no WhatsApp
        </button>
      </div>

      {/* HERO SECTION */}
      <section className="hero is-loaded" id="home">
        <div className="hero-media">
          <img 
            src="https://lh3.googleusercontent.com/d/1kmArMjit7taTBu060U26RPeCmGQTFhrr=w1200-rw" 
            srcSet="https://lh3.googleusercontent.com/d/1kmArMjit7taTBu060U26RPeCmGQTFhrr=w400-rw 400w, https://lh3.googleusercontent.com/d/1kmArMjit7taTBu060U26RPeCmGQTFhrr=w800-rw 800w, https://lh3.googleusercontent.com/d/1kmArMjit7taTBu060U26RPeCmGQTFhrr=w1200-rw 1200w"
            sizes="(max-width: 768px) 100vw, 50vw"
            width={1200}
            height={800}
            alt="Barbeiro chefe realizando um corte de cabelo na Pena Branca Barbearia" 
            referrerPolicy="no-referrer"
            fetchPriority="high"
            decoding="sync"
            onError={(e) => {
              e.currentTarget.srcset = "";
              e.currentTarget.src = "/media/hero-bg.jpg";
            }}
          />
        </div>
        <div className="hero-overlay" />

        <div className="wrap hero-in">
          <div className="hero-content">
            <div className="pill hero-pill" data-r style={{ '--i': 1 } as React.CSSProperties}>
              <Scissors className="ic" />
              <span>Vila Nova • Joinville - SC</span>
            </div>

            <h1 className="hero-title" data-r style={{ '--i': 2 } as React.CSSProperties}>
              Pena Branca <span className="accent">Barbearia</span>
            </h1>

            <div className="hero-since" data-r style={{ '--i': 3 } as React.CSSProperties}>
              <span className="line" />
              <span>Desde 2017</span>
              <span className="line" />
            </div>

            <p className="hero-headline" data-r style={{ '--i': 4 } as React.CSSProperties}>
              <span className="text-white">Chegou,</span> cortou.
            </p>

            <p className="hero-text" data-r style={{ '--i': 5 } as React.CSSProperties}>
              Um corte bem feito, uma boa conversa e aquela experiência que você já conhece.
            </p>

            <p className="mt-3 text-[#FECD40] font-semibold text-base sm:text-lg" data-r style={{ '--i': 5.5 } as React.CSSProperties}>
              Faça parte do clube Pena Branca e agende seu horário.
            </p>

            <div className="hero-actions" data-r style={{ '--i': 6 } as React.CSSProperties}>
              <button onClick={() => handleDirectWhatsApp()} className="btn-cta">
                <Calendar className="w-4 h-4 mr-1" />
                Agendar Meu Horário
              </button>
            </div>

            <p className="hero-note" data-r style={{ '--i': 6.5 } as React.CSSProperties}>
              Desde 2017 em Vila Nova, Joinville.
            </p>

            <div className="hero-proof" data-r style={{ '--i': 7 } as React.CSSProperties}>
              <div className="hero-stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#FECD40] text-[#FECD40]" />
                ))}
              </div>
              <div className="hero-proof-txt">
                <strong>4,9 no Google</strong>
                <span>• 394 avaliações</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-scroll">
          <div className="hero-scroll-line" />
          <span className="hero-scroll-txt">Role para descobrir</span>
        </div>
      </section>

      {/* DIFFERENTIALS SECTION */}
      <section className="diffs section">
        <div className="wrap">
          <div className="diffs-grid">
            <div className="diff">
              <div className="diff-ic">
                <Award className="w-6 h-6 text-[#FECD40]" />
              </div>
              <div className="diff-body">
                <h3>Desde 2017</h3>
                <p>Experiência e tradição em Vila Nova.</p>
              </div>
            </div>

            <div className="diff">
              <div className="diff-ic">
                <Scissors className="w-6 h-6 text-[#FECD40]" />
              </div>
              <div className="diff-body">
                <h3>O Básico Bem Feito</h3>
                <p>Cortes, barbas e atenção aos detalhes.</p>
              </div>
            </div>

            <div className="diff">
              <div className="diff-ic">
                <Users className="w-6 h-6 text-[#FECD40]" />
              </div>
              <div className="diff-body">
                <h3>Ambiente Familiar</h3>
                <p>Boa conversa, atendimento profissional e aquele clima de barbearia.</p>
              </div>
            </div>

            <div className="diff">
              <div className="diff-ic">
                <Zap className="w-6 h-6 text-[#FECD40]" />
              </div>
              <div className="diff-body">
                <h3>Agilidade</h3>
                <p>Chegou, cortou.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="section section-dark" id="servicos">
        <div className="wrap">
          <div className="sec-head center">
            <div className="pill">
              <Scissors className="ic" />
              <span>Menu de Serviços</span>
            </div>
            <h2 className="sec-title">
              Nossos <span className="accent">Serviços</span>
            </h2>
            <p className="sec-sub">
              Escolha o tratamento ideal para o seu cabelo e barba. Atendimento com agendamento rápido via WhatsApp.
            </p>
          </div>

          <div className="serv-grid">
            {SERVICES.map((s, idx) => (
              <div key={s.id} className="serv-card">
                <span className="serv-num">0{idx + 1}</span>
                <div className="serv-ic">
                  <Scissors className="w-7 h-7 text-[#FECD40]" />
                </div>
                <h3 className="serv-name">{s.name}</h3>
                <p className="serv-desc">{s.desc}</p>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="text-xs uppercase tracking-widest text-white/50">Tempo estimado</span>
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#FECD40]">{s.duration}</span>
                </div>
                <button 
                  onClick={() => handleDirectWhatsApp(s.name)}
                  className="serv-link w-full mt-4 justify-between"
                >
                  <span>Agendar este serviço</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="sec-cta">
            <button onClick={() => handleDirectWhatsApp()} className="btn-cta">
              <MessageSquare className="w-4 h-4 mr-1" />
              Agendar no WhatsApp
            </button>
          </div>
        </div>
      </section>

      {/* VIDEO / SHOWCASE SECTION */}
      <section className="section section-dark">
        <div className="wrap">
          <div className="sec-head center">
            <div className="pill">
              <Sparkles className="ic" />
              <span>A Experiência Pena Branca</span>
            </div>
            <h2 className="sec-title">
              Atendimento em <span className="accent">Ação</span>
            </h2>
            <p className="sec-sub">
              Confira os detalhes e o cuidado aplicados em cada corte e barba em nossa barbearia no Vila Nova.
            </p>
          </div>

          <div className="video-box">
            <div className={`video-frame ${isPlaying ? 'is-playing' : isStarted ? 'is-paused is-started' : 'is-paused'}`}>
              <video 
                ref={videoRef}
                className="video-el"
                src="/media/video/hero-showcase.mp4"
                poster="/media/opt/barbeiro-chefe-1200.jpg"
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                onPlay={() => { setIsPlaying(true); setIsStarted(true); }}
                onPause={() => setIsPlaying(false)}
                onEnded={() => { setIsPlaying(false); setIsStarted(false); }}
                onClick={togglePlayVideo}
                preload="metadata"
                playsInline
              >
                <source src="/media/video/hero-showcase.mp4" type="video/mp4" />
                Seu navegador não suporta a exibição deste vídeo.
              </video>

              {!isStarted && (
                <div 
                  className="video-poster" 
                  onClick={togglePlayVideo}
                  role="button"
                  tabIndex={0}
                  aria-label="Reproduzir vídeo da Barbearia Pena Branca"
                >
                  <div className="video-play">
                    <Play className="w-8 h-8 fill-current ml-1" />
                  </div>
                </div>
              )}

              <div className="video-controls">
                <button 
                  className="vc-btn" 
                  onClick={togglePlayVideo} 
                  title={isPlaying ? "Pausar" : "Reproduzir"}
                  aria-label={isPlaying ? "Pausar vídeo" : "Reproduzir vídeo"}
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>

                <div className="vc-track" onClick={handleTrackClick}>
                  <div className="vc-progress" style={{ width: `${videoProgress}%` }} />
                </div>

                <span className="vc-time">{currentTime} / {duration}</span>

                <button 
                  className="vc-btn" 
                  onClick={(e) => {
                    e.stopPropagation();
                    if (videoRef.current) {
                      const nextMuted = !videoRef.current.muted;
                      videoRef.current.muted = nextMuted;
                      setIsMuted(nextMuted);
                    }
                  }}
                  title={isMuted ? "Ativar Áudio" : "Desativar Áudio"}
                  aria-label={isMuted ? "Ativar áudio" : "Desativar áudio"}
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE / CLUBS SECTION */}
      <section className="section section-dark section-exp" id="experiencia">
        <div className="wrap">
          <div className="sec-head center">
            <div className="pill">
              <Sparkles className="ic" />
              <span>Clube de Assinatura</span>
            </div>
            <h2 className="sec-title">
              Sempre Na <span className="accent">Régua</span>
            </h2>
            <p className="sec-sub">
              Mantenha seu cabelo e barba impecáveis o mês inteiro com nossos planos de assinatura exclusiva. Sem filas, com prioridade no agendamento e o melhor custo-benefício.
            </p>
          </div>

          {/* 3 PLANS SHOWCASE GRID (PC & MOBILE) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mt-10">
            
            {/* PLANO CLÁSSICO 1 */}
            <div className="group relative bg-[#17120D] border border-white/10 hover:border-[#FECD40]/60 rounded-3xl overflow-hidden shadow-2xl transition-all duration-300 flex flex-direction flex-col justify-between hover:-translate-y-1">
              <div>
                {/* Image Header */}
                <div className="relative w-full h-52 overflow-hidden bg-[#0A0705]">
                  <img 
                    src="https://lh3.googleusercontent.com/d/1eIb2x6eA_OWooLB5BeDAX9dCVrb3YnOO=w800-rw" 
                    alt="Plano Clássico 1 Pena Branca" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    width={400}
                    height={210}
                    onError={(e) => {
                      e.currentTarget.srcset = "";
                      e.currentTarget.src = "/media/plans/plan_classico.jpg";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#17120D] via-[#17120D]/40 to-transparent" />
                  <span className="absolute top-4 left-4 px-3.5 py-1 bg-[#0A0705]/80 backdrop-blur-md border border-white/20 rounded-full text-xs font-bold uppercase tracking-wider text-white">
                    Essencial
                  </span>
                </div>

                {/* Body & Price */}
                <div className="p-6 sm:p-7 pt-2">
                  <h3 className="font-['Anton'] text-2xl sm:text-3xl uppercase tracking-wide text-white group-hover:text-[#FECD40] transition-colors">
                    Plano Clássico 1
                  </h3>
                  
                  <div className="mt-3 flex items-baseline gap-1.5">
                    <span className="text-sm font-semibold text-[#FECD40]">R$</span>
                    <span className="font-['Anton'] text-4xl sm:text-5xl text-white">160</span>
                    <span className="text-xs uppercase tracking-wider text-white/50 font-semibold">/ mês</span>
                  </div>

                  <p className="mt-3 text-sm text-white/70 leading-relaxed border-b border-white/10 pb-4">
                    Com o Plano Clássico 1, você garante 2 cortes + 2 barbas, 2 extras inclusos e ainda aproveita os benefícios do clube, como horário agendado, desconto em produtos e sorteios exclusivos.
                  </p>

                  <ul className="mt-5 space-y-3 text-sm text-white/90">
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-[#FECD40] flex-none" />
                      <span className="font-bold text-white">2 Cortes + 2 Barbas</span> no mês
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-[#FECD40] flex-none" />
                      <span className="font-bold text-white">2 Extras inclusos</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-[#FECD40] flex-none" />
                      <span>Horário agendado, descontos e sorteios exclusivos</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 sm:p-7 pt-0">
                <button 
                  onClick={() => handleDirectWhatsApp('Assinatura - Plano Clássico 1 (R$ 160)')}
                  className="w-full py-3.5 px-4 rounded-xl bg-white/10 hover:bg-[#FECD40] text-white hover:text-[#0A0705] font-extrabold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 border border-white/15 hover:border-[#FECD40]"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Assinar Plano Clássico 1</span>
                </button>
              </div>
            </div>

            {/* PLANO PREMIUM */}
            <div className="group relative bg-[#17120D] border border-white/10 hover:border-[#FECD40]/60 rounded-3xl overflow-hidden shadow-2xl transition-all duration-300 flex flex-direction flex-col justify-between hover:-translate-y-1">
              <div>
                {/* Image Header */}
                <div className="relative w-full h-52 overflow-hidden bg-[#0A0705]">
                  <img 
                    src="https://lh3.googleusercontent.com/d/1FkrQjvwnOYX193Z6WnmsP4r4QHe97fxN=w800-rw" 
                    alt="Plano Premium Pena Branca" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    width={400}
                    height={210}
                    onError={(e) => {
                      e.currentTarget.srcset = "";
                      e.currentTarget.src = "/media/plans/plan_premium.jpg";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#17120D] via-[#17120D]/40 to-transparent" />
                  <span className="absolute top-4 left-4 px-3.5 py-1 bg-[#FECD40]/20 backdrop-blur-md border border-[#FECD40]/40 rounded-full text-xs font-bold uppercase tracking-wider text-[#FECD40]">
                    Recomendado
                  </span>
                </div>

                {/* Body & Price */}
                <div className="p-6 sm:p-7 pt-2">
                  <h3 className="font-['Anton'] text-2xl sm:text-3xl uppercase tracking-wide text-white group-hover:text-[#FECD40] transition-colors">
                    Plano Premium
                  </h3>
                  
                  <div className="mt-3 flex items-baseline gap-1.5">
                    <span className="text-sm font-semibold text-[#FECD40]">R$</span>
                    <span className="font-['Anton'] text-4xl sm:text-5xl text-white">190</span>
                    <span className="text-xs uppercase tracking-wider text-white/50 font-semibold">/ mês</span>
                  </div>

                  <p className="mt-3 text-sm text-white/70 leading-relaxed border-b border-white/10 pb-4">
                    Equilíbrio perfeito para manter a barba impecável toda semana e o cabelo sempre em dia.
                  </p>

                  <ul className="mt-5 space-y-3 text-sm text-white/90">
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-[#FECD40] flex-none" />
                      <span className="font-bold text-white">4 Barbas</span> no mês
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-[#FECD40] flex-none" />
                      <span className="font-bold text-white">2 Cortes de Cabelo</span> no mês
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-[#FECD40] flex-none" />
                      <span>Benefícios e vantagens de membro</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 sm:p-7 pt-0">
                <button 
                  onClick={() => handleDirectWhatsApp('Assinatura - Plano Premium (R$ 190)')}
                  className="w-full py-3.5 px-4 rounded-xl bg-white/10 hover:bg-[#FECD40] text-white hover:text-[#0A0705] font-extrabold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 border border-white/15 hover:border-[#FECD40]"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Assinar Plano Premium</span>
                </button>
              </div>
            </div>

            {/* PLANO VIP */}
            <div className="group relative bg-[#17120D] border-2 border-[#FECD40] rounded-3xl overflow-hidden shadow-2xl transition-all duration-300 flex flex-direction flex-col justify-between hover:-translate-y-1">
              <div>
                {/* Image Header */}
                <div className="relative w-full h-52 overflow-hidden bg-[#0A0705]">
                  <img 
                    src="https://lh3.googleusercontent.com/d/1LyaJ_Hg1eaZxZPfLS7cnq33C1vq-zY1q=w800-rw" 
                    alt="Plano VIP Pena Branca" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    width={400}
                    height={210}
                    onError={(e) => {
                      e.currentTarget.srcset = "";
                      e.currentTarget.src = "/media/plans/plan_vip.jpg";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#17120D] via-[#17120D]/40 to-transparent" />
                  <span className="absolute top-4 left-4 px-3.5 py-1 bg-[#FECD40] text-[#0A0705] rounded-full text-xs font-extrabold uppercase tracking-wider shadow-lg">
                    ★ Mais Completo VIP
                  </span>
                </div>

                {/* Body & Price */}
                <div className="p-6 sm:p-7 pt-2">
                  <h3 className="font-['Anton'] text-2xl sm:text-3xl uppercase tracking-wide text-[#FECD40]">
                    Plano VIP
                  </h3>
                  
                  <div className="mt-3 flex items-baseline gap-1.5">
                    <span className="text-sm font-semibold text-[#FECD40]">R$</span>
                    <span className="font-['Anton'] text-4xl sm:text-5xl text-white">290</span>
                    <span className="text-xs uppercase tracking-wider text-white/50 font-semibold">/ mês</span>
                  </div>

                  <p className="mt-3 text-sm text-white/70 leading-relaxed border-b border-white/10 pb-4">
                    A experiência definitiva. Cabelo e barba impecáveis toda semana com todos os benefícios inclusos.
                  </p>

                  <ul className="mt-5 space-y-3 text-sm text-white/90">
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-[#FECD40] flex-none" />
                      <span className="font-bold text-white">4 Barbas</span> no mês
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-[#FECD40] flex-none" />
                      <span className="font-bold text-white">4 Cortes de Cabelo</span> no mês
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-[#FECD40] flex-none" />
                      <span>Benefícios exclusivos VIP</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 sm:p-7 pt-0">
                <button 
                  onClick={() => handleDirectWhatsApp('Assinatura - Plano VIP (R$ 290)')}
                  className="w-full py-4 px-4 rounded-xl bg-[#FECD40] hover:bg-white text-[#0A0705] font-extrabold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shadow-xl active:scale-95"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Quero Ser Assinante VIP</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* TEAM SECTION */}
      <section className="section section-dark" id="equipe">
        <div className="wrap">
          <div className="sec-head center">
            <div className="pill">
              <Users className="ic" />
              <span>Nossa Equipe</span>
            </div>
            <h2 className="sec-title">
              Nossos <span className="accent">Barbeiros</span>
            </h2>
            <p className="sec-sub">
              Conheça os barbeiros da Pena Branca Barbearia. Clique ou passe o carrossel para agendar diretamente seu horário.
            </p>
          </div>

          <BarbersCarousel 
            onSelectBarber={(barberName) => handleDirectWhatsApp(`Agendamento com o barbeiro ${barberName}`)} 
          />
        </div>
      </section>

      {/* GOOGLE REVIEWS SECTION */}
      <section className="section section-light" id="avaliacoes">
        <div className="wrap">
          <div className="sec-head center">
            <div className="pill pill-solid">
              <Star className="ic fill-[#0C0C0C]" />
              <span>Satisfação Garantida</span>
            </div>
            <h2 className="sec-title title-dark">
              Quem Vem, <span className="accent text-[#E5801B]">Recomenda</span>
            </h2>
            <p className="sec-sub sub-dark">
              Veja o que nossos clientes dizem sobre o nosso trabalho e atendimento na Pena Branca Barbearia.
            </p>
          </div>

          <div className="reviews-aggregate">
            <div className="rev-score">
              4.9
              <span className="rev-star">★</span>
            </div>
            <div className="rev-meta">
              <div className="rev-stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#FECD40] text-[#FECD40]" />
                ))}
              </div>
              <div className="rev-count">
                Com base em <strong>394 avaliações no Google</strong>
              </div>
            </div>
          </div>

          <div className="reviews-grid">
            {REVIEWS.map(r => (
              <div key={r.id} className="review-card">
                <div className="review-stars">
                  {[...Array(r.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#FECD40] text-[#FECD40]" />
                  ))}
                </div>
                <blockquote>{r.text}</blockquote>
                <div className="review-author">
                  <div className="ra-ic">{r.initials}</div>
                  <div>
                    <div>{r.author}</div>
                    <div className="text-xs text-black/40 font-normal">{r.date}</div>
                  </div>
                </div>
              </div>
            ))}

            <div className="review-ghost">
              <span className="rg-label">Sua opinião é importante</span>
              <p className="rg-note">
                Já visitou a Pena Branca? Deixe também sua avaliação no Google e nos ajude a evoluir sempre.
              </p>
              <a 
                href="https://www.google.com/maps/place/Pena+Branca+Barbearia/@-26.2887965,-48.9161143,1315m/data=!3m1!1e3!4m8!3m7!1s0x94dea523914ecfb9:0x1e27f7e07a63aa7a!8m2!3d-26.2888013!4d-48.913534!9m1!1b1!16s%2Fg%2F11fz3ddpl8?entry=ttu&g_ep=EgoyMDI2MDgxMC4wIKXMDSoASAFQAw%3D%3D" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-cta text-xs px-6 py-3"
              >
                Avaliar no Google
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY / CASES SECTION */}
      <section className="section section-dark" id="galeria">
        <div className="wrap">
          <div className="sec-head center">
            <div className="pill">
              <Filter className="ic" />
              <span>Nosso Portfólio</span>
            </div>
            <h2 className="sec-title">
              Trabalhos <span className="accent">Realizados</span>
            </h2>
            <p className="sec-sub">
              Confira os cortes, barbas e transformações feitas pela equipe da Pena Branca Barbearia.
            </p>
          </div>

          <div className="gallery-grid">
            {CASES.map((c, index) => (
              <button
                key={c.id}
                onClick={() => setLightboxIndex(index)}
                className="gal-item group text-left"
                aria-label={`Ver imagem ${c.id}`}
              >
                <img 
                  src={`https://lh3.googleusercontent.com/d/${c.driveId}=w400-rw`}
                  srcSet={`https://lh3.googleusercontent.com/d/${c.driveId}=w400-rw 400w, https://lh3.googleusercontent.com/d/${c.driveId}=w800-rw 800w`}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  width={350}
                  height={450}
                  alt={`Trabalho ${c.id} - ${c.title}`} 
                  loading="lazy" 
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.srcset = "";
                    e.currentTarget.src = c.optImg;
                  }}
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* LIGHTBOX MODAL */}
      {lightboxIndex !== null && filteredCases[lightboxIndex] && (
        <div 
          className="lightbox" 
          role="dialog" 
          aria-modal="true"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button 
            className="lb-close" 
            onClick={() => setLightboxIndex(null)}
            aria-label="Fechar galeria"
          >
            <X className="w-5 h-5" />
          </button>

          <button 
            className="lb-prev" 
            onClick={handlePrevLightbox}
            aria-label="Foto anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <figure className="lb-figure">
            <img 
              src={`https://lh3.googleusercontent.com/d/${filteredCases[lightboxIndex].driveId}=w1200-rw`}
              srcSet={`https://lh3.googleusercontent.com/d/${filteredCases[lightboxIndex].driveId}=w800-rw 800w, https://lh3.googleusercontent.com/d/${filteredCases[lightboxIndex].driveId}=w1200-rw 1200w`}
              sizes="(max-width: 768px) 100vw, 90vw"
              alt={`Trabalho ${filteredCases[lightboxIndex].id} - ${filteredCases[lightboxIndex].title}`} 
              decoding="async"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.srcset = "";
                e.currentTarget.src = filteredCases[lightboxIndex].optImg;
              }}
            />
          </figure>

          <button 
            className="lb-next" 
            onClick={handleNextLightbox}
            aria-label="Próxima foto"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}

      {/* LOCATION & CONTACT SECTION */}
      <section className="location" id="localizacao">
        <div className="wrap location-in">
          <div className="location-grid">
            <div className="location-card">
              <div className="pill">
                <MapPin className="ic" />
                <span>Onde Estamos</span>
              </div>
              <h2 className="sec-title">
                Vem Pra <span className="accent">Pena Branca</span>
              </h2>
              <p className="location-city font-bold text-[#FECD40]">Vila Nova • Joinville - SC</p>
              <address className="location-address not-italic space-y-1">
                <strong className="text-white block text-base">Pena Branca Barbearia</strong>
                <span className="block">R. Maria Santa Corrêa, 176 - Vila Nova</span>
                <span className="block">Joinville - SC • CEP 89237-390</span>
                <span className="block text-white/50 text-xs">Brasil</span>
              </address>
              <div className="location-phone my-4">
                <a href={`tel:+${WHATSAPP_CONFIG.phone}`} className="text-xl font-extrabold text-white hover:text-[#FECD40] transition-colors">(47) 9659-7455</a>
              </div>
              
              <div className="text-sm text-white/70 space-y-1">
                <p><strong>Terça a Sexta:</strong> 09h00 às 20h00</p>
                <p><strong>Sábado:</strong> 08h00 às 18h00</p>
                <p><strong>Dom e Seg:</strong> Fechado</p>
              </div>

              <div className="location-actions mt-6">
                <button onClick={() => handleDirectWhatsApp()} className="btn-cta w-full">
                  <MessageSquare className="w-4 h-4 mr-1" />
                  Chamar no WhatsApp
                </button>
              </div>

              <div className="location-socials mt-6 flex items-center gap-3">
                <a 
                  href="https://www.instagram.com/penabrancabarbearia/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-btn" 
                  title="Instagram @penabrancabarbearia"
                >
                  <Instagram className="w-5 h-5 text-[#FECD40]" />
                </a>
                <a 
                  href="https://www.facebook.com/penabranca17/?ref=PROFILE_EDIT_xav_ig_profile_page_web#" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-btn" 
                  title="Facebook Pena Branca Barbearia"
                >
                  <Facebook className="w-5 h-5 text-[#FECD40]" />
                </a>
                <a 
                  href={`https://wa.me/${WHATSAPP_CONFIG.phone}?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio%20na%20Pena%20Branca%20Barbearia.`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-btn" 
                  title="WhatsApp Pena Branca"
                >
                  <Phone className="w-5 h-5 text-[#FECD40]" />
                </a>
              </div>
            </div>

            {/* Embedded Interactive Google Map */}
            <div className="location-map relative group">
              <iframe 
                title="Mapa de Localização da Pena Branca Barbearia em Joinville Vila Nova"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3576.883907727402!2d-48.9161143!3d-26.2887965!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94dea523914ecfb9%3A0x1e27f7e07a63aa7a!2sPena%20Branca%20Barbearia!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[360px] border-0 rounded-2xl"
              />
              <a 
                href="https://www.google.com/maps/place/Pena+Branca+Barbearia/@-26.2888013,-48.913534,1315m/data=!3m2!1e3!4b1!4m6!3m5!1s0x94dea523914ecfb9:0x1e27f7e07a63aa7a!8m2!3d-26.2888013!4d-48.913534!16s%2Fg%2F11fz3ddpl8?entry=ttu&g_ep=EgoyMDI2MDgxMC4wIKXMDSoASAFQAw%3D%3D" 
                target="_blank" 
                rel="noopener noreferrer"
                className="absolute bottom-4 right-4 bg-[#17120D]/90 hover:bg-[#FECD40] hover:text-[#0A0705] text-white border border-[#FECD40]/40 font-bold text-xs uppercase px-4 py-2.5 rounded-xl backdrop-blur-md shadow-xl transition-all duration-300 flex items-center gap-2"
              >
                <MapPin className="w-4 h-4 text-[#FECD40] group-hover:text-[#0A0705]" />
                <span>Abrir Rotas no Google Maps ↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="cta-final">
        <div className="cta-glow" />
        <div className="wrap cta-in">
          <h2 className="cta-title">
            Pronto Para o <span className="accent">Novo Visual?</span>
          </h2>
          <p className="cta-sub">Agende direto pelo WhatsApp sem complicação</p>
          <p className="cta-text">Atendimento rápido e profissional no bairro Vila Nova em Joinville.</p>
          <button onClick={() => handleDirectWhatsApp()} className="btn-cta">
            <Calendar className="w-5 h-5 mr-2" />
            Garantir Meu Horário
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#" className="footer-logo">
                <img 
                  src={logoImg} 
                  alt="Logo Pena Branca" 
                  loading="lazy"
                  decoding="async"
                  width={160}
                  height={48}
                />
              </a>
              <p>
                Tradição, estilo e o melhor atendimento da zona oeste de Joinville desde 2017.
              </p>
              <div className="footer-socials">
                <a 
                  href="https://www.instagram.com/penabrancabarbearia/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-btn"
                  title="Instagram @penabrancabarbearia"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a 
                  href="https://www.facebook.com/penabranca17/?ref=PROFILE_EDIT_xav_ig_profile_page_web#" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-btn"
                  title="Facebook Pena Branca"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="footer-col">
              <h3>Navegação</h3>
              <ul>
                <li><a href="#servicos">Serviços</a></li>
                <li><a href="#equipe">Equipe</a></li>
                <li><a href="#experiencia">Experiência</a></li>
                <li><a href="#galeria">Galeria</a></li>
                <li><a href="#localizacao">Localização</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h3>Serviços</h3>
              <ul>
                <li><a href="#servicos">Corte Masculino</a></li>
                <li><a href="#servicos">Barba Tradicional</a></li>
                <li><a href="#servicos">Barboterapia</a></li>
                <li><a href="#servicos">Combo Pena Branca</a></li>
                <li><a href="#servicos">Limpeza de Pele</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h3>Contato & Endereço</h3>
              <ul>
                <li className="font-bold text-white">Pena Branca Barbearia</li>
                <li>R. Maria Santa Corrêa, 176 - Vila Nova</li>
                <li>Joinville - SC, CEP 89237-390</li>
                <li>(47) 9659-7455</li>
                <li className="mt-2 text-[#FECD40] font-semibold">
                  <a 
                    href="https://www.google.com/maps/place/Pena+Branca+Barbearia/@-26.2888013,-48.913534,1315m/data=!3m2!1e3!4b1!4m6!3m5!1s0x94dea523914ecfb9:0x1e27f7e07a63aa7a!8m2!3d-26.2888013!4d-48.913534!16s%2Fg%2F11fz3ddpl8?entry=ttu&g_ep=EgoyMDI2MDgxMC4wIKXMDSoASAFQAw%3D%3D"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline flex items-center gap-1"
                  >
                    <span>Abrir no Google Maps ↗</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bar">
          <div className="wrap">
            <p>© {new Date().getFullYear()} Pena Branca Barbearia. Todos os direitos reservados.</p>
            <p className="footer-since">Desde 2017 em Joinville - SC</p>
          </div>
        </div>
      </footer>

      {/* BOTÃO FLUTUANTE DE WHATSAPP PERSONALIZADO DA BARBEARIA */}
      <FloatingWhatsApp />
    </div>
  );
}
