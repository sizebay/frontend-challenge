import styled from 'styled-components';

export const ProgressContainer = styled.div`
  background-color: #e0e0e0;
  border-radius: 4px;
  overflow: hidden;
  height: 24px;
`;

export const Progress = styled.div`
  background-color: #5de290;
  height: 100%;
  width: ${(props) => props.width || '0%'};
  transition: width 0.3s ease;
  border-radius: 4px;
`;
