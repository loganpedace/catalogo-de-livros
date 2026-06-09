import { useState } from 'react'
import type { NovoLivro } from "../types/types.ts";
import { Form, Input, Select, Button} from '../styles/BookFormStyles'

// Tipagem para a função que será chamada quando o formulário for enviado
interface BookFormProps {
    onAdd: (book: NovoLivro) => void
}

// Componente funcional para o formulário de livros
function BookForm({ onAdd }: BookFormProps) {
    // Estado locais do formulário
    const [title, setTitle] = useState('')
    const [author, setAuthor] = useState('')
    const [status, setStatus] = useState<'Lido' | 'Não lido' | 'Quero ler'>('Não lido')

    // Função para manipular o envio do formulário
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (!title.trim() || !author.trim()) return
        onAdd({ title, author, status })
        setTitle('')
        setAuthor('')
        setStatus('Não lido')
    }

    // Renderização do formulário
    return (
        <Form onSubmit={handleSubmit}>
            <Input 
                type="text" 
                placeholder='Título do livro'
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <Input 
                type="text" 
                placeholder='Autor do livro'
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
            />
            <Select
                value={status}
                onChange={(e) => setStatus(e.target.value as 'Lido' | 'Não lido' | 'Quero ler')}
            >
                <option value="Não lido">Não lido</option>
                <option value="Lido">Lido</option>
                <option value="Quero ler">Quero ler</option>
            </Select>
            <Button type='submit'>Adicionar livro</Button>
        </Form>
    )
}

export default BookForm;