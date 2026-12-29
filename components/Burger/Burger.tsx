import type { Dispatch, SetStateAction } from 'react';
import { styled } from 'styled-components';

import Navbar from '../Navbar';

interface Props {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
}

export default function Burger({ open, setOpen }: Props) {
  return (
    <>
      <Navbar />
      <StyledBurger $open={open} onClick={() => setOpen(!open)} aria-label="Side menu button">
        <Line $open={open} aria-hidden="true" />
        <Line $open={open} aria-hidden="true" />
        <Line $open={open} aria-hidden="true" />
      </StyledBurger>
    </>
  );
}

const StyledBurger = styled.button<{ $open: boolean }>`
  position: fixed;
  top: 12px;
  left: 14px;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
  width: 44px;
  height: 44px;
  padding: 8px;
  background: ${({ theme, $open }) => ($open ? theme.secondary : theme.accent)};
  border: 3px solid ${({ theme }) => theme.primary};
  box-shadow: 3px 3px 0 ${({ theme, $open }) => ($open ? theme.accent : theme.secondary)};
  cursor: pointer;
  z-index: 70;
  transition: transform 0.12s ease, background 0.15s ease;

  &:hover {
    transform: translate(-1px, -1px);
  }

  &:focus {
    outline: none;
  }

  @media (min-width: ${({ theme }) => theme.small}) {
    display: none;
  }
`;

const Line = styled.div<{ $open: boolean }>`
  width: 24px;
  height: 4px;
  background: ${({ theme }) => theme.primary};
  transition: all 0.2s ease;
  position: relative;
  transform-origin: center;

  &:first-child {
    transform: ${({ $open }) => ($open ? 'translateY(8px) rotate(45deg)' : 'none')};
  }

  &:nth-child(2) {
    opacity: ${({ $open }) => ($open ? '0' : '1')};
    transform: ${({ $open }) => ($open ? 'translateX(12px)' : 'none')};
  }

  &:nth-child(3) {
    transform: ${({ $open }) => ($open ? 'translateY(-8px) rotate(-45deg)' : 'none')};
  }
`;
