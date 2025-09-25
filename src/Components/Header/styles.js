import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: "Roboto", sans-serif;
`;

export const DateInfo = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
`;

export const Day = styled.div`
  font-size: 60px;
  font-weight: 500;
  color: #848484;
  margin-right: 10px;

  @media (max-width: 768px) {
    font-size: 40px;
    margin-right: 8px;
  }

  @media (max-width: 480px) {
    font-size: 60px;
    margin-right: 5px;
  }
`;

export const MonthYear = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;

export const Month = styled.div`
  font-size: 24px;
  font-weight: 400;
  color: #848484;

  @media (max-width: 768px) {
    font-size: 18px;
  }

  @media (max-width: 480px) {
    font-size: 24px;
  }
`;

export const Year = styled.div`
  font-size: 24px;
  font-weight: 100;
  color: #848484;
  font-family: Roboto, Light;

  @media (max-width: 768px) {
    font-size: 18px;
  }

  @media (max-width: 480px) {
    font-size: 24px;
  }
`;

export const WeekDay = styled.div`
  font-size: 24px;
  color: #848484;

  @media (max-width: 768px) {
    font-size: 18px;
  }

  @media (max-width: 480px) {
    font-size: 24px;
  }
`;
