import { useState } from 'react';

import { setEmail } from '@/entities/quiz';
import { EMAIL_PATTERN } from '@/shared/lib/constants';
import { useAppDispatch } from '@/shared/lib/store';
import { AnimationWrapper } from '@/shared/ui/AnimationWrapper';
import { Button } from '@/shared/ui/Button';
import { Input } from '@/shared/ui/Input';
import { Section } from '@/shared/ui/Section';
import { Title } from '@/shared/ui/Title';

import styles from './EmailStep.module.scss';

export const EmailStep = () => {
    const dispatch = useAppDispatch();
    const [userEmail, setUserEmail] = useState('');
    const [error, setError] = useState('');
    const [isValid, setIsValid] = useState(false);

    const storeEmail = () => {
        dispatch(setEmail(userEmail));
    };

    const changeEmail = (value: string) => {
        setError('');
        setIsValid(false);
        setUserEmail(value);

        if (!value) return setError('Email is required');

        if (!EMAIL_PATTERN.test(value)) {
            return setError('Invalid email address');
        }

        setIsValid(true);
    };

    return (
        <AnimationWrapper>
            <Section>
                <Title title="Enter your email" />

                <div className={styles.form}>
                    <Input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        errorMessage={error}
                        onChange={changeEmail}
                    />

                    <Button
                        title="Confirm"
                        type="button"
                        onClick={storeEmail}
                        disabled={!isValid}
                    />
                </div>
            </Section>
        </AnimationWrapper>
    );
};
