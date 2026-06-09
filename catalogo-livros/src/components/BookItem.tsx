import type { Livros } from "../types/types";
import { Card, BookTitle, BookInfo, StatusBadge, UpdateButton, RemoveButton } from '../styles/BookItemStyles'

// Props do componente BookItem
interface BookItemProps {
    book: Livros
    onRemove: (id: string) => void
    onUpdateStatus: (id: string, status: "Lido" | "Não lido" | "Quero ler") => void
}

// Componente que renderiza um livro individualmente
function BookItem({ book, onRemove, onUpdateStatus }: BookItemProps) {
    return (
        <Card>
            <BookTitle>{book.title}</BookTitle> 
            <BookInfo>Autor: {book.author}</BookInfo>  
            <StatusBadge $status={book.status}>{book.status}</StatusBadge> 
            <RemoveButton onClick={() => onRemove(book._id!)}>Remover</RemoveButton>
            <UpdateButton onClick={() => {
                const nextStatus = book.status === "Não lido" ? "Quero ler" : book.status === "Quero ler" ? "Lido" : "Não lido"
                onUpdateStatus(book._id!, nextStatus)
            }}>
                {book.status === "Não lido" ? "Quero ler" : book.status === "Quero ler" ? "Marcar como Lido" : "Marcar como Não lido"}
            </UpdateButton>
        </Card>
    )
}

export default BookItem;