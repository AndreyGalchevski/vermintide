import Image from 'next/image';
import Link from 'next/link';
import styled, { keyframes } from 'styled-components';

import { Head, Social, Container, MainSection, Marquee } from '../components';
import pinkLogo from '../public/vermin-pink.webp';

export default function Home() {
  return (
    <Container $plainBg>
      <Head
        path=""
        pageTitle="Vermintide - Official Band Website"
        pageDescription="Vermintide - Israeli DeathGrind Band"
      />
      <HeroSection>
        <LogoFrame>
          <StyledLogo
            priority
            unoptimized
            src={pinkLogo}
            alt="Vermintide band logo"
            width={700}
            height={700}
          />
        </LogoFrame>

        <TaglineSticker>☢ ISRAELI DEATHGRIND ☢</TaglineSticker>

        <ActionRow>
          <ActionButton href="/sounds" $variant="lime">
            Listen Now
          </ActionButton>
          <ActionButton href="/words" $variant="dark">
            Words
          </ActionButton>
          <ActionButton href="/visuals" $variant="white">
            Visuals
          </ActionButton>
          <ActionButton href="/events" $variant="dark">
            Gigs
          </ActionButton>
        </ActionRow>

        <Social variant="dark" iconSize={30} />
      </HeroSection>
      <Marquee />
    </Container>
  );
}

const rumble = keyframes`
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  25% { transform: translate(-2px, 1px) rotate(-0.6deg); }
  50% { transform: translate(2px, -1px) rotate(0.6deg); }
  75% { transform: translate(-1px, -1px) rotate(-0.4deg); }
`;

const HeroSection = styled(MainSection)`
  padding: 5.25rem 1rem 2rem;
  gap: 1.25rem;
`;

const LogoFrame = styled.div`
  width: min(94vw, 620px);
  aspect-ratio: 16 / 9;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  &:hover img {
    animation: ${rumble} 0.18s linear infinite;
  }
`;

const StyledLogo = styled(Image)`
  width: 100%;
  height: auto;
  object-fit: cover;
  user-select: none;
`;

const TaglineSticker = styled.div`
  display: inline-block;
  padding: 0.45rem 1.3rem;
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: clamp(1rem, 3vw, 1.35rem);
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  background-color: ${({ theme }) => theme.accent};
  color: ${({ theme }) => theme.primary};
  border: 4px solid ${({ theme }) => theme.primary};
  box-shadow: 6px 6px 0 ${({ theme }) => theme.primary};
  transform: rotate(-2deg);
`;

const ActionRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.9rem;
  margin-top: 0.5rem;
`;

const ActionButton = styled(Link)<{ $variant: 'lime' | 'dark' | 'white' }>`
  display: inline-block;
  padding: 0.75rem 1.4rem;
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: 1.05rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  border: 4px solid ${({ theme }) => theme.primary};
  background-color: ${({ theme, $variant }) => {
    if ($variant === 'lime') return theme.accent;
    if ($variant === 'white') return theme.white;
    return theme.primary;
  }};
  color: ${({ theme, $variant }) =>
    $variant === 'dark' ? theme.white : theme.primary};
  box-shadow: 6px 6px 0
    ${({ theme, $variant }) =>
      $variant === 'dark' ? theme.accent : theme.primary};
  transition: transform 0.12s ease, box-shadow 0.12s ease, background-color 0.12s ease,
    color 0.12s ease;

  &:hover {
    background-color: ${({ theme, $variant }) =>
      $variant === 'lime' ? theme.primary : theme.accent};
    color: ${({ theme, $variant }) =>
      $variant === 'lime' ? theme.accent : theme.primary};
    transform: translate(-3px, -3px) rotate(-1.5deg);
    box-shadow: 9px 9px 0 ${({ theme }) => theme.primary};
  }
`;
