import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  console.log('AuthGuard called'); // ← اختبار: يجب أن يظهر عند محاولة الدخول
  const token = localStorage.getItem('token');

  if (!token) {
    router.navigate(['/login']);
    return false;
  }

  try {
    const payload = token.split('.')[1];
    const decoded = JSON.parse(atob(payload));
    const now = Date.now().valueOf() / 1000;
    if (decoded.exp < now) {
      localStorage.removeItem('token');
      router.navigate(['/login']);
      return false;
    }
  } catch {
    localStorage.removeItem('token');
    router.navigate(['/login']);
    return false;
  }

  return true;
};
