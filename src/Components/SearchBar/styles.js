import styled from 'styled-components';

export const SearchContainer = styled.div`
  display: flex;
  align-items: center;
  margin: 20px 0;
  position: relative;
`;

export const SearchInput = styled.input`
  flex: 1;
  padding-right: 40px;
  padding-left: 16px;
  border: 1px solid #ccc;
  border-radius: 4px;
  width: 450px;
  height: 40px;
  outline: none;
  font-size: 16px;

  &:focus {
    border-color: #5bc0de;
  }
`;

export const SearchIcon = styled.div`
  cursor: pointer;
  color: #999;
  position: absolute;
  right: 10px;
  height: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
`;
