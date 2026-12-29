import type { FunctionComponent, SVGProps } from 'react';
import styled from 'styled-components';

import BandcampIcon from '../icons/BandcampIcon';
import FacebookIcon from '../icons/FacebookIcon';
import InstagramIcon from '../icons/InstagramIcon';
import SpotifyIcon from '../icons/SpotifyIcon';
import YouTubeIcon from '../icons/YouTubeIcon';

interface SocialLink {
  url: string;
  Icon: FunctionComponent<SVGProps<SVGPathElement>>;
  altText: string;
}

const socialLinks: Array<SocialLink> = [
  {
    url: 'https://open.spotify.com/artist/1qZhVB4v4QVJweTVC3c2uB',
    Icon: SpotifyIcon,
    altText: 'Spotify',
  },
  {
    url: 'https://vermintide.bandcamp.com',
    Icon: BandcampIcon,
    altText: 'Bandcamp',
  },
  {
    url: 'https://www.youtube.com/channel/UCgJ586vhsKUFASCBA5RrDLw',
    Icon: YouTubeIcon,
    altText: 'YouTube',
  },
  {
    url: 'https://www.instagram.com/vermintide.band',
    Icon: InstagramIcon,
    altText: 'Instagram',
  },
  {
    url: 'https://www.facebook.com/vermintide.band',
    Icon: FacebookIcon,
    altText: 'Facebook',
  },
];

interface Props {
  variant: 'dark' | 'light';
  iconSize: number;
}

export default function Social({ variant, iconSize }: Props) {
  return (
    <LinksContainer>
      {socialLinks.map(({ url, Icon, altText }, idx) => (
        <SocialButton
          key={url}
          href={url}
          target="_blank"
          rel="noreferrer"
          aria-label={altText}
          $variant={variant}
          $tilt={idx % 2 === 0 ? -3 : 3}
          $iconSize={iconSize}
        >
          <Icon fill="currentColor" width={iconSize} height={iconSize} />
        </SocialButton>
      ))}
    </LinksContainer>
  );
}

const LinksContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: 12px 0;
`;

const SocialButton = styled.a<{ $variant: 'dark' | 'light'; $tilt: number; $iconSize: number }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 11px;
  background-color: ${({ theme, $variant }) =>
    $variant === 'dark' ? theme.primary : theme.secondary};
  color: ${({ theme, $variant }) => ($variant === 'dark' ? theme.white : theme.primary)};
  border: 3px solid ${({ theme, $variant }) => ($variant === 'dark' ? theme.white : theme.accent)};
  box-shadow: 5px 5px 0
    ${({ theme, $variant }) => ($variant === 'dark' ? theme.accent : theme.white)};
  transition: transform 0.12s ease, background-color 0.12s ease, color 0.12s ease,
    box-shadow 0.12s ease;

  svg {
    width: ${({ $iconSize }) => $iconSize}px;
    height: ${({ $iconSize }) => $iconSize}px;
    display: block;
  }

  &:hover {
    background-color: ${({ theme }) => theme.accent};
    color: ${({ theme }) => theme.primary};
    border-color: ${({ theme }) => theme.primary};
    transform: translate(-3px, -3px) rotate(${({ $tilt }) => $tilt}deg);
    box-shadow: 7px 7px 0 ${({ theme }) => theme.primary};
  }
`;
