import { NativeStackNavigationProp } from '@react-navigation/native-stack';
export type RootStackParamList = {
  Home: undefined; // No parameters
  Levels: undefined; // No parameters
  Lessons: { levelId: number }; // Lessons screen requires a 'levelId' number
  Activities: { lessonId: number }; // Activities screen will require a 'lessonId'
  ActivityPlayer: { activityId: number }; // We'll pass activityId from Activities to the Player
};

// Define the navigation prop type for your stack navigator
export type RootStackNavigationProp = NativeStackNavigationProp<RootStackParamList>;