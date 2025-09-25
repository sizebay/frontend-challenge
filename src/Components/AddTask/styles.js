import styled from "styled-components";

export const InputContainer = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
`;

export const Input = styled.input`
  flex: 1;
  border: 1px solid #ccc;
  border-radius: 4px 0 0 4px;
  font-size: 16px;
  height: 48px;
  padding: 0;
  outline: none;
  padding-left: 16px;

  @media (max-width: 480px) {
    font-size: 14px;
    height: 44px;
    padding-left: 12px;
  }
`;

export const AddButton = styled.button`
  background-color: #5bc0de;
  border: none;
  cursor: pointer;
  border-radius: 0 4px 4px 0;
  width: 48px;
  height: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  outline: none;

  @media (max-width: 480px) {
    width: 44px;
    height: 46px;
  }
`;

export const IconContainer = styled.div`
  background-color: white;
  border-radius: 50%;
  width: 25px;
  height: 25px;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #5bc0de;
  font-size: 13px;

  @media (max-width: 480px) {
    width: 22px;
    height: 22px;
    font-size: 12px;
  }
`;
