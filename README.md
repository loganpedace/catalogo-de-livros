# 📚 Catálogo de Livros

Aplicação web desenvolvida em React com TypeScript que permite gerenciar um catálogo de livros pessoal, realizando operações de listagem, adição, remoção e atualização de status dos livros através de uma API REST.

## 🚀 Tecnologias Utilizadas

- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Axios](https://axios-http.com/)
- [Styled Components](https://styled-components.com/)
- [CrudCrud](https://crudcrud.com/)

## ⚙️ Funcionalidades

- 📖 Listar livros cadastrados
- ➕ Adicionar novo livro (título, autor e status)
- 🗑️ Remover livro da lista
- 🔄 Atualizar status do livro (`Não lido` → `Quero ler` → `Lido`)

## 👩🏻‍💻 Como rodar o projeto?

```bash
# Clone o repositório
git clone https://github.com/loganpedace/catalogo-de-livros.git

# Acesse a pasta do projeto
cd catalogo-livros

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

## 🔨 API Config

1. Acesse [https://crudcrud.com] e copie sua URL única
2. No arquivo `src/App.tsx`, substitua a URL:

```ts
const API_URL = "https://crudcrud.com/api/SEU_ENDPOINT/livros"
```

## 🗂️ Estrutura de Componentes

```
src/
  components/
    BookForm.tsx   # Formulário para adicionar livros
    BookList.tsx   # Lista de livros cadastrados
    BookItem.tsx   # Card individual de cada livro
  styles/
    AppStyles.ts
    BookFormStyles.ts
    BookListStyles.ts
    BookItemStyles.ts
  types/
    types.ts       # Tipagem principal
  App.tsx
  main.tsx
```
