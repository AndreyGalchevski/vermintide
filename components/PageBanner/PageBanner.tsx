import styled from 'styled-components';

interface Props {
  title: string;
  tagline?: string;
}

export default function PageBanner({ title, tagline }: Props) {
  return (
    <BannerWrapper>
      <TitleBox>{title}</TitleBox>
      {tagline && <TaglinePill>{tagline}</TaglinePill>}
    </BannerWrapper>
  );
}

const BannerWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 1rem 0 2.5rem;
  gap: 0.75rem;
`;

const TitleBox = styled.h1`
  margin: 0;
  padding: 0.45rem 1.75rem;
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: clamp(2.2rem, 6vw, 3.6rem);
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  background-color: ${({ theme }) => theme.primary};
  color: ${({ theme }) => theme.accent};
  border: 4px solid ${({ theme }) => theme.white};
  outline: 4px solid ${({ theme }) => theme.primary};
  box-shadow: 8px 8px 0 ${({ theme }) => theme.primary};
  transform: rotate(-2deg);
`;

const TaglinePill = styled.span`
  display: inline-block;
  padding: 0.3rem 0.9rem;
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: 0.95rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  background-color: ${({ theme }) => theme.accent};
  color: ${({ theme }) => theme.primary};
  border: 3px solid ${({ theme }) => theme.primary};
  box-shadow: 4px 4px 0 ${({ theme }) => theme.primary};
  transform: rotate(1.5deg);
`;
