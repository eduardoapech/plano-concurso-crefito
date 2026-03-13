export type StudyDay = {
  id: number;
  week: number;
  subject: string;
  content: string;
};

export const planoEstudos: StudyDay[] = [
  { id: 1, week: 1, subject: "Português", content: "Interpretação de texto" },
  { id: 2, week: 1, subject: "Português", content: "Classes de palavras (substantivo, verbo, adjetivo)" },
  { id: 3, week: 1, subject: "Português", content: "Pontuação" },
  { id: 4, week: 1, subject: "Matemática", content: "Porcentagem" },
  { id: 5, week: 1, subject: "Matemática", content: "Regra de três" },
  { id: 6, week: 1, subject: "Raciocínio lógico", content: "Sequências" },
  { id: 7, week: 1, subject: "Revisão", content: "Revisão + exercícios da semana" },

  { id: 8, week: 2, subject: "Português", content: "Concordância verbal" },
  { id: 9, week: 2, subject: "Português", content: "Concordância nominal" },
  { id: 10, week: 2, subject: "Português", content: "Crase" },
  { id: 11, week: 2, subject: "Informática", content: "Windows + atalhos" },
  { id: 12, week: 2, subject: "Informática", content: "Word" },
  { id: 13, week: 2, subject: "Informática", content: "Excel básico" },
  { id: 14, week: 2, subject: "Revisão", content: "Revisão + exercícios" },

  { id: 15, week: 3, subject: "Direito Constitucional", content: "Direitos e garantias fundamentais" },
  { id: 16, week: 3, subject: "Direito Constitucional", content: "Administração pública na Constituição" },
  { id: 17, week: 3, subject: "Direito Administrativo", content: "Princípios da administração pública" },
  { id: 18, week: 3, subject: "Direito Administrativo", content: "Atos administrativos" },
  { id: 19, week: 3, subject: "Direito Penal", content: "Crimes contra administração pública" },
  { id: 20, week: 3, subject: "Ética no serviço público", content: "Ética no serviço público" },
  { id: 21, week: 3, subject: "Revisão", content: "Revisão" },

  { id: 22, week: 4, subject: "Legislação do sistema", content: "COFFITO / CREFITO-5" },
  { id: 23, week: 4, subject: "Funcionamento dos conselhos profissionais", content: "Funcionamento dos conselhos profissionais" },
  { id: 24, week: 4, subject: "Português", content: "Português (exercícios)" },
  { id: 25, week: 4, subject: "Matemática", content: "Matemática (exercícios)" },
  { id: 26, week: 4, subject: "Informática", content: "Informática" },
  { id: 27, week: 4, subject: "Direito", content: "Direito" },
  { id: 28, week: 4, subject: "Simulado", content: "Simulado completo" },
];
