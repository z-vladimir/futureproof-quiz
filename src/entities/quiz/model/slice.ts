import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import quizQuestions from './questions.json';
import type { Answer, Question } from './types';

export interface QuizState {
    questions: Question[];
    answers: Answer[];
    isFinished: boolean;
    email: string;
}

const initialState: QuizState = {
    questions: quizQuestions,
    answers: [],
    isFinished: false,
    email: '',
};

const quizSlice = createSlice({
    name: '@@quiz',
    initialState,
    reducers: {
        setEmail: (state, action: PayloadAction<string>) => {
            state.email = action.payload;
            state.isFinished = true;
        },
        setAnswer: (state, action: PayloadAction<Answer>) => {
            state.answers.push(action.payload);
        },
        setIsFinished: (state, action: PayloadAction<boolean>) => {
            state.isFinished = action.payload;
        },
    },
});

export const { setAnswer, setIsFinished, setEmail } = quizSlice.actions;
export const quizReducer = quizSlice.reducer;
