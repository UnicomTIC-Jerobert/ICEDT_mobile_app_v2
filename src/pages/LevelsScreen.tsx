import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    ActivityIndicator,
    Dimensions,
} from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getLevels, Level } from '../api/services/levels';
import LevelCard from '../components/LevelCard';
import { AppColors, SIZES, FONTS } from '../constants';
import { RootStackParamList } from '../types/navigation';

const { width } = Dimensions.get('window');
const numColumns = 2;
const cardMargin = SIZES.base; // Smaller, more controlled margin for the grid

const LevelsScreen: React.FC = () => {
    const [levels, setLevels] = useState<Level[]>([]);
    const [loading, setLoading] = useState(true);
    const navigation = useNavigation<NavigationProp<RootStackParamList>>();
    const insets = useSafeAreaInsets(); // Get safe area insets

    useEffect(() => {
        const fetchLevels = async () => {
            const fetchedLevels = await getLevels();
            setLevels(fetchedLevels);
            setLoading(false);
        };
        fetchLevels();
    }, []);

    const handleLevelPress = (levelId: number) => {
        navigation.navigate('Lessons', { levelId });
    };

    if (loading) {
        return (
            <View style={[styles.centered, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
                <ActivityIndicator size="large" color={AppColors.primaryGreen} />
            </View>
        );
    }

    return (
        <View style={styles.outerContainer}>
            <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
                <Text style={styles.headerTitle}>
                    பதிவிறக்கம் செய்யப்பட்ட பாடநூல்கள்
                </Text>

                <FlatList<Level>
                    data={levels}
                    keyExtractor={(item) => item.levelId.toString()}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.listContainer}
                    numColumns={numColumns}
                    columnWrapperStyle={styles.columnWrapper}
                    renderItem={({ item }) => (
                        <View style={styles.cardContainer}>
                            <LevelCard
                                level={item}
                                onPress={() => handleLevelPress(item.levelId)}
                            />
                        </View>
                    )}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    outerContainer: {
        flex: 1,
        backgroundColor: AppColors.lightGreen, // Background color for the whole screen
    },
    container: {
        flex: 1,
        backgroundColor: AppColors.white, // A distinct background for the content area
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
        paddingHorizontal: SIZES.padding - cardMargin,
        paddingBottom: SIZES.padding,
    },
    cardContainer: {
        width: (width - (SIZES.padding * 2) + (cardMargin * 2)) / numColumns - (cardMargin * 2), // Adjusts card width for margin
        margin: cardMargin,
        flex: 1,
    },
    columnWrapper: {
        justifyContent: 'space-between',
    }
});

export default LevelsScreen;