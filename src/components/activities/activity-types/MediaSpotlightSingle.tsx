import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Platform } from 'react-native';
import { SIZES, AppColors, FONTS } from '../../../constants';
import { Audio } from 'expo-av';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { MediaSpotlightSingleContent } from '../../../types/activityContentTypes';
import { REACT_APP_MEDIA_URL } from '@env';

// Reusable component for highlighting a letter in a word
const HighlightedWord: React.FC<{ word: string; letter: string }> = ({ word, letter }) => {
    const parts = word.split(new RegExp(`(${letter})`, 'gi'));
    return (
        <Text style={styles.highlightedWordText}>
            {parts.map((part, index) =>
                part.toLowerCase() === letter.toLowerCase() ? (
                    <Text key={index} style={styles.highlightedLetter}>
                        {part}
                    </Text>
                ) : (
                    <Text key={index}>{part}</Text>
                )
            )}
        </Text>
    );
};

interface MediaSpotlightProps {
    content: MediaSpotlightSingleContent;
}

const MediaSpotlightSingle: React.FC<MediaSpotlightProps> = ({ content }) => {
    const soundObject = useRef<Audio.Sound | null>(null);

    // Function to load and play audio, now triggered by user interaction
    const playAudio = async () => {
        if (!content?.item?.audioUrl) return;

        try {
            if (soundObject.current) {
                await soundObject.current.unloadAsync();
            }
            const { sound } = await Audio.Sound.createAsync(
                { uri: `${REACT_APP_MEDIA_URL}/${content.item.audioUrl}` },
                { shouldPlay: true }
            );
            soundObject.current = sound;
            await sound.playAsync();
        } catch (error) {
            console.error('Audio playback failed:', error);
        }
    };

    // Auto-play audio when the content changes
    useEffect(() => {
        // We can't auto-play on iOS unless a user gesture initiated it
        if (Platform.OS !== 'ios') {
            const timer = setTimeout(() => {
                playAudio();
            }, 500); // 500ms delay to ensure the component is fully mounted

            return () => clearTimeout(timer);
        } else {
            console.log("Audio won't auto-play on iOS due to platform restrictions.");
        }

        return () => {
            if (soundObject.current) {
                soundObject.current.unloadAsync();
            }
        };
    }, [content]);

    // Cleanup: Unload sound when the component unmounts
    useEffect(() => {
        return () => {
            if (soundObject.current) {
                soundObject.current.unloadAsync();
            }
        };
    }, []);

    if (!content || !content.item) {
        return <Text style={styles.errorText}>Invalid MediaSpotlight content.</Text>;
    }

    return (
        <View style={styles.container}>
            {/* The main card container with all elements */}
            <View style={styles.card}>
                {/* Spotlight Letter - Now part of the card's vertical flow */}
                <View style={styles.spotlightLetterContainer}>
                    <Text style={styles.spotlightLetter}>{content.spotlightLetter}</Text>
                </View>

                <View style={styles.imageContainer}>
                    <Image
                        source={{ uri: `${REACT_APP_MEDIA_URL}/${content.item.imageUrl}` }}
                        style={styles.cardImage}
                        resizeMode="contain"
                    />
                </View>

                {/* Word and Audio Button at the bottom, centered as a row */}
                <View style={styles.bottomContent}>
                    <HighlightedWord word={content.item.text} letter={content.spotlightLetter} />
                    {content.item.audioUrl && (
                        <TouchableOpacity
                            onPress={playAudio}
                            style={styles.audioButton}
                        >
                            <Icon name="volume-up" size={32} color={AppColors.primaryGreen} />
                        </TouchableOpacity>
                    )}
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: AppColors.lightYellow,
    },
    errorText: {
        ...FONTS.body1,
        color: AppColors.buttonRed,
        textAlign: 'center',
    },
    card: {
        width: '100%',
        backgroundColor: AppColors.white,
        borderRadius: SIZES.radius * 2,
        padding: SIZES.padding * 1.5,
        alignItems: 'center', // Center all children horizontally
        ...Platform.select({
            ios: {
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 6 },
                shadowOpacity: 0.25,
                shadowRadius: 8,
            },
            android: {
                elevation: 12,
            },
        }),
    },
    spotlightLetterContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: AppColors.primaryGreen,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SIZES.padding,
        ...Platform.select({
            ios: {
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.2,
                shadowRadius: 5,
            },
            android: {
                elevation: 8,
            },
        }),
    },
    spotlightLetter: {
        ...FONTS.h1,
        color: AppColors.white,
        fontSize: 50,
        fontWeight: 'bold',
        lineHeight: 100,
        textAlignVertical: 'center',
    },
    imageContainer: {
        width: '100%',
        aspectRatio: 1,
        marginBottom: SIZES.padding,
        alignItems: 'center',
        justifyContent: 'center',
    },
    cardImage: {
        width: '100%',
        height: '100%',
    },
    bottomContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
    },
    highlightedWordText: {
        ...FONTS.h2,
        color: AppColors.textDark,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    highlightedLetter: {
        color: AppColors.primaryGreen,
    },
    audioButton: {
        marginLeft: SIZES.base * 2,
        padding: SIZES.base / 2,
    },
});

export default MediaSpotlightSingle;