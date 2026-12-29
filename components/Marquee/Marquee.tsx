import styled, { keyframes } from 'styled-components';

const tickerItems = [
  'VERMINTIDE',
  'ISRAELI DEATHGRIND',
  'VIRUS PEDIGREE',
  'ASHAMED OF MY SPECIES',
  'MEANINGLESS CONVULSIONS',
  'BLAST BEATS & FILTH',
];

export default function Marquee() {
  const repeated = [0, 1, 2, 3].flatMap((copy) =>
    tickerItems.map((text, itemIndex) => ({
      id: `${copy}-${text}`,
      text,
      alt: (copy * tickerItems.length + itemIndex) % 2 === 1,
    })),
  );

  return (
    <MarqueeBar aria-hidden="true">
      <Track>
        {repeated.map(({ id, text, alt }) => (
          <Item key={id} $alt={alt}>
            <Separator>✦</Separator>
            <span>{text}</span>
          </Item>
        ))}
      </Track>
    </MarqueeBar>
  );
}

const scroll = keyframes`
  0% {
    transform: translateX(0%);
  }
  100% {
    transform: translateX(-50%);
  }
`;

const MarqueeBar = styled.div`
  width: 100%;
  overflow: hidden;
  background-color: ${({ theme }) => theme.primary};
  border-top: 4px solid ${({ theme }) => theme.accent};
  border-bottom: 4px solid ${({ theme }) => theme.primary};
  padding: 10px 0;
  white-space: nowrap;
  user-select: none;
`;

const Track = styled.div`
  display: inline-flex;
  align-items: center;
  animation: ${scroll} 26s linear infinite;

  &:hover {
    animation-play-state: paused;
  }
`;

const Item = styled.span<{ $alt: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 14px;
  margin-right: 28px;
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${({ theme, $alt }) => ($alt ? theme.secondary : theme.accent)};
`;

const Separator = styled.span`
  color: ${({ theme }) => theme.white};
`;
