import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity,Platform, Dimensions } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { SIZES, AppColors, FONTS } from '../../../constants';
import { Equation } from '../../../types/activityContentTypes'; // The type for a SINGLE equation

// The type for a single equation component
interface EquationProps {
    content: Equation;
}

const Equations: React.FC<EquationProps> = ({ content }) => {
    const [userAnswer, setUserAnswer] = useState<string | null>(null);
    const [isAnswered, setIsAnswered] = useState<boolean>(false);

    if (!content) {
        return <Text style={styles.errorText}>Invalid exercise content.</Text>;
    }

    const handleOptionClick = (option: string) => {
        if (isAnswered) return;
        setUserAnswer(option);
        setIsAnswered(true);
    };

    const handleReset = () => {
        setUserAnswer(null);
        setIsAnswered(false);
    };

    const isCorrect = userAnswer === content.correctAnswer;

    return (
        <View style={styles.container}>
            {/* Top section: Instructions */}
            <Text style={styles.instructionText}>
                சரியான விடையைத் தெரிவு செய்க
            </Text>

            {/* Middle section: The Equation Card */}
            <View style={[
                styles.equationCard,
                isAnswered && (isCorrect ? styles.correctCard : styles.incorrectCard)
            ]}>
                <View style={styles.equationDisplay}>
                    <Text style={styles.operandText}>{content.leftOperand}</Text>
                    <Text style={styles.operatorText}>+</Text>
                    <Text style={styles.operandText}>{content.rightOperand}</Text>
                    <Text style={styles.operatorText}>=</Text>
                    <View style={styles.answerBox}>
                        <Text style={[
                            styles.answerText,
                            isAnswered ? (isCorrect ? styles.correctAnswerText : styles.incorrectAnswerText) : {}
                        ]}>
                            {userAnswer || '?'}
                        </Text>
                    </View>
                    {isAnswered && (isCorrect ? (
                        <Icon name="check-circle" size={40} color={AppColors.correctGreen} />
                    ) : (
                        <Icon name="cancel" size={40} color={AppColors.incorrectRed} />
                    ))}
                </View>
            </View>

            {/* Bottom section: Answer Options */}
            <View style={styles.optionsContainer}>
                {content.options.map((option, index) => (
                    <TouchableOpacity
                        key={index}
                        onPress={() => handleOptionClick(option)}
                        disabled={isAnswered}
                        style={[
                            styles.optionChip,
                            isAnswered && styles.disabledChip
                        ]}
                    >
                        <Text style={styles.optionText}>{option}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* "Try Again" Button */}
            {isAnswered && (
                <TouchableOpacity onPress={handleReset} style={styles.resetButton}>
                    <Icon name="replay" size={24} color={AppColors.buttonGreen} />
                    <Text style={styles.resetButtonText}>மீண்டும் முயற்சி</Text>
                </TouchableOpacity>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        padding: SIZES.padding,
        backgroundColor: AppColors.lightYellow,
    },
    errorText: {
        ...FONTS.body1,
        color: 'red',
        textAlign: 'center',
    },
    instructionText: {
        ...FONTS.h4,
        color: AppColors.textDark,
        marginBottom: SIZES.padding * 2,
        textAlign: 'center',
    },
    equationCard: {
        width: '100%',
        backgroundColor: AppColors.white,
        padding: SIZES.padding * 2,
        borderRadius: SIZES.radius,
        marginBottom: SIZES.padding * 2,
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
    correctCard: {
        backgroundColor: AppColors.correctLightGreen,
    },
    incorrectCard: {
        backgroundColor: AppColors.incorrectLightRed,
    },
    equationDisplay: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        flexWrap: 'wrap',
    },
    operandText: {
        ...FONTS.h1,
        color: AppColors.textDark,
        marginHorizontal: SIZES.base,
    },
    operatorText: {
        ...FONTS.h1,
        color: AppColors.textDark,
        marginHorizontal: SIZES.base,
    },
    answerBox: {
        width: 60,
        height: 60,
        borderWidth: 2,
        borderColor: AppColors.textMedium,
        borderRadius: SIZES.radius,
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: SIZES.base,
    },
    answerText: {
        ...FONTS.h1,
        color: AppColors.textDark,
    },
    correctAnswerText: {
        color: AppColors.correctGreen,
    },
    incorrectAnswerText: {
        color: AppColors.incorrectRed,
    },
    optionsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: SIZES.base, // Not supported yet. Use padding/margin on children.
    },
    optionChip: {
        backgroundColor: AppColors.primaryGreen,
        borderRadius: SIZES.radius * 2,
        paddingVertical: SIZES.padding,
        paddingHorizontal: SIZES.padding * 2,
        margin: SIZES.base / 2,
    },
    disabledChip: {
        backgroundColor: AppColors.textMedium,
    },
    optionText: {
        ...FONTS.h2,
        color: AppColors.white,
    },
    resetButton: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: SIZES.padding * 2,
        padding: SIZES.base,
        borderRadius: SIZES.radius,
        borderWidth: 1,
        borderColor: AppColors.buttonGreen,
    },
    resetButtonText: {
        ...FONTS.body1,
        color: AppColors.buttonGreen,
        marginLeft: SIZES.base,
    },
});

export default Equations;