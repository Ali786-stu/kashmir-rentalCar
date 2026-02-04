import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import GalleryPage from './pages/GalleryPage';
import FloatingFab from './components/layout/FloatingFab';
import Snowfall from 'react-snowfall';

function App() {
    return (
        <Router>
            <Layout>
                <div className="fixed inset-0 pointer-events-none z-50">
                    <Snowfall
                        snowflakeCount={50}
                        style={{
                            position: 'fixed',
                            width: '100vw',
                            height: '100vh',
                        }}
                    />
                </div>

                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/gallery" element={<GalleryPage />} />
                </Routes>

                <FloatingFab />
            </Layout>
        </Router>
    );
}

export default App;
