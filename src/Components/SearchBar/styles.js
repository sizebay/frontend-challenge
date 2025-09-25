import styled from "styled-components";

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
  width: 100%;
  max-width: 450px;
  height: 40px;
  outline: none;
  font-size: 16px;

  &:focus {
    border-color: #5bc0de;
  }

  @media (max-width: 768px) {
    max-width: 100%;
    padding-left: 12px;
    padding-right: 35px;
    font-size: 14px;
  }

  @media (max-width: 480px) {
    padding-left: 10px;
    padding-right: 30px;
    height: 48px;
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

  @media (max-width: 480px) {
    right: 8px;
    height: 36px;
  }
`;
