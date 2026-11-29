# Portfólio de Guilherme Magain Brum

Portfólio pessoal desenvolvido com **React** e **Vite**, como atividade do curso FullStack Python da EBAC. Apresenta minha trajetória, projetos desenvolvidos durante o curso, habilidades técnicas e formas de contato.

🔗 **Acesso online:** [link do deploy]

---

## Seções

- **Sobre Mim:** apresentação, foto e links de contato
- **Projetos:** três projetos do curso, com descrição, tecnologias, imagens e links
- **Habilidades:** tecnologias e competências adquiridas, organizadas por categoria
- **Contato:** links para redes sociais e formulário de contato

## Tecnologias

- React 18
- Vite
- CSS Modules
- SVG animado para o fundo

## Como rodar localmente

### Pré-requisitos

- [Node.js](https://nodejs.org/) na versão LTS
- npm (instalado junto com o Node.js)

### Passo a passo

```bash
# 1. Clone o repositório
git clone [link do repositório]

# 2. Entre na pasta do projeto
cd portfolio

# 3. Instale as dependências
npm install

# 4. Rode o servidor de desenvolvimento
npm run dev
```

Depois, acesse `http://localhost:5173` no navegador.

### Gerar a versão de produção

```bash
npm run build
npm run preview
```

## Estrutura do projeto

```
src/
├── assets/        # Imagens e fotos usadas no site
├── components/    # Componentes reutilizáveis (Header, ProjetoCard, FundoCircuitos)
├── data/          # Dados de projetos, habilidades e contatos
├── sections/      # Seções da página (SobreMim, Projetos, Habilidades, Contato)
├── App.jsx        # Montagem da página
└── main.jsx       # Ponto de entrada da aplicação
```

Os dados ficam separados dos componentes. Para adicionar um projeto ou uma habilidade, basta editar os arquivos em `src/data/`, sem mexer nos componentes.

## Projetos apresentados

### API Pokémon
API REST em Python que consome dados da PokeAPI e os armazena em banco relacional, com CRUD completo. O cache usa Redis, e o aquecimento do cache roda de forma