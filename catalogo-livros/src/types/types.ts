// Tipagem principal dos Livros
export type Livros = {
    _id?: string
    title: string
    author: string
    status: "Lido" | "Não lido" | "Quero ler"
}