import Link from 'next/link';
import { useRouter } from 'next/router';
import { styled } from 'styled-components';

import ExternalLinkIcon from '../icons/ExternalLinkIcon';

const merchandiseShopURL = 'https://vermintide.bandcamp.com/merch';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/sounds', label: 'Sounds' },
  { href: '/words', label: 'Words' },
  { href: '/visuals', label: 'Visuals' },
  { href: '/events', label: 'Events' },
];

export default function Navbar() {
  const router = useRouter();
  const currentPage = router.pathname.slice(1) || 'VERMINTIDE';

  return (
    <StyledNavbar>
      <BrandLink href="/">VERMINTIDE</BrandLink>

      <MobilePageName>{currentPage}</MobilePageName>

      <DesktopNav>
        {navLinks.map(({ href, label }) => {
          const isActive = router.pathname === href;
          return (
            <NavLink key={href} href={href} $isActive={isActive}>
              {label}
            </NavLink>
          );
        })}
        <ShopLink href={merchandiseShopURL} target="_blank" rel="noreferrer">
          <span>Shop</span>
          <ExternalLinkIcon fill="currentColor" width={14} height={14} />
        </ShopLink>
      </DesktopNav>
    </StyledNavbar>
  );
}

const StyledNavbar = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 50;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  height: 68px;
  width: 100%;
  padding: 0 1.25rem;
  background-color: ${({ theme }) => theme.primary};
  border-bottom: 4px solid ${({ theme }) => theme.accent};
  box-shadow: 0 4px 0 ${({ theme }) => theme.primary};

  @media (min-width: ${({ theme }) => theme.small}) {
    justify-content: space-between;
    padding: 0 2rem;
  }
`;

const BrandLink = styled(Link)`
  display: none;
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: ${({ theme }) => theme.secondary};
  text-transform: uppercase;
  text-shadow: 2px 2px 0 ${({ theme }) => theme.accent};
  transition: transform 0.12s ease;

  &:hover {
    color: ${({ theme }) => theme.accent};
    text-shadow: 2px 2px 0 ${({ theme }) => theme.secondary};
    transform: rotate(-2deg) scale(1.04);
  }

  @media (min-width: ${({ theme }) => theme.small}) {
    display: inline-block;
  }
`;

const MobilePageName = styled.span`
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: 1.35rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.accent};
  text-shadow: 2px 2px 0 ${({ theme }) => theme.secondary};

  @media (min-width: ${({ theme }) => theme.small}) {
    display: none;
  }
`;

const DesktopNav = styled.nav`
  display: none;
  align-items: center;
  gap: 0.45rem;

  @media (min-width: ${({ theme }) => theme.small}) {
    display: flex;
  }
`;

const NavLink = styled(Link)<{ $isActive: boolean }>`
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 0.4rem 0.85rem;
  border: 2px solid ${({ theme, $isActive }) => ($isActive ? theme.accent : 'transparent')};
  background-color: ${({ theme, $isActive }) => ($isActive ? theme.accent : 'transparent')};
  color: ${({ theme, $isActive }) => ($isActive ? theme.primary : theme.white)};
  transform: ${({ $isActive }) => ($isActive ? 'rotate(-2deg)' : 'none')};
  transition: transform 0.1s ease, background-color 0.1s ease, color 0.1s ease;

  &:hover {
    background-color: ${({ theme }) => theme.secondary};
    color: ${({ theme }) => theme.primary};
    border-color: ${({ theme }) => theme.white};
    transform: rotate(2deg) translateY(-1px);
  }
`;

const ShopLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 0.4rem 0.9rem;
  margin-left: 0.35rem;
  background-color: ${({ theme }) => theme.secondary};
  color: ${({ theme }) => theme.primary};
  border: 2px solid ${({ theme }) => theme.white};
  box-shadow: 3px 3px 0 ${({ theme }) => theme.accent};
  transition: transform 0.1s ease, box-shadow 0.1s ease, background-color 0.1s ease;

  &:hover {
    background-color: ${({ theme }) => theme.accent};
    transform: translate(-2px, -2px) rotate(-2deg);
    box-shadow: 5px 5px 0 ${({ theme }) => theme.secondary};
  }
`;
