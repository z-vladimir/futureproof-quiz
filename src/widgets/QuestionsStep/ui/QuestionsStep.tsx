import {
    type Answer,
    selectQuizCurrentQuestion,
    setAnswer,
} from '@/entities/quiz';
import { useAppDispatch, useAppSelector } from '@/shared/lib/store';
import { AnimationWrapper } from '@/shared/ui/AnimationWrapper';
import { Radio } from '@/shared/ui/Radio';
import { Section } from '@/shared/ui/Section';
import { Title } from '@/shared/ui/Title';

import styles from './QuestionsStep.module.scss';

export const QuestionsStep = () => {
    const dispatch = useAppDispatch();

    const selectAnswer = (answer: Answer) => {
        dispatch(setAnswer(answer));
    };

    const question = useAppSelector(selectQuizCurrentQuestion);

    return (
        <AnimationWrapper key={question?.id}>
            <Section>
                <Title title={question.question} />
                <form className={styles.answers}>
                    {question.answers.map((answer) => (
                        <Radio
                            key={answer.id}
                            name="question"
                            value={answer.id}
                            label={answer.title}
                            onChange={() => selectAnswer(answer)}
                        />
                    ))}
                </form>
            </Section>
        </AnimationWrapper>
    );
};
