import type { ButtonHTMLAttributes } from 'react';

import styles from './Button.module.scss';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    title: string;
}

export const Button = ({ title, ...props }: ButtonProps) => {
    return (
        <button className={styles.button} {...props}>
            {title}
        </button>
    );
};
