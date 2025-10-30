import { HomePage } from '@/pages/HomePage';
import { Container } from '@/shared/ui/Container';
import { Header } from '@/widgets/Header';

import styles from './RootLayout.module.scss';

export const RootLayout = () => {
    return (
        <Container>
            <Header />

            <main className={styles.wrapper}>
                <HomePage />
            </main>
        </Container>
    );
};
