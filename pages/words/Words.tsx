import { useRouter } from 'next/router';
import { useState } from 'react';
import Select, { type Options, type SingleValue, type StylesConfig } from 'react-select';
import { styled } from 'styled-components';

import {
  Card,
  Container,
  Head,
  MainSection,
  Marquee,
  MasonryBrick,
  MasonryLayout,
  PageBanner,
} from '../../components';
import { albums } from '../../data';
import type { AlbumName } from '../../data/albums';
import theme from '../../utils/theme';

export interface AlbumOption {
  value: AlbumName;
  label: AlbumName;
}

const options: Options<AlbumOption> = [
  { value: 'Virus Pedigree', label: 'Virus Pedigree' },
  { value: 'Ashamed Of My Species', label: 'Ashamed Of My Species' },
  { value: 'Meaningless Convulsions', label: 'Meaningless Convulsions' },
];

export default function Words() {
  const router = useRouter();

  const [selectedAlbum, setSelectedAlbum] = useState<SingleValue<AlbumOption>>(
    options.find((it) => it.value === router.query.album) || options[0],
  );

  const handleAlbumChange = (option: AlbumOption | null) => {
    setSelectedAlbum(option);
  };

  return (
    <Container>
      <Head
        path="/words"
        pageTitle="Vermintide - Official Lyrics"
        pageDescription="Official lyrics by Vermintide"
      />
      <MainSection>
        <PageBanner title="Words" tagline="Official Lyrics" />
        <WordsWrapper>
          <SelectContainer>
            <SelectLabel htmlFor="lyrics-select">Select Album:</SelectLabel>
            <SelectBox>
              <Select<AlbumOption>
                inputId="lyrics-select"
                value={selectedAlbum}
                options={options}
                onChange={handleAlbumChange}
                styles={selectStyles}
                instanceId="lyrics-select"
              />
            </SelectBox>
          </SelectContainer>
          <MasonryLayout>
            {albums
              .find((it) => it.name === selectedAlbum?.value)
              ?.lyrics.map(({ title, content }) => (
                <MasonryBrick key={title}>
                  <LyricCard>
                    <SongTitle>{title}</SongTitle>
                    <Content>{content.trim()}</Content>
                  </LyricCard>
                </MasonryBrick>
              ))}
          </MasonryLayout>
        </WordsWrapper>
      </MainSection>
      <Marquee />
    </Container>
  );
}

const WordsWrapper = styled.div`
  width: 100%;
  max-width: 1080px;
  padding: 0 0.5rem 2rem;
`;

const SelectContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 0.65rem;
  margin-bottom: 2rem;
`;

const SelectLabel = styled.label`
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({ theme }) => theme.primary};
  background-color: ${({ theme }) => theme.white};
  padding: 0.2rem 0.7rem;
  border: 3px solid ${({ theme }) => theme.primary};
  box-shadow: 3px 3px 0 ${({ theme }) => theme.primary};
`;

const SelectBox = styled.div`
  width: min(100%, 340px);
`;

const LyricCard = styled(Card)`
  text-align: left;
  padding: 1.5rem;
`;

const SongTitle = styled.h2`
  margin: 0 0 1rem;
  padding-bottom: 0.6rem;
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: 1.45rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${({ theme }) => theme.secondary};
  border-bottom: 3px solid ${({ theme }) => theme.accent};
`;

const Content = styled.pre`
  margin: 0;
  white-space: pre-wrap;
  word-break: break-word;
  font-family: ${({ theme }) => theme.fontBody};
  font-size: 1rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.white};
`;

const selectStyles: StylesConfig<AlbumOption, false> = {
  control: (base) => ({
    ...base,
    backgroundColor: theme.primary,
    border: `4px solid ${theme.white}`,
    outline: `4px solid ${theme.primary}`,
    borderRadius: 0,
    boxShadow: `6px 6px 0 ${theme.primary}`,
    fontFamily: theme.fontDisplay,
    fontWeight: 700,
    padding: '4px 6px',
    cursor: 'pointer',
    ':hover': {
      borderColor: theme.accent,
    },
  }),
  singleValue: (base) => ({
    ...base,
    color: theme.accent,
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
  }),
  dropdownIndicator: (base) => ({
    ...base,
    color: theme.accent,
    ':hover': {
      color: theme.secondary,
    },
  }),
  indicatorSeparator: (base) => ({
    ...base,
    backgroundColor: theme.secondary,
  }),
  menu: (base) => ({
    ...base,
    backgroundColor: theme.primary,
    border: `4px solid ${theme.white}`,
    borderRadius: 0,
    boxShadow: `6px 6px 0 ${theme.primary}`,
    marginTop: 8,
  }),
  option: (base, state) => ({
    ...base,
    fontFamily: theme.fontDisplay,
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    cursor: 'pointer',
    backgroundColor: state.isSelected
      ? theme.accent
      : state.isFocused
        ? theme.secondary
        : theme.primary,
    color: state.isSelected || state.isFocused ? theme.primary : theme.white,
  }),
};
