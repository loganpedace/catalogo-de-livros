// Tipagem principal dos Livros
export type Livro = {
    _id: string
    title: string
    author: string
    status: "Lido" | "Não lido" | "Quero ler"
}

// Tipagem para um novo livro (sem _id)
export type NovoLivro = Omit<Livro, "_id">