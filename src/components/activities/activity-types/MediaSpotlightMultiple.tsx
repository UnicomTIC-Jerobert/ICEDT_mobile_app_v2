import React, { useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, FlatList, Dimensions, Platform } from 'react-native';
import { SIZES, AppColors, FONTS } from '../../../constants';
import { Audio } from 'expo-av';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { MediaSpotlightMultipleContent } from '../../../types/activityContentTypes';

const { width } = Dimensions.get('window');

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

interface MediaSpotlightMultipleProps {
    content: MediaSpotlightMultipleContent;
}

const MediaSpotlightMultiple: React.FC<MediaSpotlightMultipleProps> = ({ content }) => {
    const soundObject = useRef<Audio.Sound | null>(null);

    const playAudio = async (audioUrl?: string) => {
        if (!audioUrl) return;

        try {
            if (soundObject.current) {
                await soundObject.current.unloadAsync();
            }
            const { sound } = await Audio.Sound.createAsync(
                { uri: `${REACT_APP_MEDIA_URL}/${audioUrl}` }
            );
            soundObject.current = sound;
            await sound.playAsync();
        } catch (error) {
            console.error('Audio playback failed:', error);
        }
    };

    if (!content || !content.items) {
        return <Text style={styles.errorText}>No vocabulary content to display.</Text>;
    }

    return (
        <View style={styles.container}>
            {/* <Text style={styles.title}>{content.title}</Text> */}

            {/* Spotlight Letter */}
            <View style={styles.spotlightLetterContainer}>
                <Text style={styles.spotlightLetter}>{content.spotlightLetter}</Text>
            </View>

            {/* Single-column list of all word cards */}
            <FlatList
                data={content.items}
                keyExtractor={(_, index) => `item-${index}`}
                // Removed numColumns to make it a single-column list
                // scrollEnabled={false}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.listContainer}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <View style={styles.imageContainer}>
                            <Image
                                source={{ uri: `${REACT_APP_MEDIA_URL}/${item.imageUrl}` }}
                                style={styles.cardImage}
                                resizeMode="contain"
                            />
                        </View>
                        <View style={styles.cardContent}>
                            <View style={styles.wordAndAudio}>
                                <HighlightedWord word={item.text} letter={content.spotlightLetter} />
                                {item.audioUrl && (
                                    <TouchableOpacity
                                        onPress={() => playAudio(item.audioUrl)}
                                        style={styles.audioButton}
                                    >
                                        <Icon name="volume-up" size={24} color={AppColors.primaryGreen} />
                                    </TouchableOpacity>
                                )}
                            </View>
                        </View>
                    </View>
                )}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        padding: SIZES.padding,
        backgroundColor: AppColors.lightGreen,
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
    spotlightLetterContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: AppColors.incorrectRed,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SIZES.padding * 2,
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
        fontWeight: 'bold',
        fontSize: 50,
        lineHeight: 100,
        textAlignVertical: 'center',
    },
    listContainer: {
        // Aligns all list items in a single column
        alignItems: 'center',
        paddingHorizontal: SIZES.base,
    },
    card: {
        width: width * 0.8, // Make the card wider for the single-column view
        aspectRatio: 1.1,
        backgroundColor: AppColors.white,
        borderRadius: SIZES.radius,
        overflow: 'hidden',
        alignItems: 'center',
        marginBottom: SIZES.padding, // Add spacing between cards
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
    imageContainer: {
        flex: 1,
        width: '100%',
        height: undefined,
    },
    cardImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'contain',
    },
    cardContent: {
        padding: SIZES.base,
    },
    wordAndAudio: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    highlightedWordText: {
        ...FONTS.body1,
        color: AppColors.textDark,
        fontWeight: 'bold',
    },
    highlightedLetter: {
        color: AppColors.primaryGreen,
    },
    audioButton: {
        padding: SIZES.base,
        marginLeft: SIZES.base,
    },
});

export default MediaSpotlightMultiple;