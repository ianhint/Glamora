
import '../css/app.css';
import './bootstrap';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';
import './frontend/styles/glamora.css';

const appName = import.meta.env.VITE_APP_NAME || 'Glamora';

createInertiaApp({
    title: (title) => `${title} | ${appName}`,

    resolve: (name) =>
        resolvePageComponent(
            `./frontend/pages/${name}.jsx`,
            import.meta.glob('./frontend/pages/**/*.jsx'),
        ),

    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },

    progress: {
        color: '#B76E79',
    },
});
resolve: (name) => {
    const pages = import.meta.glob([
        './frontend/pages/**/*.jsx',
        './Pages/**/*.jsx',
    ]);

    const frontendPage = `./frontend/pages/${name}.jsx`;
    const breezePage = `./Pages/${name}.jsx`;

    return resolvePageComponent(
        pages[frontendPage] ? frontendPage : breezePage,
        pages,
    );
}