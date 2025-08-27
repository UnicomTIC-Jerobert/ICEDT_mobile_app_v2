import React, { useEffect, useRef } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Platform, Dimensions } from 'react-native';
import { SIZES, AppColors, FONTS } from '../../../constants';
import { FlashcardContent } from '../../../types/activityContentTypes';
import { Audio } from 'expo-av';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { REACT_APP_MEDIA_URL } from '@env';

interface FlashcardProps {
    content: FlashcardContent;
}

const Flashcard: React.FC<FlashcardProps> = ({ content }) => {
    const soundObject = useRef<Audio.Sound | null>(null);

    const playAudio = async () => {
        if (!soundObject.current) {
            console.warn("Audio not yet loaded or not available.");
            return;
        }

        try {
            await soundObject.current.replayAsync();
        } catch (error) {
            console.error('Audio playback failed:', error);
        }
    };

    useEffect(() => {
        const preloadMedia = async () => {
            if (!content) return;

            // Preload image
            if (content.imageUrl) {
                Image.prefetch(`${REACT_APP_MEDIA_URL}/${content.imageUrl}`);
            }

            // Preload audio and store the sound object
            if (content.audioUrl) {
                try {
                    if (soundObject.current) {
                        await soundObject.current.unloadAsync();
                    }
                    const { sound } = await Audio.Sound.createAsync(
                        { uri: `${REACT_APP_MEDIA_URL}/${content.audioUrl}` },
                        { shouldPlay: false }
                    );
                    soundObject.current = sound;
                    
                    if (Platform.OS !== 'ios') {
                        await sound.playAsync();
                    }
                } catch (error) {
                    console.error('Audio preloading failed:', error);
                }
            }
        };

        preloadMedia();

        return () => {
            if (soundObject.current) {
                soundObject.current.unloadAsync();
            }
        };
    }, [content]);

    if (!content) {
        return <Text style={styles.errorText}>No flashcard content to display.</Text>;
    }

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <View style={styles.imageContainer}>
                    <Image
                        source={{ uri: `${REACT_APP_MEDIA_URL}/${content.imageUrl}` }}
                        style={styles.cardImage}
                        // Change resizeMode to 'contain' to prevent cropping
                        resizeMode="contain"
                    />
                </View>
                <View style={styles.cardContent}>
                    <View style={styles.wordAndAudio}>
                        <Text style={styles.wordText}>{content.word}</Text>
                        {content.audioUrl && (
                            <TouchableOpacity onPress={playAudio} style={styles.audioButton}>
                                <Icon name="volume-up" size={40} color={AppColors.primaryGreen} />
                            </TouchableOpacity>
                        )}
                    </View>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: SIZES.padding,
        backgroundColor: AppColors.lightYellow,
    },
    errorText: {
        ...FONTS.body1,
        color: 'red',
        textAlign: 'center',
    },
    title: {
        ...FONTS.h2,
        color: AppColors.textDark,
        marginBottom: SIZES.padding,
        textAlign: 'center',
    },
    card: {
        width: '120%',
        aspectRatio: 1,
        backgroundColor: AppColors.white,
        borderRadius: SIZES.radius * 2,
        overflow: 'hidden',
        ...Platform.select({
            ios: {
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.25,
                shadowRadius: 5.46,
            },
            android: {
                elevation: 10,
            },
        }),
        // Ensure child containers are arranged in a column
        flexDirection: 'column',
    },
    imageContainer: {
        // Use flex to ensure this container takes up a flexible amount of space
        flex: 3, 
        justifyContent: 'center',
        alignItems: 'center',
        padding: SIZES.padding,
    },
    cardImage: {
        width: '100%',
        height: '100%', // Take up the full height of its container
    },
    cardContent: {
        // Use flex to ensure this container takes up a flexible amount of space
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: SIZES.padding,
    },
    wordAndAudio: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    wordText: {
        ...FONTS.h1,
        color: AppColors.textDark,
        marginRight: SIZES.base,
    },
    audioButton: {
        padding: SIZES.base,
    },
});

export default Flashcard;