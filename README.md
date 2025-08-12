# Cartões - Gerador de Cartões com IA

Uma aplicação web para gerar cartões personalizados usando inteligência artificial.

## Funcionalidades

- Geração de 13 tipos diferentes de cartões:
  - Aniversário
  - Casamento
  - Formatura
  - Nascimento
  - Condolências
  - Agradecimento
  - Amor
  - Amizade
  - Bom Dia
  - Boa Noite
  - Boa Semana
  - Provérbios Bíblicos
  - Mensagens Bíblicas

- Editor de texto com formatação personalizada
- Geração de imagens com IA
- Interface moderna e responsiva

## Tecnologias Utilizadas

### Backend
- Node.js
- Express.js
- OpenAI API
- CORS
- dotenv

### Frontend
- React.js
- CSS3
- Axios

## Instalação e Execução

### Pré-requisitos
- Node.js (versão 14 ou superior)
- npm ou yarn
- Chave da API OpenAI

### Configuração

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd cartoes
```

2. Instale as dependências do backend:
```bash
cd backend
npm install
```

3. Instale as dependências do frontend:
```bash
cd ../frontend
npm install
```

4. Configure as variáveis de ambiente:
   - Copie o arquivo `.env.example` para `.env` no diretório backend
   - Adicione sua chave da API OpenAI no arquivo `.env`

### Execução

1. Inicie o servidor backend:
```bash
cd backend
npm run dev
```

2. Em outro terminal, inicie o frontend:
```bash
cd frontend
npm start
```

3. Acesse a aplicação em `http://localhost:3000`

## Estrutura do Projeto

```
cartoes/
├── backend/
│   ├── routes/
│   ├── services/
│   ├── middleware/
│   ├── utils/
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   └── public/
└── README.md
```

## Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.