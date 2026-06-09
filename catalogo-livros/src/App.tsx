import { useState, useEffect } from 'react'
import type { Livros } from './types/types'
import axios from 'axios'
import BookForm from './components/BookForm'
import BookList from './components/BookList'
import { AppContainer, Title, Subtitle } from './styles/AppStyles'

// URL base da API CrudCurd
const API_URL = "https://crudcrud.com/api/9700a8dda2924b388657c3ac586fd76b/livros"

// Componente principal da aplicação
function App() {
  // Estado que armazena a lista de livros
  const [books, setBooks] = useState<Livros[]>([])
  // Busca todos os livros da API ao iniciar a aplicação
  const fetchBooks = async () => {
    try {
      const response = await axios.get<Livros[]>(API_URL)
      setBooks(response.data)
    } catch (error) {
      console.error("Erro ao buscar os livros:", error)
    }
  }

  // Chama fetchbooks uma única vez após montar o componente
  useEffect(() => {
    fetchBooks()
  }, [])


  // Função para adicionar um novo livro
  const addBook = async (book: Omit<Livros, "_id">) => {
    // adiciona o livro na API e depois atualiza a lista
    try {
      // Metódo POST via Axios
      const response = await axios.post<Livros>(API_URL, book)
      setBooks([...books, response.data])
    } catch (error) {
      console.error("Erro ao adicionar o livro:", error)
    }
  }

  // função para deletar um livro
  const deleteBook = async (_id: string) => {
    // deleta o livro pela API e depois atualiza a lista
    try {
      // Método DELETE via Axios
      await axios.delete(`${API_URL}/${_id}`)
      setBooks(books.filter(book => book._id !== _id))
    } catch (error) {
      console.error("Erro ao deletar o livro:", error)
    }
  }

  // função para atualizar o status de leitura
  const updateStatus = async (_id: string, status: "Lido" | "Não lido" | "Quero ler") => {
    // atualiza o livro pela API e depois atualiza a lista
    try {
      // Método PUT via Axios
      const book = books.find(book => book._id === _id)
      if (!book) return
      await axios.put(`${API_URL}/${_id}`, { title: book.title, author: book.author, status })
      setBooks(books.map(book => book._id === _id ? { ...book, status } : book))
    } catch (error) {
      console.error("Erro ao atualizar o status", error)
    }
  }

  return (
    <AppContainer>
      <Title>📚 Catálogo de Livros</Title>
      <Subtitle>Faça o catálogo ao seu jeito! Coloque livros que você já leu ou ainda não leu, venha descobrir novos mundos! 😊📘</Subtitle>
      <BookForm onAdd={addBook} />
      <BookList books={books} onRemove={deleteBook} onUpdateStatus={updateStatus} />
    </AppContainer>
  )
}

export default App
