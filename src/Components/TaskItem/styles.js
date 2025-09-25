import styled from "styled-components";

export const TaskContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 10px 0;
  position: relative;
  background: #f4f4f4;
  height: 48px;
  color: #848484;
  border: 1px solid #dbdbdb;
  border-radius: 4px;

  @media (max-width: 480px) {
    margin: 8px 0;
    min-height: 44px;
    height: auto;
    padding: 8px 0;
  }
`;

export const Checkbox = styled.input`
  visibility: hidden;
`;

export const Tooltip = styled.div`
  position: absolute;
  background-color: #848484;
  color: white;
  padding: 5px;
  border-radius: 5px;
  top: 40px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1;
  width: 86px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;

  &::before {
    content: "";
    position: absolute;
    top: -8px;
    left: 50%;
    transform: translateX(-50%);
    width: 0;
    height: 0;
    border-left: 8px solid transparent;
    border-right: 8px solid transparent;
    border-bottom: 8px solid #848484;
  }

  @media (max-width: 480px) {
    width: 70px;
    height: 40px;
    font-size: 10px;
    padding: 3px;
    top: 45px;
  }
`;

export const ButtonGroup = styled.div`
  display: flex;
  opacity: ${(props) => (props.show ? "1" : "0")};
  visibility: ${(props) => (props.show ? "visible" : "hidden")};
  transition: opacity 0.3s ease, visibility 0.3s ease;
`;

export const Button = styled.button`
  padding: 5px;
  color: white;
  border: none;
  cursor: pointer;
  width: 44px;
  height: 48px;
`;

export const CompleteButton = styled.button`
  background-color: #5de290;
  border: none;
  cursor: pointer;
  width: 44px;
  height: 48px;
  display: flex;
  justify-content: center;
  align-items: center;
  outline: none;

  @media (max-width: 480px) {
    width: 40px;
    min-height: 44px;
    height: 100%;
  }
`;

export const DeleteButton = styled.button`
  background-color: #e34f4f;
  border: none;
  cursor: pointer;
  width: 44px;
  height: 48px;
  display: flex;
  justify-content: center;
  align-items: center;
  outline: none;

  @media (max-width: 480px) {
    width: 40px;
    min-height: 44px;
    height: 100%;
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
  font-size: 25px;

  @media (max-width: 480px) {
    width: 22px;
    height: 22px;
    font-size: 20px;
  }
`;

export const CompleteIconContainer = styled(IconContainer)`
  color: #5de290;
`;

export const DeleteIconContainer = styled(IconContainer)`
  color: #e34f4f;
`;

export const EditInput = styled.input`
  flex: 1;
  background: transparent;
  border: 2px solid transparent;
  border-radius: 4px;
  padding: 8px;
  font-size: 14px;
  outline: none !important;
  color: inherit;
  font-family: inherit;

  @media (max-width: 480px) {
    padding: 6px;
    font-size: 13px;
  }
`;
