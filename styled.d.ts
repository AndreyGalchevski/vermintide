import 'styled-components';

declare module 'styled-components' {
  export interface VermintideTheme {
    primary: string;
    secondary: string;
    accent: string;
    acidYellow: string;
    hotPinkDark: string;
    white: string;
    mobile: string;
    small: string;
    borderRadius: string;
    borderWidth: string;
    shadow: string;
    shadowAccent: string;
    fontDisplay: string;
    fontBody: string;
  }

  export interface DefaultTheme extends VermintideTheme {}
}
