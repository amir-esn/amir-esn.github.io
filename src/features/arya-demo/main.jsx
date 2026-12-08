import '@fontsource-variable/vazirmatn';
import { createRoot } from 'react-dom/client';
import DemoApp from './DemoApp.jsx';
import '../../styles/base.css';
import './demo.css';

createRoot(document.getElementById('root')).render(<DemoApp />);
