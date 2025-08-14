/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

const tintColorLight = '#3F8B3C';
const tintColorDark = '#3F8B3C';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#FFFFFF',
    tint: tintColorLight,
    icon: '#6E7680',
    tabIconDefault: '#6E7680',
    tabIconSelected: tintColorLight,
    primary: '#3F8B3C',
    secondary: '#6BBF59',
    lightGreen: '#EAF6EA',
    location: '#E53935',
    cardBackground: '#FFFFFF',
    chipBg: '#EFE9B3',
    chipBorder: '#C8C072',
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
    primary: '#6BBF59',
    secondary: '#8AD07B',
    lightGreen: '#234D23',
    location: '#EF5350',
    cardBackground: '#1C1E1F',
    chipBg: '#3A3A2A',
    chipBorder: '#5A5A3A',
  },
};
