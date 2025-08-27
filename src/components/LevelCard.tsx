import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { AppColors, FONTS, SIZES } from '../constants';
import { Level } from '../api/services/levels';

interface LevelCardProps {
  level: Level;
  onPress: () => void;
}

const LevelCard: React.FC<LevelCardProps> = ({ level, onPress }) => {
  const imageSource = level.coverImageUrl
    ? { uri: level.coverImageUrl }
    : require('../../assets/images/book-placeholder.png');


  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      <View style={styles.imageContainer}>
        <Image
          source={imageSource}
          style={styles.coverImage}
          resizeMode="cover"
        />
      </View>
      <View style={styles.titleContainer}>
        <Text style={styles.title} numberOfLines={2}>
          {level.levelName}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: AppColors.white,
    borderRadius: SIZES.radius,
    // --- THIS IS THE KEY CHANGE ---
    // We give the card a fixed width and height to show multiple cards on screen.
    width: 160,
    height: 200, // A good aspect ratio for a book cover
    // ----------------------------
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
    overflow: 'hidden',
    padding: SIZES.base,
    // We will add margins in the LevelsScreen, not here.
  },
  imageContainer: {
    flex: 2, // Give more space to the image
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  titleContainer: {
    flex: 1, // Less space for the title
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SIZES.base,
    backgroundColor: AppColors.white,
  },
  title: {
    ...FONTS.body2, // Using a smaller font for smaller cards
    fontWeight: 'bold',
    color: AppColors.textDark,
    textAlign: 'center',
  },
});

export default LevelCard;