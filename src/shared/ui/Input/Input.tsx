import { type ChangeEvent, type InputHTMLAttributes } from 'react';
import classNames from 'classnames';

import styles from './Input.module.scss';

interface InputProps
    extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
    errorMessage?: string;
    onChange?: (value: string) => void;
}

export const Input = ({
    name,
    value,
    type,
    placeholder,
    onChange,
    errorMessage,
    ...props
}: InputProps) => {
    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;

        if (onChange) {
            onChange(value);
        }
    };

    return (
        <div className={styles.wrapper}>
            <input
                type={type}
                name={name}
                value={value}
                className={classNames(styles.input, {
                    [styles.error]: errorMessage,
                })}
                placeholder={placeholder}
                onChange={handleChange}
                {...props}
            />

            {errorMessage && (
                <span className={styles.errorText}>{errorMessage}</span>
            )}
        </div>
    );
};
