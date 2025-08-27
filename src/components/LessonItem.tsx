import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { SIZES, AppColors, FONTS } from '../constants';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface LessonItemProps {
  lesson: {
    lessonId: number;
    lessonName: string;
    sequenceOrder: number;
    lessonImageUrl: string | null;
  };
  onPress: () => void;
}

const LessonItem: React.FC<LessonItemProps> = ({ lesson, onPress }) => {
  const imageUrl = lesson.lessonImageUrl || 'https://via.placeholder.com/60'; // Placeholder image

  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <View style={styles.leftSection}>

        {/* <View style={styles.imageContainer}>
          <Image source={{ uri: imageUrl }} style={styles.lessonImage} />
        </View> */}
        <View style={styles.imageContainer}>
          {lesson.lessonImageUrl ? (
            <Image
              source={{ uri: lesson.lessonImageUrl }}
              style={styles.lessonImage}
              resizeMode="cover"
            />
          ) : (
            <Icon
              name="book" // You can choose any icon name like 'book', 'school', 'menu-book'
              size={60}
              color={AppColors.primaryGreen}
            />
          )}
        </View>
      </View>

      <View style={styles.middleSection}>
        <Text style={styles.lessonName}>{lesson.lessonName}</Text>
      </View>

      <View style={styles.rightSection}>
        <View style={styles.progressButton} />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    alignSelf: 'center',
    marginVertical: SIZES.base,
    borderRadius: SIZES.radius,
    backgroundColor: AppColors.white,
    padding: SIZES.padding / 2,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 3,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sequenceText: {
    ...FONTS.h3,
    color: AppColors.textDark,
    width: 30,
    textAlign: 'center',
  },
  imageContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    overflow: 'hidden',
    marginLeft: SIZES.base,
    borderWidth: 2,
    borderColor: AppColors.primaryGreen,
  },
  lessonImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  middleSection: {
    flex: 1,
    marginLeft: SIZES.padding,
  },
  lessonName: {
    ...FONTS.body1,
    color: AppColors.textDark,
  },
  rightSection: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressButton: {
    width: 25,
    height: 25,
    borderRadius: 12.5,
    borderWidth: 2,
    borderColor: AppColors.white,
    backgroundColor: AppColors.buttonGreen,
    marginLeft: SIZES.base,
  },
});

export default LessonItem;