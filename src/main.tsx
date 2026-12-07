import {createRoot,hydrateRoot} from 'react-dom/client';
import App from './App';
import './index.css';
const root=document.getElementById('root')!;
const initialLang=location.pathname.replace(/\/$/,'')==='/en'?'en':'pt';
const app=<App initialLang={initialLang}/>;
if(root.hasChildNodes())hydrateRoot(root,app);else createRoot(root).render(app);
