import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
    {
        path:'',
        redirectTo: 'products',
        pathMatch: 'full'
    },
    {
        path:'login',
        loadComponent: () => import('../app/pages/login/login').then(c => c.Login)
    },
    {
        path:'register',
        loadComponent: () => import('../app/pages/register/register').then(c => c.Register)
    },
    {
        path: '',
        loadComponent: () => import('../app/layouts/main-layout/main-layout').then(c => c.MainLayout),
        children: [
            {
                path:'products',
                loadComponent: () => import('../app/pages/products/products').then(c => c.Products)
            },
            {
                path: 'cart',
                loadComponent: () => import('../app/pages/cart/cart').then(c => c.Cart),
                canActivate:[authGuard],
            },
            {
                path:'profile',
                loadComponent: () => import('../app/pages/profile/profile').then(c => c.Profile),
                canActivate:[authGuard],
            }
        ]
    }
];
