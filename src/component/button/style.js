import styled from 'styled-components';

export const ButtonContainer = styled.button`
    width: 50px;
    height: 75px;
    background-image: linear-gradient(to right, #aaffaa, #5eb15eff);
    align-items: center;
    justify-content: center;
    display: flex;
    font-size: 24px;
    font-family: 'Arial', sans-serif;
    flex:1;
    border-radius: 15px;

    &:hover {
        background-color: #99cc99;
        opacity: 0.6;
    }
`