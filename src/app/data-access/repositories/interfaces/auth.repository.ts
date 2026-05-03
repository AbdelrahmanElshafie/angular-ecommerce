import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthCredentials, AuthResponse, SignUpData, User } from '../../models';

/**
 * Repository interface for authentication operations
 * Implementations: MockAuthRepository, FirebaseAuthRepository
 */
export interface AuthRepository {
  signIn(credentials: AuthCredentials): Observable<AuthResponse>;

  signUp(data: SignUpData): Observable<AuthResponse>;

  signOut(): Observable<void>;

  getCurrentUser(): Observable<User | null>;

  updateProfile(userId: string, data: Partial<User>): Observable<User>;

  /**
   * OAuth sign-in (Google, Facebook, etc.)
   * TODO: Implement in Firebase adapter
   */
  signInWithProvider(provider: 'google' | 'facebook'): Observable<AuthResponse>;

  resetPassword(email: string): Observable<void>;
}

export const AUTH_REPOSITORY = new InjectionToken<AuthRepository>(
  'AuthRepository',
  {
    providedIn: 'root',
    factory: () => {
      throw new Error(
        'AuthRepository not provided! Make sure to configure the repository in app.config.ts'
      );
    },
  }
);
