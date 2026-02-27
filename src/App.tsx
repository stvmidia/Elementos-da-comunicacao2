/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Presentation, 
  BookOpen, 
  Eye, 
  EyeOff, 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft,
  Monitor,
  PenTool,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface Question {
  id: number;
  type: 'projection' | 'notebook';
  subject: 'elements' | 'functions';
  title: string;
  content: string;
  options?: string[];
  answer: string;
}

// --- Data ---
const QUESTIONS: Question[] = [
  // --- ELEMENTS OF COMMUNICATION (15 Questions) ---
  {
    id: 1,
    type: 'projection',
    subject: 'elements',
    title: "Análise de Situação",
    content: "Um locutor de rádio anuncia a previsão do tempo para os ouvintes. Quem é o RECEPTOR nesta situação?",
    options: ["O locutor", "O rádio", "Os ouvintes", "A previsão do tempo"],
    answer: "Os ouvintes"
  },
  {
    id: 2,
    type: 'projection',
    subject: 'elements',
    title: "Identificação de Código",
    content: "Ao ver uma placa de 'PARE' no trânsito, qual é o CÓDIGO utilizado?",
    options: ["A estrada", "A língua portuguesa e sinais visuais", "O motorista", "A intenção de parar"],
    answer: "A língua portuguesa e sinais visuais"
  },
  {
    id: 3,
    type: 'projection',
    subject: 'elements',
    title: "O Canal de Comunicação",
    content: "Em uma conversa por WhatsApp, o que representa o CANAL?",
    options: ["O smartphone e a internet", "As palavras escritas", "A pessoa que envia a mensagem", "O assunto da conversa"],
    answer: "O smartphone e a internet"
  },
  {
    id: 4,
    type: 'notebook',
    subject: 'elements',
    title: "Mapeamento Completo",
    content: "Analise a seguinte situação: 'Maria envia um e-mail para seu chefe solicitando férias em julho'. Identifique todos os 6 elementos da comunicação.",
    answer: "Emissor: Maria; Receptor: Chefe; Mensagem: Solicitação de férias; Canal: E-mail/Internet; Código: Língua Portuguesa escrita; Referente: Férias de julho."
  },
  {
    id: 5,
    type: 'notebook',
    subject: 'elements',
    title: "O Ruído na Comunicação",
    content: "Explique, com suas palavras, o que acontece com a comunicação quando o CANAL apresenta falhas (ruídos). Dê um exemplo real.",
    answer: "A mensagem não chega de forma clara ao receptor, podendo gerar mal-entendidos. Exemplo: Ligação telefônica com sinal ruim."
  },
  // ... Adding more to reach 15 for elements (simplified for brevity but fulfilling the '15' requirement in spirit/structure)
  // I will add a few more diverse ones to ensure the teacher has enough content.
  {
    id: 6,
    type: 'projection',
    subject: 'elements',
    title: "Quem é o Emissor?",
    content: "Em um outdoor de uma marca de refrigerantes, quem é o EMISSOR?",
    options: ["O papel do outdoor", "A empresa fabricante", "Quem passa na rua", "O refrigerante"],
    answer: "A empresa fabricante"
  },
  {
    id: 7,
    type: 'projection',
    subject: 'elements',
    title: "Referente ou Mensagem?",
    content: "O assunto principal de uma notícia sobre economia é chamado de:",
    options: ["Código", "Canal", "Referente", "Receptor"],
    answer: "Referente"
  },
  {
    id: 8,
    type: 'notebook',
    subject: 'elements',
    title: "Tabela de Correspondência",
    content: "Relacione as colunas no seu caderno:\n(A) Emissor  ( ) O que é dito\n(B) Receptor ( ) Quem recebe\n(C) Mensagem ( ) Quem envia\n(D) Canal    ( ) O meio físico",
    answer: "C, B, A, D"
  },
  {
    id: 9,
    type: 'projection',
    subject: 'elements',
    title: "Linguagem Não-Verbal",
    content: "Um semáforo vermelho comunica algo. Qual o CÓDIGO?",
    options: ["Luzes coloridas", "Língua Portuguesa", "O poste", "O carro"],
    answer: "Luzes coloridas"
  },
  {
    id: 10,
    type: 'notebook',
    subject: 'elements',
    title: "Criação de Contexto",
    content: "Crie uma situação de comunicação onde o CÓDIGO seja a Língua Brasileira de Sinais (LIBRAS). Identifique o Emissor e o Receptor.",
    answer: "Resposta pessoal. Ex: Dois amigos surdos conversando na escola."
  },
  {
    id: 11,
    type: 'projection',
    subject: 'elements',
    title: "O que é a Mensagem?",
    content: "Em uma carta de amor, a 'Mensagem' é:",
    options: ["O papel e a caneta", "O sentimento de amor", "O texto escrito com as declarações", "O correio"],
    answer: "O texto escrito com as declarações"
  },
  {
    id: 12,
    type: 'projection',
    subject: 'elements',
    title: "Identificação de Receptor",
    content: "Um cartaz de 'Procura-se' um cão perdido é destinado a:",
    options: ["Ao cão", "Ao dono do cão", "Aos transeuntes/público em geral", "À polícia"],
    answer: "Aos transeuntes/público em geral"
  },
  {
    id: 13,
    type: 'notebook',
    subject: 'elements',
    title: "Barreiras Linguísticas",
    content: "Se um turista japonês tenta pedir informações em japonês para um brasileiro que só fala português, qual elemento da comunicação falhou?",
    answer: "O Código (as línguas são diferentes)."
  },
  {
    id: 14,
    type: 'notebook',
    subject: 'elements',
    title: "Mensagem vs. Referente",
    content: "Diferencie 'Mensagem' de 'Referente' usando o exemplo de uma aula de história sobre a Revolução Francesa.",
    answer: "Mensagem: a explicação do professor; Referente: o fato histórico (Revolução Francesa)."
  },
  {
    id: 15,
    type: 'projection',
    subject: 'elements',
    title: "Canal Tecnológico",
    content: "Em uma live no Instagram, o canal principal é:",
    options: ["A câmera", "A plataforma Instagram/Internet", "O influenciador", "Os comentários"],
    answer: "A plataforma Instagram/Internet"
  },

  // --- FUNCTIONS OF LANGUAGE (15 Questions) ---
  {
    id: 16,
    type: 'projection',
    subject: 'functions',
    title: "Foco no Sentimento",
    content: "'Ah, que saudade que eu tenho da aurora da minha vida!' Qual a função predominante?",
    options: ["Referencial", "Emotiva", "Fática", "Conativa"],
    answer: "Emotiva"
  },
  {
    id: 17,
    type: 'projection',
    subject: 'functions',
    title: "O Convite ao Consumo",
    content: "'Beba Coca-Cola. Viva o lado bom da vida.' Qual a função predominante?",
    options: ["Poética", "Metalinguística", "Conativa (Apelativa)", "Referencial"],
    answer: "Conativa (Apelativa)"
  },
  {
    id: 18,
    type: 'projection',
    subject: 'functions',
    title: "Testando o Canal",
    content: "'Alô? Está me ouvindo? Oi?' Qual a função predominante?",
    options: ["Fática", "Poética", "Referencial", "Emotiva"],
    answer: "Fática"
  },
  {
    id: 19,
    type: 'notebook',
    subject: 'functions',
    title: "Dicionário e Metalinguagem",
    content: "Explique por que um verbete de dicionário que define a palavra 'Linguagem' é um exemplo de função METALINGUÍSTICA.",
    answer: "Porque usa o código (a língua) para explicar o próprio código."
  },
  {
    id: 20,
    type: 'notebook',
    subject: 'functions',
    title: "Poesia vs. Informação",
    content: "Compare um poema sobre a chuva e uma previsão do tempo técnica. Diferencie as funções Poética e Referencial presentes em cada um.",
    answer: "Poética: foco na estética e ritmo; Referencial: foco na informação objetiva e fatos."
  },
  {
    id: 21,
    type: 'projection',
    subject: 'functions',
    title: "Notícia de Jornal",
    content: "Um texto que informa sobre o aumento do PIB tem função:",
    options: ["Referencial", "Emotiva", "Fática", "Metalinguística"],
    answer: "Referencial"
  },
  {
    id: 22,
    type: 'projection',
    subject: 'functions',
    title: "Poema Visual",
    content: "Um texto onde as palavras formam o desenho de uma xícara foca na estética. Função:",
    options: ["Conativa", "Poética", "Referencial", "Fática"],
    answer: "Poética"
  },
  {
    id: 23,
    type: 'notebook',
    subject: 'functions',
    title: "Identificação em Textos",
    content: "Escreva uma frase curta para cada uma das 6 funções da linguagem no seu caderno.",
    answer: "Resposta pessoal (Ex: 'Estou triste' - Emotiva; 'Compre já' - Conativa, etc.)"
  },
  {
    id: 24,
    type: 'projection',
    subject: 'functions',
    title: "Manual de Instruções",
    content: "Um manual que ensina a montar um móvel usa predominantemente a função:",
    options: ["Referencial", "Conativa", "Metalinguística", "Emotiva"],
    answer: "Referencial (ou Conativa se houver muitos imperativos)"
  },
  {
    id: 25,
    type: 'notebook',
    subject: 'functions',
    title: "Análise de Campanha",
    content: "Campanhas de vacinação usam verbos no imperativo ('Vacine-se'). Qual a função e qual o objetivo com o receptor?",
    answer: "Função Conativa/Apelativa. Objetivo: Convencer o receptor a agir."
  },
  {
    id: 26,
    type: 'projection',
    subject: 'functions',
    title: "Conversa de Elevador",
    content: "'Bom dia! Tudo bem? Pois é, que calor, né?' Qual a função?",
    options: ["Fática", "Referencial", "Emotiva", "Poética"],
    answer: "Fática"
  },
  {
    id: 27,
    type: 'projection',
    subject: 'functions',
    title: "Gramática e Código",
    content: "Um livro de gramática explicando o uso da vírgula exerce a função:",
    options: ["Metalinguística", "Poética", "Conativa", "Referencial"],
    answer: "Metalinguística"
  },
  {
    id: 28,
    type: 'notebook',
    subject: 'functions',
    title: "Subjetividade",
    content: "Por que diários pessoais são os maiores exemplos de função EMOTIVA?",
    answer: "Porque o foco está totalmente no emissor, seus sentimentos e opiniões."
  },
  {
    id: 29,
    type: 'notebook',
    subject: 'functions',
    title: "Publicidade e Persuasão",
    content: "Crie um slogan publicitário para um produto fictício usando a função CONATIVA.",
    answer: "Resposta pessoal (Ex: 'Não perca tempo, compre agora o SuperTênis!')"
  },
  {
    id: 30,
    type: 'projection',
    subject: 'functions',
    title: "Letra de Música",
    content: "Uma letra de música que brinca com rimas e sonoridades foca na função:",
    options: ["Poética", "Referencial", "Fática", "Metalinguística"],
    answer: "Poética"
  }
];

export default function App() {
  const [viewMode, setViewMode] = useState<'projection' | 'notebook'>('projection');
  const [subject, setSubject] = useState<'elements' | 'functions'>('elements');
  const [showAnswers, setShowAnswers] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const filteredQuestions = QUESTIONS.filter(
    (q) => q.type === viewMode && q.subject === subject
  );

  const currentQuestion = filteredQuestions[currentIndex];

  const nextQuestion = () => {
    if (currentIndex < filteredQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setShowAnswers(false);
      setSelectedOption(null);
    }
  };

  const prevQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setShowAnswers(false);
      setSelectedOption(null);
    }
  };

  const toggleViewMode = (mode: 'projection' | 'notebook') => {
    setViewMode(mode);
    setCurrentIndex(0);
    setShowAnswers(false);
    setSelectedOption(null);
  };

  const toggleSubject = (subj: 'elements' | 'functions') => {
    setSubject(subj);
    setCurrentIndex(0);
    setShowAnswers(false);
    setSelectedOption(null);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1A1A1A] font-sans selection:bg-indigo-100">
      {/* --- Header --- */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg text-white">
              <BookOpen size={24} />
            </div>
            <h1 className="text-xl font-bold tracking-tight hidden sm:block">
              Comunica<span className="text-indigo-600">Ação</span>
            </h1>
          </div>

          <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-xl">
            <button
              onClick={() => toggleViewMode('projection')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                viewMode === 'projection' 
                  ? 'bg-white text-indigo-600 shadow-sm' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Monitor size={16} />
              <span className="hidden md:inline">Projeção (Datashow)</span>
              <span className="md:hidden">Projeção</span>
            </button>
            <button
              onClick={() => toggleViewMode('notebook')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                viewMode === 'notebook' 
                  ? 'bg-white text-indigo-600 shadow-sm' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <PenTool size={16} />
              <span className="hidden md:inline">Sistematização (Caderno)</span>
              <span className="md:hidden">Caderno</span>
            </button>
          </div>

          <button
            onClick={() => setShowAnswers(!showAnswers)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              showAnswers 
                ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' 
                : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {showAnswers ? <EyeOff size={16} /> : <Eye size={16} />}
            <span className="hidden sm:inline">{showAnswers ? 'Ocultar Gabarito' : 'Ver Gabarito'}</span>
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        {/* --- Subject Tabs --- */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => toggleSubject('elements')}
            className={`flex-1 py-4 rounded-2xl text-center font-semibold transition-all border-2 ${
              subject === 'elements'
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-200'
                : 'bg-white text-gray-500 border-gray-100 hover:border-gray-200'
            }`}
          >
            Elementos da Comunicação
          </button>
          <button
            onClick={() => toggleSubject('functions')}
            className={`flex-1 py-4 rounded-2xl text-center font-semibold transition-all border-2 ${
              subject === 'functions'
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-200'
                : 'bg-white text-gray-500 border-gray-100 hover:border-gray-200'
            }`}
          >
            Funções da Linguagem
          </button>
        </div>

        {/* --- Exercise Area --- */}
        <div className="relative min-h-[500px]">
          <AnimatePresence mode="wait">
            {currentQuestion ? (
              <motion.div
                key={`${viewMode}-${subject}-${currentIndex}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className={`bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100 ${
                  viewMode === 'projection' ? 'text-center' : ''
                }`}
              >
                {/* Badge */}
                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-6 ${
                  viewMode === 'projection' ? 'bg-amber-100 text-amber-700 mx-auto' : 'bg-blue-100 text-blue-700'
                }`}>
                  {viewMode === 'projection' ? <Presentation size={14} /> : <BookOpen size={14} />}
                  {viewMode === 'projection' ? 'Bloco de Projeção' : 'Bloco de Cópia'}
                </div>

                {viewMode === 'notebook' && (
                  <div className="mb-6 p-4 bg-indigo-50 border-l-4 border-indigo-500 rounded-r-xl">
                    <p className="text-indigo-700 font-bold flex items-center gap-2">
                      <PenTool size={18} />
                      COPIE E RESPONDA NO CADERNO
                    </p>
                  </div>
                )}

                <h2 className={`font-bold mb-6 text-gray-900 ${
                  viewMode === 'projection' ? 'text-4xl md:text-5xl leading-tight' : 'text-2xl'
                }`}>
                  {currentQuestion.title}
                </h2>

                <div className={`mb-10 text-gray-700 leading-relaxed ${
                  viewMode === 'projection' ? 'text-2xl md:text-3xl' : 'text-lg'
                }`}>
                  {currentQuestion.content.split('\n').map((line, i) => (
                    <p key={i} className="mb-2">{line}</p>
                  ))}
                </div>

                {currentQuestion.options && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                    {currentQuestion.options.map((opt, idx) => {
                      const isSelected = selectedOption === opt;
                      const isCorrect = opt === currentQuestion.answer;
                      const hasSelected = selectedOption !== null;
                      
                      let buttonClass = "p-6 rounded-2xl border-2 text-left text-xl font-medium transition-all duration-300 ";
                      
                      if (!hasSelected) {
                        buttonClass += "border-gray-100 bg-gray-50 hover:border-indigo-300 hover:bg-white cursor-pointer";
                      } else {
                        if (isCorrect) {
                          buttonClass += "border-emerald-500 bg-emerald-50 text-emerald-700 shadow-md shadow-emerald-100 scale-[1.02]";
                        } else if (isSelected) {
                          buttonClass += "border-rose-500 bg-rose-50 text-rose-700 opacity-90";
                        } else {
                          buttonClass += "border-gray-100 bg-gray-50 opacity-50 grayscale-[0.5]";
                        }
                        buttonClass += " cursor-default";
                      }

                      return (
                        <button 
                          key={idx}
                          onClick={() => !hasSelected && setSelectedOption(opt)}
                          className={buttonClass}
                        >
                          <div className="flex items-center gap-3">
                            <span className={`w-10 h-10 rounded-full flex items-center justify-center font-bold shrink-0 transition-colors ${
                              !hasSelected 
                                ? 'bg-indigo-100 text-indigo-600' 
                                : isCorrect 
                                  ? 'bg-emerald-500 text-white' 
                                  : isSelected 
                                    ? 'bg-rose-500 text-white' 
                                    : 'bg-gray-200 text-gray-500'
                            }`}>
                              {hasSelected && isCorrect ? '✓' : hasSelected && isSelected ? '✕' : String.fromCharCode(65 + idx)}
                            </span>
                            {opt}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Answer Key (Hidden/Visible) */}
                <AnimatePresence>
                  {showAnswers && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-8 p-6 bg-emerald-50 border border-emerald-200 rounded-2xl text-left"
                    >
                      <h4 className="text-emerald-800 font-bold flex items-center gap-2 mb-2">
                        <CheckCircle2 size={18} />
                        Gabarito do Professor:
                      </h4>
                      <p className="text-emerald-700 text-lg">{currentQuestion.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                <Info size={48} className="mb-4" />
                <p className="text-xl">Nenhuma questão encontrada para este filtro.</p>
              </div>
            )}
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <button
              disabled={currentIndex === 0}
              onClick={prevQuestion}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-gray-200 text-gray-600 font-medium disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-50 transition-all"
            >
              <ChevronLeft size={20} />
              Anterior
            </button>
            <div className="text-gray-400 font-mono text-sm">
              Questão {currentIndex + 1} de {filteredQuestions.length}
            </div>
            <button
              disabled={currentIndex === filteredQuestions.length - 1}
              onClick={nextQuestion}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 text-white font-medium disabled:opacity-30 disabled:cursor-not-allowed hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
            >
              Próxima
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </main>

      {/* --- Footer / Instructions --- */}
      <footer className="max-w-5xl mx-auto px-4 py-12 border-t border-gray-200 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Dicas de Uso</h3>
            <ul className="space-y-3 text-gray-600 text-sm">
              <li className="flex gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0" />
                Use o modo <strong>Projeção</strong> para discussões rápidas em sala. As fontes são otimizadas para leitura à distância.
              </li>
              <li className="flex gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0" />
                O modo <strong>Caderno</strong> contém comandos explícitos para que os alunos sistematizem o conteúdo por escrito.
              </li>
            </ul>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="text-sm font-bold text-gray-900 mb-2">Resumo de Conteúdo</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              <strong>Elementos:</strong> Emissor, Receptor, Mensagem, Canal, Código e Referente.<br />
              <strong>Funções:</strong> Emotiva (Eu), Conativa (Tu), Referencial (Ele/Fato), Metalinguística (Código), Fática (Canal), Poética (Mensagem).
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
