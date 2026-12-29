import styled from 'styled-components';

const Container = styled.div<{ $plainBg?: boolean }>`
  min-height: 100vh;
  width: 100%;
  padding: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  background-color: ${({ theme }) => theme.secondary};
  background-image: ${({ $plainBg }) =>
    $plainBg
      ? 'none'
      : 'radial-gradient(rgba(10, 10, 10, 0.16) 2px, transparent 2px)'};
  background-size: 18px 18px;
`;

export default Container;
