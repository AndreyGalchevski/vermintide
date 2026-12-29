import Link from 'next/link';
import { useRouter } from 'next/router';
import type { Dispatch, SetStateAction } from 'react';
import { styled } from 'styled-components';
import ExternalLinkIcon from '../icons/ExternalLinkIcon';
import Social from '../Social';

const merchandiseShopURL = 'https://vermintide.bandcamp.com/merch';

interface Props {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
}

export default function Menu({ open, setOpen }: Props) {
  const router = useRouter();

  const isActivePath = (currentPath: string) => router.pathname === currentPath;

  const handleMenuItemClick = () => setOpen(false);

  return (
    <StyledMenu $open={open}>
      <MenuItem href="/" onClick={handleMenuItemClick} $isActive={isActivePath('/')}>
        Home
      </MenuItem>

      <MenuItem href="/sounds" onClick={handleMenuItemClick} $isActive={isActivePath('/sounds')}>
        Sounds
      </MenuItem>

      <MenuItem href="/words" onClick={handleMenuItemClick} $isActive={isActivePath('/words')}>
        Words
      </MenuItem>

      <MenuItem href="/visuals" onClick={handleMenuItemClick} $isActive={isActivePath('/visuals')}>
        Visuals
      </MenuItem>

      <MenuItem href="/events" onClick={handleMenuItemClick} $isActive={isActivePath('/events')}>
        Events
      </MenuItem>

      <MenuItem href={merchandiseShopURL} $isActive={false} target="_blank" rel="noreferrer">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span>Shop</span>
          <ExternalLinkIcon fill="currentColor" width={20} height={20} />
        </div>
      </MenuItem>

      <div style={{ marginTop: '1.5rem' }}>
        <Social variant="light" iconSize={26} />
      </div>
    </StyledMenu>
  );
}

const StyledMenu = styled.nav<{ $open: boolean }>`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 0.75rem;
  background-color: ${({ theme }) => theme.primary};
  background-image: radial-gradient(rgba(255, 101, 197, 0.22) 2px, transparent 2px);
  background-size: 16px 16px;
  height: 100vh;
  width: 100%;
  padding: 2rem;
  position: fixed;
  top: 0;
  left: 0;
  border-right: 4px solid ${({ theme }) => theme.accent};
  transition: transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1);
  transform: ${({ $open }) => ($open ? 'translateX(0)' : 'translateX(-105%)')};
  z-index: 60;

  @media (min-width: ${({ theme }) => theme.small}) {
    display: none;
  }
`;

const MenuItem = styled(Link)<{ $isActive: boolean }>`
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: 1.75rem;
  text-transform: uppercase;
  padding: 0.5rem 1.4rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  background-color: ${({ theme, $isActive }) => ($isActive ? theme.accent : 'transparent')};
  color: ${({ theme, $isActive }) => ($isActive ? theme.primary : theme.white)};
  border: 3px solid ${({ theme, $isActive }) => ($isActive ? theme.secondary : 'transparent')};
  transform: ${({ $isActive }) => ($isActive ? 'rotate(-2deg)' : 'none')};
  text-decoration: none;
  transition: transform 0.1s ease, background-color 0.1s ease, color 0.1s ease;

  &:hover {
    background-color: ${({ theme }) => theme.secondary};
    color: ${({ theme }) => theme.primary};
    border-color: ${({ theme }) => theme.white};
    transform: rotate(2deg);
  }
`;
