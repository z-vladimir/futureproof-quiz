import { selectQuizAnswers, selectQuizEmail } from '@/entities/quiz';
import { FireworksIcon } from '@/shared/assets/icons';
import { useAppSelector } from '@/shared/lib/store';
import { AnimationWrapper } from '@/shared/ui/AnimationWrapper';
import { Section } from '@/shared/ui/Section';
import { Title } from '@/shared/ui/Title';

import styles from './SuccessStep.module.scss';

export const SuccessStep = () => {
    const answers = useAppSelector(selectQuizAnswers);
    const email = useAppSelector(selectQuizEmail);

    return (
        <AnimationWrapper>
            <Section>
                <FireworksIcon width={80} height={80} className={styles.icon} />
                <Title title="You have successfully completed the quiz." />

                <div className={styles.content}>
                    <p className={styles.description}>Here are your results:</p>
                    <ul>
                        {answers.map(({ id, title }, index) => (
                            <li key={id}>
                                {index + 1}. {title}
                            </li>
                        ))}
                    </ul>
                    <p>Your email: {email}</p>
                </div>
            </Section>
        </AnimationWrapper>
    );
};
