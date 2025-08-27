import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    ActivityIndicator,
    TouchableOpacity,
    Platform,
    SafeAreaView, // Import SafeAreaView
} from 'react-native';
import { useRoute, useNavigation, NavigationProp } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context'; // For consistent safe areas
import { getActivitiesByLesson, Activity } from '../api/services/activities';
import { AppColors, SIZES, FONTS } from '../constants';
import { RootStackParamList } from '../types/navigation';

// Polished ActivityItem component
const ActivityItem = ({ activity, onPress }: { activity: Activity; onPress: () => void }) => (
    <TouchableOpacity onPress={onPress} style={activityStyles.itemContainer}>
        <Text style={activityStyles.itemTitle}>{activity.title}</Text>
        <Text style={activityStyles.itemType}>{activity.activityTypeName}</Text>
    </TouchableOpacity>
);

const ActivitiesScreen: React.FC = () => {
    const [activities, setActivities] = useState<Activity[]>([]);
    const [loading, setLoading] = useState(true);
    const route = useRoute();
    const navigation = useNavigation<NavigationProp<RootStackParamList>>();
    const { lessonId } = route.params as { lessonId: number; };
    const insets = useSafeAreaInsets(); // Get safe area insets

    useEffect(() => {
        const fetchActivities = async () => {
            setLoading(true);
            const fetchedActivities = await getActivitiesByLesson(lessonId);
            setActivities(fetchedActivities);
            setLoading(false);
        };

        if (lessonId) {
            fetchActivities();
        }
    }, [lessonId]);

    const handleActivityPress = (activityId: number) => {
        navigation.navigate('ActivityPlayer', { activityId });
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
            <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
                <Text style={styles.headerTitle}>
                    செயல்பாடுகள்
                </Text>
                <FlatList<Activity>
                    data={activities}
                    renderItem={({ item }) => <ActivityItem activity={item} onPress={() => handleActivityPress(item.activityId)} />}
                    keyExtractor={(item) => item.activityId.toString()}
                    contentContainerStyle={styles.listContainer}
                />
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: AppColors.lightGreen,
    },
    container: {
        flex: 1,
        backgroundColor: AppColors.white,
        borderTopLeftRadius: SIZES.radius * 2,
        borderTopRightRadius: SIZES.radius * 2,
        // Consistent elevation for depth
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

const activityStyles = StyleSheet.create({
    itemContainer: {
        backgroundColor: AppColors.white,
        padding: SIZES.padding,
        marginVertical: SIZES.base,
        borderRadius: SIZES.radius,
        // Polished elevation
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
    itemTitle: {
        ...FONTS.h3,
        color: AppColors.textDark,
    },
    itemType: {
        ...FONTS.body2,
        color: AppColors.textMedium,
        marginTop: SIZES.base / 2,
    },
});

export default ActivitiesScreen;