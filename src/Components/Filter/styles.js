import styled from "styled-components";

export const FilterContainer = styled.div`
  display: flex;
  align-items: center;

  @media (max-width: 768px) {
    flex-wrap: wrap;
    gap: 8px;
  }

  @media (max-width: 480px) {
    justify-content: right;
    margin-bottom: 10px;
    margin-top: -10px;
  }
`;

export const FilterButton = styled.button`
  margin-right: 10px;
  padding: 10px;
  background-color: transparent;
  border: 1px solid ${({ active }) => (active ? "#5bc0de !important" : "#ccc")};
  color: ${({ active }) => (active ? "#5bc0de !important" : "black")};
  cursor: pointer;
  border-radius: 25px;
  transition: border-color 0.3s;
  height: 40px;
  padding: 8px 16px;
  white-space: nowrap;
  color: #848484;

  svg {
    margin-right: 5px;
  }

  @media (max-width: 768px) {
    margin-right: 0;
  }

  @media (max-width: 480px) {
    padding: 6px 12px;
    height: 36px;
    font-size: 14px;

    svg {
      margin-right: 3px;
      width: 14px;
      height: 14px;
    }
  }
`;
