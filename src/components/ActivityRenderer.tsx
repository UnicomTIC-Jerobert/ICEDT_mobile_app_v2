import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AppColors, FONTS, SIZES } from '../constants';
import Flashcard from './activities/activity-types/FlashCards';
import MediaSpotlightMultiple from './activities/activity-types/MediaSpotlightMultiple';
import MediaSpotlightSingle from './activities/activity-types/MediaSpotlightSingle';
import { Equation, FlashcardContent, MediaSpotlightMultipleContent, MediaSpotlightSingleContent } from '../types/activityContentTypes';
import Equations from './activities/activity-types/Equations';


// Placeholder components for the example

interface ActivityRendererProps {
    activityTypeId: number;
    content: any; // The already-parsed JSON object or array
}

const ActivityRenderer: React.FC<ActivityRendererProps> = ({ activityTypeId, content }) => {
    // You should use the actual component imports here instead of placeholders


    switch (activityTypeId) {
        case 1:
            return <Flashcard content={content as FlashcardContent} />;
        case 2: // VocabularySpotlight
            return <MediaSpotlightMultiple content={content as MediaSpotlightMultipleContent} />;
        case 3:
            return <MediaSpotlightSingle content={content as MediaSpotlightSingleContent} />;
        case 4: // Letter Spotlight
            return <Equations content={content as Equation} />;
        default:
            return (
                <View style={styles.errorContainer}>
                    <Text style={styles.errorText}>
                        Preview for Activity Type ID #{activityTypeId} is not implemented.
                    </Text>
                </View>
            );
    }
};

const styles = StyleSheet.create({
    placeholderContainer: {
        padding: SIZES.padding,
        borderWidth: 1,
        borderColor: AppColors.textMedium,
        borderRadius: SIZES.radius,
        backgroundColor: AppColors.lightGreen,
    },
    placeholderText: {
        ...FONTS.body1,
        textAlign: 'center',
    },
    errorContainer: {
        padding: SIZES.padding,
        backgroundColor: AppColors.buttonLightPink,
        borderRadius: SIZES.radius,
    },
    errorText: {
        ...FONTS.body1,
        color: AppColors.buttonRed,
        textAlign: 'center',
    },
});

export default ActivityRenderer;