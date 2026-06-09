import type { Livros } from "../types/types.ts";
import BookItem from "./BookItem";
import { List } from "../styles/BookListStyles";

// Props do componente BookList
interface BookListProps {
    books: Livros[]
    onRemove: (id: string) => void
    onUpdateStatus: (id: string, status: "Lido" | "Não lido" | 'Quero ler') => void
}

// Função que renderiza a lista de livros
function BookList({ books, onRemove, onUpdateStatus }: BookListProps) {
    return (
        <List>
            {books.map((book) => (
                <BookItem key={book._id} book={book} onRemove={onRemove} onUpdateStatus={onUpdateStatus} />
            ))}
        </List>
    )
}

export default BookList;