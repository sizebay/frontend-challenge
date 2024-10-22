import styled from 'styled-components';

export const InputContainer = styled.div`
  display: flex;
  align-items: center;
  width: 100%; // Ocupa a largura total
  max-width: 800px; // Limita a largura máxima (ajuste conforme necessário)
  margin: 0 auto; // Centraliza horizontalmente
`;

export const Input = styled.input`
  flex: 1; // Faz o campo de entrada ocupar o espaço restante
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 16px; // Ajusta o tamanho da fonte
`;

export const AddButton = styled.button`
  margin-left: 10px;
  padding: 10px;
  background-color: #5bc0de;
  color: white;
  border: none;
  cursor: pointer;
  border-radius: 4px;
  font-size: 16px; // Ajusta o tamanho da fonte
  height: 100%; // Faz o botão ter a mesma altura do campo de entrada
`;
