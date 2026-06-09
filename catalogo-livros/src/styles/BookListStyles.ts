import styled from "styled-components";


// Lista de livros em CSS grid responsivo
export const List = styled.ul`
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 24px;

    @media (min-width: 768px) {
        grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    }
`
