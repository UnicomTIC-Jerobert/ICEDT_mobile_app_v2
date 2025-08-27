import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    Text,
    Image,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    SafeAreaView,
    FlatList,
    Dimensions,
} from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { SIZES, AppColors, FONTS } from '../constants';
import { RootStackParamList } from '../types/navigation';

const { width } = Dimensions.get('window');
const SLIDER_WIDTH = width - SIZES.padding * 2; // Full width minus horizontal padding

// 1. Define the Banner type
interface Banner {
    image: any; // Using `any` for local images as their type can be complex
}

const banners: Banner[] = [
    {
        image: require('../../assets/images/banner1.png'),
    },
    {
        image: require('../../assets/images/banner2.png'),
    },
];

const HomeScreen: React.FC = () => {
    const userName = "பயனர்";
    const navigation = useNavigation<NavigationProp<RootStackParamList, 'Home'>>();
    const [activeIndex, setActiveIndex] = useState(0);
    const flatListRef = useRef<FlatList<Banner>>(null); // Specify the type for the ref

    // Auto-scrolling logic
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prevIndex) => {
                const nextIndex = (prevIndex + 1) % banners.length;
                flatListRef.current?.scrollToIndex({
                    index: nextIndex,
                    animated: true,
                });
                return nextIndex;
            });
        }, 5000); // Change banner every 5 seconds

        return () => clearInterval(interval);
    }, [banners.length]);

    const handleNavigate = () => {
        navigation.navigate('Levels');
    };

    const renderBannerItem = ({ item }: { item: Banner }) => ( // Add explicit type annotation
        <View style={styles.bannerContainer}>
            <Image
                source={item.image}
                style={styles.bannerImage}
            />
        </View>
    );

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <View style={styles.container}>
                    {/* Hero Section with greeting */}
                    <View style={styles.headerBlock}>
                        <Text style={styles.greetingText}>
                            வணக்கம் {userName}!
                        </Text>
                    </View>

                    {/* Auto-Sliding Banner */}
                    <FlatList<Banner> // Correct the generic type to your new `Banner` type
                        ref={flatListRef}
                        data={banners}
                        renderItem={renderBannerItem}
                        keyExtractor={(item, index) => index.toString()} // 2. Use the index as the key
                        horizontal
                        pagingEnabled
                        showsHorizontalScrollIndicator={false}
                        style={styles.bannerSlider}
                        onScrollToIndexFailed={info => {
                            // Workaround for `scrollToIndex` bug on Android
                            const wait = new Promise(resolve => setTimeout(resolve, 500));
                            wait.then(() => {
                                flatListRef.current?.scrollToIndex({ index: info.index, animated: true });
                            });
                        }}
                    />

                    {/* Simplified Info Card or Text Block */}
                    <View style={styles.infoCard}>
                        <Text style={styles.infoHeading}>
                            தமிழ்மொழி
                        </Text>
                        <Text style={styles.infoBody}>
                            தமிழ்மொழியை ஆர்வத்துடன் கற்கும் மாணவர்களின் புலன்மொழித்திறன்களை வளப்படுத்தும் நோக்குடன் அனைத்துலகத் தமிழர் கல்வி மேம்பாட்டுப் பேரவையால் உருவாக்கப்பட்டது.
                        </Text>
                    </View>

                    {/* Button with a strong call-to-action */}
                    <TouchableOpacity
                        style={styles.navigateButton}
                        onPress={handleNavigate}
                    >
                        <Text style={styles.buttonText}>
                            பதிவிறக்கம் செய்யப்பட்ட பாடநூல்கள்
                        </Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: AppColors.lightGreen,
    },
    scrollContainer: {
        flexGrow: 1,
        paddingTop: SIZES.padding,
    },
    container: {
        alignItems: 'center',
        paddingHorizontal: SIZES.padding,
        paddingBottom: SIZES.padding * 2,
    },
    headerBlock: {
        width: '100%',
        paddingVertical: SIZES.padding * 1.5,
    },
    greetingText: {
        ...FONTS.h1,
        color: AppColors.textDark,
        textAlign: 'center',
        lineHeight: FONTS.h1.fontSize * 1.2,
    },
    // Banner styles
    bannerSlider: {
        height: 200, // Fixed height for the banner
        width: '100%',
        borderRadius: SIZES.radius * 2,
        marginBottom: SIZES.padding * 2,
        overflow: 'hidden', // Ensures the image respects the border radius
    },
    bannerContainer: {
        width: SLIDER_WIDTH,
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    bannerImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
        borderRadius: SIZES.radius * 2,
    },
    infoCard: {
        backgroundColor: AppColors.white,
        borderRadius: SIZES.radius * 2,
        padding: SIZES.padding,
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        marginBottom: SIZES.padding * 2,
        shadowColor: AppColors.textDark,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 5,
    },
    infoHeading: {
        ...FONTS.h2,
        color: AppColors.textDark,
        textAlign: 'center',
        marginBottom: SIZES.base,
    },
    infoBody: {
        ...FONTS.body1,
        color: AppColors.textMedium,
        textAlign: 'center',
        marginBottom: SIZES.padding,
        lineHeight: FONTS.body1.fontSize * 1.5,
    },
    navigateButton: {
        backgroundColor: AppColors.primaryGreen,
        width: '100%',
        paddingVertical: SIZES.base * 2,
        paddingHorizontal: SIZES.padding,
        borderRadius: SIZES.radius,
    },
    buttonText: {
        ...FONTS.h3,
        color: AppColors.white,
        textAlign: 'center',
    },
});

export default HomeScreen;