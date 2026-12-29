import LiteYouTubeEmbed from 'react-lite-youtube-embed';
import { styled } from 'styled-components';

import { Container, Head, MainSection, Marquee, PageBanner } from '../../components';
import { visuals } from '../../data';

export default function Visuals() {
  return (
    <Container>
      <Head
        path="/visuals"
        pageTitle="Vermintide - Official Music Video Streams"
        pageDescription="Official music video streams by Vermintide"
      />
      <MainSection>
        <PageBanner title="Visuals" tagline="Official Music Videos" />
        <VisualsGrid>
          {visuals.map(({ name, youtubeID }) => (
            <VideoCard key={youtubeID}>
              <VideoFrame>
                <LiteYouTubeEmbed id={youtubeID} title={name} poster="hqdefault" webp />
              </VideoFrame>
              <VideoTitle>{name}</VideoTitle>
            </VideoCard>
          ))}
        </VisualsGrid>
      </MainSection>
      <Marquee />
    </Container>
  );
}

const VisualsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  width: 100%;
  max-width: 1120px;
  padding: 0 0.5rem 2rem;

  @media (min-width: ${({ theme }) => theme.mobile}) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const VideoCard = styled.article`
  display: flex;
  flex-direction: column;
  background-color: ${({ theme }) => theme.primary};
  border: 4px solid ${({ theme }) => theme.white};
  outline: 4px solid ${({ theme }) => theme.primary};
  box-shadow: 8px 8px 0 ${({ theme }) => theme.primary};
  overflow: hidden;
  transition: transform 0.14s ease, box-shadow 0.14s ease;

  &:hover {
    transform: translate(-3px, -3px);
    box-shadow: 11px 11px 0 ${({ theme }) => theme.primary};
  }
`;

const VideoFrame = styled.div`
  width: 100%;
  border-bottom: 4px solid ${({ theme }) => theme.accent};
`;

const VideoTitle = styled.p`
  margin: 0;
  padding: 1rem 1.2rem;
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: 1.05rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  text-align: center;
  color: ${({ theme }) => theme.accent};
`;
