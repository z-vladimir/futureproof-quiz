import { RootLayout } from './layouts/RootLayout';
import { StoreProvider } from './providers/StoreProvider';

function App() {
    return (
        <StoreProvider>
            <RootLayout />
        </StoreProvider>
    );
}

export default App;
