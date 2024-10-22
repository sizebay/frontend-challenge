import styled from 'styled-components';

export const FilterContainer = styled.div`
  margin-bottom: 20px;
`;

export const FilterButton = styled.button`
  margin-right: 10px;
  padding: 10px;
  background-color: transparent;
  border: 1px solid ${({ active }) => (active ? '#5bc0de' : '#ccc')};
  color: ${({ active }) => (active ? '#5bc0de' : 'black')};
  cursor: pointer;
  border-radius: 30px;
  transition: border-color;

  svg {
    margin-right: 5px;
  }
`;
