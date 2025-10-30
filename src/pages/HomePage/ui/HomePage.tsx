import { selectHasAllQuizAnswers, selectQuizIsFinished } from '@/entities/quiz';
import { useAppSelector } from '@/shared/lib/store';
import { EmailStep } from '@/widgets/EmailStep';
import { QuestionsStep } from '@/widgets/QuestionsStep';
import { SuccessStep } from '@/widgets/SuccessStep';

export const HomePage = () => {
    const hasAllAnswers = useAppSelector(selectHasAllQuizAnswers);
    const isFinished = useAppSelector(selectQuizIsFinished);

    const renderStep = () => {
        if (isFinished) {
            return <SuccessStep />;
        } else if (hasAllAnswers) {
            return <EmailStep />;
        } else {
            return <QuestionsStep />;
        }
    };

    return renderStep();
};
