import React, { useState, useEffect, useMemo } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity, ScrollView, SafeAreaView, Dimensions, Platform } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppColors, SIZES, FONTS } from '../constants';
import ActivityRenderer from '../components/ActivityRenderer';
import { RootStackParamList, RootStackNavigationProp } from '../types/navigation';
import Icon from 'react-native-vector-icons/MaterialIcons';

// ... (other imports and type definitions)

const ActivityPlayerScreen: React.FC = () => {
    const route = useRoute();
    const navigation = useNavigation<RootStackNavigationProp>();
    const { activityId } = route.params as { activityId: number; };
    const insets = useSafeAreaInsets();

    const [activity, setActivity] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);

    const getSingleActivity = async (id: number) => {
        try {
            const response = await fetch(`http://13.51.194.17/api/activities/${id}`);
            const data = await response.json();
            return data.result;
        } catch (error) {
            console.error('Failed to fetch single activity:', error);
            return null;
        }
    };

    useEffect(() => {
        const fetchActivity = async () => {
            const fetchedActivity = await getSingleActivity(activityId);
            setActivity(fetchedActivity);
            setIsLoading(false);
        };
        fetchActivity();
    }, [activityId]);

    const exercises = useMemo(() => {
        if (!activity?.contentJson) return [];
        try {
            const parsedContent = JSON.parse(activity.contentJson);
            return Array.isArray(parsedContent) ? parsedContent : [parsedContent];
        } catch {
            return [{ error: "Invalid Activity JSON format." }];
        }
    }, [activity?.contentJson]);

    const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);

    const isActivityPaginated = exercises.length > 1;
    const currentExerciseData = exercises[currentExerciseIndex] || {};

    const goToNextExercise = () => setCurrentExerciseIndex(prev => Math.min(prev + 1, exercises.length - 1));
    const goToPrevExercise = () => setCurrentExerciseIndex(prev => Math.max(prev - 1, 0));

    if (isLoading) {
        return (
            <SafeAreaView style={styles.fullscreenContainer}>
                <View style={styles.centeredContainer}>
                    <ActivityIndicator size="large" color={AppColors.primaryGreen} />
                </View>
            </SafeAreaView>
        );
    }

    if (!activity) {
        return (
            <SafeAreaView style={styles.fullscreenContainer}>
                <View style={styles.centeredContainer}>
                    <Text style={styles.errorText}>Could not load activity.</Text>
                </View>
            </SafeAreaView>
        );
    }

    // Define heights for spacing
    const headerHeight = insets.top + (SIZES.padding * 2);
    const footerHeight = insets.bottom + (SIZES.padding * 3);

    return (
        <SafeAreaView style={styles.fullscreenContainer}>
            {/* Header - Positioned at the top */}
            <View style={[styles.header, { top: insets.top }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerButton}>
                    <Icon name="arrow-back" size={24} color={AppColors.textDark} />
                </TouchableOpacity>
                <View style={styles.headerTitleContainer}>
                    <Text style={styles.title}>{activity?.title}</Text>
                </View>
                <TouchableOpacity onPress={() => navigation.popToTop()} style={styles.headerButton}>
                    <Icon name="close" size={24} color={AppColors.textDark} />
                </TouchableOpacity>
            </View>

            {/* Main Content Area - Scrollable with dynamic padding */}
            <View
                style={[
                    styles.contentScrollContainer,
                    { paddingTop: headerHeight, paddingBottom: isActivityPaginated ? footerHeight : SIZES.padding }
                ]}
            >
                <ActivityRenderer
                    activityTypeId={activity.activityTypeId}
                    content={currentExerciseData}
                />
            </View>


            {/* Sticky Footer for Pagination Controls */}
            {isActivityPaginated && (
                <View style={[styles.paginationControls, { bottom: insets.bottom }]}>
                    <TouchableOpacity
                        onPress={goToPrevExercise}
                        disabled={currentExerciseIndex === 0}
                        style={[
                            styles.paginationButton,
                            currentExerciseIndex === 0 ? styles.disabledButton : styles.primaryButton,
                        ]}
                    >
                        <Icon
                            name="chevron-left"
                            size={36}
                            color={currentExerciseIndex === 0 ? AppColors.textMedium : AppColors.white}
                        />
                    </TouchableOpacity>

                    <Text style={styles.paginationText}> {currentExerciseIndex + 1} / {exercises.length}</Text>

                    <TouchableOpacity
                        onPress={goToNextExercise}
                        disabled={currentExerciseIndex >= exercises.length - 1}
                        style={[
                            styles.paginationButton,
                            currentExerciseIndex >= exercises.length - 1 ? styles.disabledButton : styles.primaryButton,
                        ]}
                    >
                        <Icon
                            name="chevron-right"
                            size={36}
                            color={currentExerciseIndex >= exercises.length - 1 ? AppColors.textMedium : AppColors.white}
                        />
                    </TouchableOpacity>
                </View>
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    fullscreenContainer: {
        flex: 1,
        backgroundColor: AppColors.lightYellow,
    },
    centeredContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: AppColors.lightYellow,
    },
    errorText: {
        ...FONTS.body1,
        color: AppColors.buttonRed,
        textAlign: 'center',
    },
    header: {
        position: 'absolute',
        left: 0,
        right: 0,
        zIndex: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: SIZES.padding,
        paddingVertical: SIZES.base,
    },
    headerButton: {
        padding: SIZES.base,
    },
    headerTitleContainer: {
        flex: 1,
        alignItems: 'center',
    },
    title: {
        ...FONTS.h2,
        color: AppColors.textDark,
        textAlign: 'center',
    },
    paginationText: {
        ...FONTS.h2,
        color: AppColors.textDark,
        textAlign: 'center',
        fontWeight: 'bold', // Added bold for prominence
        marginHorizontal: SIZES.base, // Added horizontal margin
    },
    contentScrollContainer: {
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: SIZES.padding,
    },
    paginationControls: {
        position: 'absolute',
        left: 0,
        right: 0,
        zIndex: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: SIZES.padding,
        paddingVertical: SIZES.padding * 1.5,
    },
    paginationButton: {
        // Corrected size and borderRadius for a perfect circle
        width: 60,
        height: 60,
        borderRadius: 30,
        alignItems: 'center',
        justifyContent: 'center',
    },
    primaryButton: {
        backgroundColor: AppColors.primaryGreen,
        // Adding a subtle shadow for better UI depth
        ...Platform.select({
            ios: {
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.25,
                shadowRadius: 3.84,
            },
            android: {
                elevation: 5,
            },
        }),
    },
    disabledButton: {
        backgroundColor: AppColors.lightGray,
        // Shadow is not needed on disabled buttons
    },
});

export default ActivityPlayerScreen;