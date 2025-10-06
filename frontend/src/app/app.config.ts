import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
<<<<<<< HEAD
import { provideHttpClient } from '@angular/common/http'; // 👈 لازم هذا

=======
import { provideHttpClient } from '@angular/common/http'; // ✅ استيراد HttpClient
>>>>>>> origin/register-fetch-api
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
<<<<<<< HEAD
    provideHttpClient() 
  ]
=======
    provideHttpClient(), // ✅ هذا هو الذي يحل المشكلة
  ],
>>>>>>> origin/register-fetch-api
};
