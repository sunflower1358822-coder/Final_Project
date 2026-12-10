
import './bootstrap';
import React from 'react';
import { createRoot } from 'react-dom/client';
import { createInertiaApp } from '@inertiajs/react';

import "../css/app.css";

// Bootstrap
import "../../node_modules/boostrap/dist/css/boostrap.min.css";
import "../../node_modules/boostrap/dist/js/boostrap.bundle.min.js";

// Slick Carousel
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
// boostrap icon
import "bootstrap-icons/font/bootstrap-icons.min.css";
const pages = import.meta.glob('./Pages/**/*.jsx');

createInertiaApp({
    resolve: (name) => {
        const pagePath = `./Pages/${name}.jsx`;
        const page = pages[pagePath];

        if (!page) {
            console.error("Available pages:", Object.keys(pages));
            throw new Error(`Page component not found: ${pagePath}`);
        }

        return page();
    },

    setup({ el, App, props }) {
        createRoot(el).render(
            <React.StrictMode>
                <App {...props} />
            </React.StrictMode>
        );
    },
});
