import styled from "styled-components";

// Container do formulário de adição de livros
export const Form = styled.form`
    display: flex;
    flex-direction: column;
    gap: 12px;
    background-color: #fffdf7;
    padding: 16px;
    border-radius: 8px;
    border: 1px solid #c9a96e;
    margin-bottom: 24px;

    @media (min-width: 768px) {
        max-width: 600px;
        margin: 0 auto 24px auto;
        padding: 24px;
        flex-direction: row;
    }
`

// Campo de texto para título e autor
export const Input = styled.input`
    box-sizing: border-box;
    padding: 10px;
    border: 1px solid #c9a96e;
    border-radius: 6px;
    background-color: #fdf8f0;
    font-size: 1rem;
    font-family: Georgia, serif;
    width: 100%;

    &:focus {
        outline: none;
        border-color: #5c3d2e;
        box-shadow: 0 0 0 2px rgba(92, 61, 46, 0.2);
    }
`

// Campo de seleção para categoria (status)
export const Select = styled.select`
    box-sizing: border-box;
    padding: 10px;
    border: 1px solid #c9a96e;
    border-radius: 6px;
    background-color: #fdf8f0;
    font-size: 1rem;
    font-family: Georgia, serif;
    width: 100%;
    cursor: pointer;

    &:focus {
        outline: none;
        border-color: #5c3d2e;
        box-shadow: 0 0 0 2px rgba(92, 61, 46, 0.2);
    }
`

// Botão de envio do formulário
export const Button = styled.button`
    padding: 10px;
    background-color: #5c3d2e;
    color: #f5f0e8;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-size: 1rem;
    font-weight: bold;
    font-family: Georgia, serif;
    align-self: flex-end;
    transition: background-color 0.3s ease;

    &:hover {
        background-color: #8b6347;
    }
`