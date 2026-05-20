import { Routes } from '@angular/router';

export const routes: Routes = [

    // DEFAULT
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },

    // AUTH
    {
        path: 'login',

        loadComponent: () =>
            import('./features/auth/login/login')
                .then(m => m.Login)
    },

    {
        path: 'signup',

        loadComponent: () =>
            import('./features/auth/signup/signup')
                .then(m => m.Signup)
    },

    // MAIN LAYOUT
    {
        path: '',

        loadComponent: () =>
            import('./layout/main-layout/main-layout')
                .then(m => m.MainLayout),

        children: [

            // DASHBOARD
            {
                path: 'dashboard',

                loadComponent: () =>
                    import('./features/dashboard/dashboard/dashboard')
                        .then(m => m.Dashboard)
            },

            // PRODUCTS
            {
                path: 'products',

                loadComponent: () =>
                    import('./features/products/product-list/product-list')
                        .then(m => m.ProductList)
            },

            // CREATE PRODUCT
            {
                path: 'products/create',

                loadComponent: () =>
                    import('./features/products/product-form/product-form')
                        .then(m => m.ProductForm)
            },

            // EDIT PRODUCT
            {
                path: 'products/edit/:id',

                loadComponent: () =>
                    import('./features/products/product-form/product-form')
                        .then(m => m.ProductForm)
            },

            // SETTINGS
            {
                path: 'settings',

                loadComponent: () =>
                    import('./features/settings/settings/settings')
                        .then(m => m.Settings)
            }

        ]
    },

    // WILDCARD
    {
        path: '**',
        redirectTo: 'login'
    }
];
