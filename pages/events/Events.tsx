import Link from 'next/link';
import { styled } from 'styled-components';

import {
  Head,
  Container,
  MainSection,
  Card,
  MasonryBrick,
  MasonryLayout,
  Marquee,
  PageBanner,
} from '../../components';
import { events } from '../../data';

const formatEventDate = (date: Date) =>
  `${date.toDateString()} • ${date.toTimeString().split(' ')[0].split(':').slice(0, 2).join(':')}`;

export default function Events() {
  return (
    <Container>
      <Head
        path="/events"
        pageTitle="Vermintide - Official Tour Dates"
        pageDescription="Official past and future events and gigs by Vermintide"
      />
      <MainSection>
        <PageBanner title="Events" tagline="Past & Future Gigs" />
        <MasonryLayout>
          {events.map(({ name, image, date, city, country, venue, fbEvent }) => (
            <MasonryBrick key={name}>
              <EventCard>
                <EventImage src={image} alt={`"${name}" event`} />
                <EventBody>
                  <EventTitle>{name}</EventTitle>
                  <DateBadge>{formatEventDate(date)}</DateBadge>
                  <LocationText>
                    {venue} — {city}, {country}
                  </LocationText>
                  {fbEvent && (
                    <EventButton href={fbEvent} target="_blank" rel="noreferrer">
                      Facebook Event ↗
                    </EventButton>
                  )}
                </EventBody>
              </EventCard>
            </MasonryBrick>
          ))}
        </MasonryLayout>
      </MainSection>
      <Marquee />
    </Container>
  );
}

const EventCard = styled(Card)`
  padding: 0;
  overflow: hidden;
  transition: transform 0.14s ease, box-shadow 0.14s ease;

  &:hover {
    transform: translate(-3px, -3px);
    box-shadow: 11px 11px 0 ${({ theme }) => theme.primary};
  }
`;

const EventImage = styled.img`
  display: block;
  width: 100%;
  border-bottom: 4px solid ${({ theme }) => theme.accent};
`;

const EventBody = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.65rem;
  padding: 1.25rem;
`;

const EventTitle = styled.h2`
  margin: 0;
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: 1.45rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: ${({ theme }) => theme.secondary};
`;

const DateBadge = styled.time`
  display: inline-block;
  padding: 0.25rem 0.75rem;
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: 0.9rem;
  font-weight: 700;
  background-color: ${({ theme }) => theme.accent};
  color: ${({ theme }) => theme.primary};
  border: 2px solid ${({ theme }) => theme.white};
`;

const LocationText = styled.p`
  margin: 0.25rem 0 0;
  font-size: 1rem;
  font-weight: 700;
  color: ${({ theme }) => theme.white};
`;

const EventButton = styled(Link)`
  margin-top: 0.5rem;
  display: inline-block;
  padding: 0.55rem 1.2rem;
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: 0.95rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  background-color: ${({ theme }) => theme.secondary};
  color: ${({ theme }) => theme.primary};
  border: 3px solid ${({ theme }) => theme.white};
  box-shadow: 4px 4px 0 ${({ theme }) => theme.accent};
  transition: transform 0.12s ease, background-color 0.12s ease;

  &:hover {
    background-color: ${({ theme }) => theme.accent};
    transform: translate(-2px, -2px) rotate(-1.5deg);
  }
`;
