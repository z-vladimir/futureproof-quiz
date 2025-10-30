import { createSelector } from '@reduxjs/toolkit';

import type { RootState } from '@/shared/lib/store';

export const selectQuiz = (state: RootState) => state.quiz;

export const selectQuizQuestions = createSelector(
    selectQuiz,
    (quiz) => quiz.questions,
);

export const selectQuizAnswers = createSelector(selectQuiz, (quiz) => {
    return quiz.answers;
});

export const selectQuizEmail = createSelector(selectQuiz, (quiz) => {
    return quiz.email;
});

export const selectQuizIsFinished = createSelector(selectQuiz, (quiz) => {
    return quiz.isFinished;
});

export const selectQuizProgress = createSelector(selectQuiz, (quiz) => {
    return Math.floor((quiz.answers.length / quiz.questions.length) * 100);
});

export const selectHasAllQuizAnswers = createSelector(selectQuiz, (quiz) => {
    return quiz.answers.length === quiz.questions.length;
});

export const selectQuizCurrentQuestion = createSelector(selectQuiz, (quiz) => {
    const order =
        quiz.answers.length < quiz.questions.length
            ? quiz.answers.length
            : quiz.questions.length - 1;

    return quiz.questions[order];
});
