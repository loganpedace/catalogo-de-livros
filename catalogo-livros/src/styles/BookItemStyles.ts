import styled from "styled-components";

// Card que representa cada livro na lista
export const Card = styled.li`
    background-color: #fffdf7;
    border-radius: 8px;
    border: 1px solid #c9a96e;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    box-shadow: 2px 2px 6px rgba(0, 0, 0, 0.1);
    transition: transform 0.2s, box-shadow 0.2s;

    &:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 15px rgba(0, 0, 0, 0.2);
    }

`

// Título do Livro
export const BookTitle = styled.h2`
    color: #5c3d2e;
    font-size: 1.1rem;
    margin: 0;
`

// Informações do livro (autor, ano, status)
export const BookInfo = styled.p`
    color: #8b6347;
    font-size: 0.9rem;
    margin: 0;
`

// Badges para o status do livro
export const StatusBadge = styled.span<{ $status: string }>`
    display: inline-block;
    padding: 4px 10px;
    border-radius: 12px;
    font-size: 0.8rem;
    font-weight: bold;
    align-self: flex-start;
    margin-top: 4px;

    background-color: ${({ $status }) => {
        switch ($status) {
            case 'Lido': return '#90ee90';
            case 'Quero ler': return '#87ceeb';
            default: return '#ddd';
        }
    }};
    
    color: #5c3d2e;
`

// Botão de remover livro
export const RemoveButton = styled.button`
    padding: 8px;
    background-color: #8b2e2e;
    color: #fffdf7;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-family: Georgia, serif;
    font-size: 0.9rem;
    transition: background-color 0.9s ease;

    &:hover {
        background-color: #a83232;
    }
`

// Botão de atualizar status do livro
export const UpdateButton = styled.button`
    padding: 8px;
    background-color: #5c3d2e;
    color: #fffdf7;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-family: Georgia, serif;
    font-size: 0.9rem;
    transition: background-color 0.3s ease;
    margin-right: 8px;

    &:hover {
        background-color: #8b6347;
    }
`