import styled from 'styled-components';

const Card = styled.div`
  text-align: center;
  color: ${({ theme }) => theme.white};
  background-color: ${({ theme }) => theme.primary};
  padding: 20px;
  margin-bottom: 24px;
  border: 4px solid ${({ theme }) => theme.white};
  outline: 4px solid ${({ theme }) => theme.primary};
  box-shadow: 8px 8px 0 ${({ theme }) => theme.primary};
  position: relative;
  width: 100%;
`;

export default Card;
