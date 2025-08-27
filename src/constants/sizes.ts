import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const SIZES = {
  // Global sizes
  base: 8,
  font: 14,
  radius: 12,
  padding: 24,

  // Font sizes
  h1: 30,
  h2: 24,
  h3: 18,
  h4: 12,
  body1: 16,
  body2: 14,

  // App dimensions
  width,
  height,
};