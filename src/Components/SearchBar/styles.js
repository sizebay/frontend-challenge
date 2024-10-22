import styled from 'styled-components';

export const SearchContainer = styled.div`
  display: flex;
  align-items: center;
  margin: 20px 0;
`;

export const SearchInput = styled.input`
  flex: 1;
  padding-right: 40px;
  padding-left: 16.3px;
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
  width: 17px;
  height: 17px;
  margin-left: -30px;
`;
