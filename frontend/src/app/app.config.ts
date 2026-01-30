import { ApplicationConfig, InjectionToken, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideState, provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';

import { routes } from './app.routes';
import { loadTokenFromLocalStorageEffect, loginEffect } from './store/auth/auth.effects';
import { errorInterceptor } from './interceptors/error-interceptor';
import { jwtInterceptor } from './interceptors/jwt-interceptor'; // if you have JWT
import { registerEffect } from './store/register/register.effect';
import { registerFeatures } from './store/register/register.features';
import { authFeatures } from './store/auth/auth.features';
import { productFeatures } from './store/product/product.features';
import { productEffect } from './store/product/product.effect';

export const API_URL = new InjectionToken<string>('API_URL');

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideStore(),
    provideState(registerFeatures),
    provideState(authFeatures),
    provideState(productFeatures),
    provideEffects({ loginEffect, loadTokenFromLocalStorageEffect, registerEffect, productEffect }),
    provideRouter(routes),
    provideClientHydration(withEventReplay()),

    // ✅ Register functional interceptors here
    provideHttpClient(
      withFetch(),
      withInterceptors([jwtInterceptor, errorInterceptor]) // jwt first, error second
    ),

    {
      provide: API_URL,
      useValue: 'http://localhost:4000'
    }
  ]
};

