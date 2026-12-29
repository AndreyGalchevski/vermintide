import styled from 'styled-components';

const MasonryLayout = styled.div`
  margin: 0 auto;
  width: 100%;
  max-width: 1080px;
  column-count: 1;
  column-gap: 24px;

  @media (min-width: ${({ theme }) => theme.mobile}) {
    column-count: 2;
  }
`;

export default MasonryLayout;
