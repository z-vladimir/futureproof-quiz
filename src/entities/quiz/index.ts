export {
    selectQuiz,
    selectQuizEmail,
    selectQuizAnswers,
    selectQuizProgress,
    selectQuizQuestions,
    selectQuizIsFinished,
    selectHasAllQuizAnswers,
    selectQuizCurrentQuestion,
} from './model/selector';
export { quizReducer, setEmail, setAnswer, setIsFinished } from './model/slice';
export type { Question, Answer } from './model/types';
