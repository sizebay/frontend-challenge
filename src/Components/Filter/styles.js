import styled from 'styled-components';

export const FilterContainer = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 20px;
`;

export const FilterButton = styled.button`
  margin-right: 10px;
  padding: 10px;
  background-color: transparent;
  border: 1px solid ${({ active }) => (active ? '#5bc0de' : '#ccc')};
  color: ${({ active }) => (active ? '#5bc0de' : 'black')};
  cursor: pointer;
  border-radius: 25px;
  transition: border-color 0.3s;
  height: 40px;
  padding: 8px 16px;
  svg {
    margin-right: 5px;
  }
`;
