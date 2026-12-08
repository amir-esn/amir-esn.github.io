import '@fontsource-variable/vazirmatn';
import '@fontsource-variable/inter';
import { createRoot } from 'react-dom/client';
import App from './app/App.jsx';
import './styles/base.css';
import './styles/site.css';

createRoot(document.getElementById('root')).render(<App />);
