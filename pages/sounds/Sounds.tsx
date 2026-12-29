import Link from 'next/link';
import { styled } from 'styled-components';

import { Container, Head, MainSection, Marquee, PageBanner } from '../../components';
import { albums } from '../../data';

export default function Sounds() {
  return (
    <Container>
      <Head
        path="/sounds"
        pageTitle="Vermintide - Official Streams And Downloads"
        pageDescription="Official music streams and downloads by Vermintide"
      />
      <MainSection>
        <PageBanner title="Sounds" tagline="Streams • Downloads • Filth" />
        <SoundsContainer>
          {albums.map(({ name, artworkURL, streamingURL, purchaseURL }) => (
            <AlbumContainer key={name}>
              <AlbumTitle>{name}</AlbumTitle>
              <AlbumRow>
                <AlbumImage src={artworkURL} alt={`${name} artwork`} />
                <AlbumIFrame
                  title={name}
                  src={streamingURL}
                  frameBorder="0"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  allowFullScreen={false}
                />
              </AlbumRow>
              <ButtonRow>
                <PurchaseButton href={purchaseURL} target="_blank" rel="noreferrer">
                  Buy on Bandcamp ↗
                </PurchaseButton>
                <WordsButton href={{ pathname: '/words', search: `album=${name}` }}>
                  Read Words
                </WordsButton>
              </ButtonRow>
            </AlbumContainer>
          ))}
        </SoundsContainer>
      </MainSection>
      <Marquee />
    </Container>
  );
}

const SoundsContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2.75rem;
  width: 100%;
  max-width: 1040px;
  padding: 0 0.5rem 2rem;
`;

const AlbumContainer = styled.article`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 1.5rem;
  background-color: ${({ theme }) => theme.primary};
  border: 4px solid ${({ theme }) => theme.white};
  outline: 4px solid ${({ theme }) => theme.primary};
  box-shadow: 10px 10px 0 ${({ theme }) => theme.primary};

  @media (min-width: ${({ theme }) => theme.mobile}) {
    padding: 2rem;
  }
`;

const AlbumTitle = styled.h2`
  margin: 0 0 1.25rem;
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: clamp(1.5rem, 4vw, 2.25rem);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  text-align: center;
  color: ${({ theme }) => theme.accent};
  text-shadow: 3px 3px 0 ${({ theme }) => theme.secondary};
`;

const AlbumRow = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  width: 100%;

  @media (min-width: ${({ theme }) => theme.mobile}) {
    flex-direction: row;
    justify-content: center;
    align-items: stretch;
  }
`;

const AlbumImage = styled.img`
  width: 100%;
  max-width: 440px;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  border: 4px solid ${({ theme }) => theme.secondary};
`;

const AlbumIFrame = styled.iframe`
  width: 100%;
  max-width: 440px;
  min-height: 440px;
  border: 4px solid ${({ theme }) => theme.accent};
  background-color: #121212;

  @media (min-width: ${({ theme }) => theme.mobile}) {
    min-height: 440px;
  }
`;

const ButtonRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
  margin-top: 1.5rem;
`;

const PurchaseButton = styled(Link)`
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  background-color: ${({ theme }) => theme.accent};
  color: ${({ theme }) => theme.primary};
  padding: 0.85rem 1.6rem;
  border: 3px solid ${({ theme }) => theme.white};
  box-shadow: 5px 5px 0 ${({ theme }) => theme.secondary};
  transition: transform 0.12s ease, box-shadow 0.12s ease;

  &:hover {
    transform: translate(-3px, -3px) rotate(-1.5deg);
    box-shadow: 8px 8px 0 ${({ theme }) => theme.secondary};
  }
`;

const WordsButton = styled(Link)`
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  background-color: ${({ theme }) => theme.secondary};
  color: ${({ theme }) => theme.primary};
  padding: 0.85rem 1.6rem;
  border: 3px solid ${({ theme }) => theme.white};
  box-shadow: 5px 5px 0 ${({ theme }) => theme.accent};
  transition: transform 0.12s ease, box-shadow 0.12s ease;

  &:hover {
    transform: translate(-3px, -3px) rotate(1.5deg);
    box-shadow: 8px 8px 0 ${({ theme }) => theme.accent};
  }
`;
