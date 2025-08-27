import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    ActivityIndicator,
    SafeAreaView, // Import SafeAreaView
} from 'react-native';
import { getLessonsByLevel, Lesson } from '../api/services/lessons';
import { useRoute, useNavigation, NavigationProp } from '@react-navigation/native';
import LessonItem from '../components/LessonItem';
import { AppColors, SIZES, FONTS } from '../constants';
import { RootStackParamList } from '../types/navigation';

type LessonsRouteParams = {
    levelId: number;
};

const LessonsScreen: React.FC = () => {
    const [lessons, setLessons] = useState<Lesson[]>([]);
    const [loading, setLoading] = useState(true);
    const route = useRoute();
    const { levelId } = route.params as LessonsRouteParams;
    const navigation = useNavigation<NavigationProp<RootStackParamList>>();

    useEffect(() => {
        const fetchLessons = async () => {
            setLoading(true);
            const fetchedLessons = await getLessonsByLevel(levelId);
            setLessons(fetchedLessons);
            setLoading(false);
        };

        if (levelId) {
            fetchLessons();
        }
    }, [levelId]);

    const handleLessonPress = (lessonId: number) => {
        navigation.navigate('Activities', { lessonId });
    };

    if (loading) {
        return (
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.centered}>
                    <ActivityIndicator size="large" color={AppColors.primaryGreen} />
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <Text style={styles.headerTitle}>
                    உள்ளடக்கம்
                </Text>
                <FlatList<Lesson>
                    data={lessons}
                    renderItem={({ item }) => (
                        <LessonItem lesson={item} onPress={() => handleLessonPress(item.lessonId)} />
                    )}
                    showsVerticalScrollIndicator={false}
                    keyExtractor={(item) => item.lessonId.toString()}
                    contentContainerStyle={styles.listContainer}
                />
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: AppColors.lightGreen, // A light background for the whole screen
    },
    container: {
        flex: 1,
        backgroundColor: AppColors.white, // The main content area is white
        borderTopLeftRadius: SIZES.radius * 2,
        borderTopRightRadius: SIZES.radius * 2,
        // Elevation for depth
        shadowColor: AppColors.textDark,
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 5,
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: AppColors.lightGreen,
    },
    headerTitle: {
        ...FONTS.h2,
        color: AppColors.textDark,
        textAlign: 'center',
        marginTop: SIZES.padding * 1.5,
        marginBottom: SIZES.padding,
    },
    listContainer: {
        paddingHorizontal: SIZES.padding,
        paddingBottom: SIZES.padding,
    },
});

export default LessonsScreen;