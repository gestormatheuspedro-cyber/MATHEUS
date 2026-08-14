import React, { useState, useEffect } from 'react';
import { Scissors } from 'lucide-react';

/**
 * ============================================================================
 * CONFIGURAÇÃO DO WHATSAPP & HORÁRIOS DA BARBEARIA
 * ============================================================================
 * Horário de Funcionamento (Fuso de Brasília / Joinville - SC):
 * - Terça a Sexta: 09h00 às 20h00
 * - Sábado: 08h00 às 18h00
 * - Domingo e Segunda: Fechado
 */
export const WHATSAPP_CONFIG = {
  phone: '554796597455', // +55 47 9659-7455 - Pena Branca Barbearia
  defaultMessage: 'Olá! Gostaria de agendar um horário na barbearia. 💈',
  customMessageTemplate: (service?: string) => 
    service 
      ? `Olá! Gostaria de agendar o serviço de *${service}* na barbearia. 💈`
      : 'Olá! Gostaria de agendar um horário na barbearia. 💈',
};

/**
 * Verifica se a barbearia está aberta no momento presente (Horário de Brasília)
 */
function checkIsBusinessOpen(): boolean {
  try {
    const now = new Date();
    // Conversão segura para o fuso horário de Brasília (Joinville - SC)
    const brDateString = now.toLocaleString('en-US', { timeZone: 'America/Sao_Paulo' });
    const brDate = new Date(brDateString);

    const day = brDate.getDay(); // 0 = Domingo, 1 = Segunda, 2 = Terça, ..., 6 = Sábado
    const hour = brDate.getHours();
    const minute = brDate.getMinutes();
    const timeInMinutes = hour * 60 + minute;

    // Terça a Sexta: 09:00 (540 min) às 20:00 (1200 min)
    if (day >= 2 && day <= 5) {
      return timeInMinutes >= 9 * 60 && timeInMinutes < 20 * 60;
    }

    // Sábado: 08:00 (480 min) às 18:00 (1080 min)
    if (day === 6) {
      return timeInMinutes >= 8 * 60 && timeInMinutes < 18 * 60;
    }

    // Domingo (0) e Segunda (1): Fechado
    return false;
  } catch (err) {
    const now = new Date();
    const day = now.getDay();
    const hour = now.getHours();
    if (day >= 2 && day <= 5) return hour >= 9 && hour < 20;
    if (day === 6) return hour >= 8 && hour < 18;
    return false;
  }
}

interface FloatingWhatsAppProps {
  phoneNumber?: string;
  customMessage?: string;
  className?: string;
}

export function FloatingWhatsApp({
  phoneNumber = WHATSAPP_CONFIG.phone,
  customMessage = WHATSAPP_CONFIG.defaultMessage,
  className = ''
}: FloatingWhatsAppProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isOpen, setIsOpen] = useState<boolean>(checkIsBusinessOpen());

  // Atualiza o status automaticamente a cada 60 segundos
  useEffect(() => {
    setIsOpen(checkIsBusinessOpen());
    const interval = setInterval(() => {
      setIsOpen(checkIsBusinessOpen());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleOpenWhatsApp = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const encodedMessage = encodeURIComponent(customMessage);
    const url = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div 
      className={`wa-float-container ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Tooltip / Pílula informativa temática com identidade da barbearia */}
      <a
        href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(customMessage)}`}
        onClick={handleOpenWhatsApp}
        className="wa-float-label"
        aria-hidden="true"
        tabIndex={-1}
      >
        <div className="wa-label-header">
          <span className={`wa-status-dot ${isOpen ? '' : 'is-offline'}`} />
          <span className={`wa-status-text ${isOpen ? '' : 'is-offline'}`}>
            {isOpen ? 'Atendimento Online' : 'Deixe sua Mensagem'}
          </span>
        </div>
        <div className="wa-label-title">
          {isHovered ? (
            <span className="wa-text-glow">Agende seu horário 💈</span>
          ) : (
            <span>Agende seu corte</span>
          )}
        </div>
        <div className="wa-label-sub">
          {isOpen ? (
            <span>Barba • Navalha • Cabelo</span>
          ) : (
            <span>Ter-Sex 09h-20h • Sáb 08h-18h</span>
          )}
        </div>
      </a>

      {/* Botão Flutuante Principal */}
      <a
        href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(customMessage)}`}
        onClick={handleOpenWhatsApp}
        className="wa-float-btn"
        aria-label="Agendar horário pelo WhatsApp"
        title="Agende seu corte na Pena Branca Barbearia"
        role="button"
      >
        {/* Anéis de pulso sutil (Dourado / Esmeralda) */}
        <span className="wa-pulse-aura" />
        <span className="wa-pulse-wave" />

        {/* Efeito reflexo de corte / lâmina de navalha */}
        <span className="wa-blade-sheen" />

        {/* Badge superior temático: Selo WhatsApp oficial discreto */}
        <div className="wa-barber-badge" aria-hidden="true" title="WhatsApp">
          <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
          </svg>
        </div>

        {/* Ícone de Tesoura Principal de Barbearia */}
        <div className="wa-icon-box">
          <Scissors className="wa-scissor-icon" />
        </div>

        {/* Mini tag inferior no mobile "Agendar" */}
        <span className="wa-mobile-tag">
          Agendar
        </span>
      </a>
    </div>
  );
}
