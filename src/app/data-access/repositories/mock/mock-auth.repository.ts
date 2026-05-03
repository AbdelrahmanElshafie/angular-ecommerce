import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { AuthRepository } from '../interfaces/auth.repository';
import {
  AuthCredentials,
  AuthResponse,
  SignUpData,
  User,
} from '../../models';

/**
 * Mock implementation of AuthRepository
 * Uses localStorage to simulate authentication
 */
@Injectable()
export class MockAuthRepository implements AuthRepository {
  private readonly USER_STORAGE_KEY = 'araak_user';
  private readonly TOKEN_STORAGE_KEY = 'araak_token';
  private readonly USERS_DB_KEY = 'araak_users_db';

  /**
   * Sign in with email and password
   */
  signIn(credentials: AuthCredentials): Observable<AuthResponse> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        // Get users database from localStorage
        const usersDb = this.getUsersDatabase();

        // Find user by email
        const user = usersDb.find((u) => u.email === credentials.email);

        if (!user) {
          throw new Error('Invalid email or password');
        }

        // In a real app, we'd verify the password hash
        // For mock, we'll check if password matches email prefix
        const expectedPassword = credentials.email.split('@')[0];
        if (credentials.password !== expectedPassword && credentials.password !== 'password') {
          throw new Error('Invalid email or password');
        }

        // Generate token
        const token = this.generateToken();
        const refreshToken = this.generateToken();

        // Save user and token to localStorage
        localStorage.setItem(this.USER_STORAGE_KEY, JSON.stringify(user));
        localStorage.setItem(this.TOKEN_STORAGE_KEY, token);

        return {
          user,
          token,
          refreshToken,
        };
      })
    );
  }

  /**
   * Sign up new user
   */
  signUp(data: SignUpData): Observable<AuthResponse> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        if (!data.acceptTerms) {
          throw new Error('You must accept the terms and conditions');
        }

        // Get users database
        const usersDb = this.getUsersDatabase();

        // Check if email already exists
        if (usersDb.some((u) => u.email === data.email)) {
          throw new Error('Email already registered');
        }

        // Create new user
        const now = new Date();
        const newUser: User = {
          id: this.generateId(),
          email: data.email,
          firstName: data.firstName,
          lastName: data.lastName,
          addresses: [],
          wishlist: [],
          preferences: {
            language: 'en',
            currency: 'USD',
            theme: 'system',
            notifications: {
              email: true,
              push: true,
              sms: false,
            },
          },
          dates: {
            createdAt: now,
            updatedAt: now,
          },
        };

        // Save to database
        usersDb.push(newUser);
        this.saveUsersDatabase(usersDb);

        // Generate tokens
        const token = this.generateToken();
        const refreshToken = this.generateToken();

        // Save user and token to localStorage
        localStorage.setItem(this.USER_STORAGE_KEY, JSON.stringify(newUser));
        localStorage.setItem(this.TOKEN_STORAGE_KEY, token);

        return {
          user: newUser,
          token,
          refreshToken,
        };
      })
    );
  }

  /**
   * Sign out current user
   */
  signOut(): Observable<void> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        localStorage.removeItem(this.USER_STORAGE_KEY);
        localStorage.removeItem(this.TOKEN_STORAGE_KEY);
      })
    );
  }

  /**
   * Get current authenticated user
   */
  getCurrentUser(): Observable<User | null> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        const stored = localStorage.getItem(this.USER_STORAGE_KEY);
        if (!stored) {
          return null;
        }

        const user = JSON.parse(stored);
        user.dates.createdAt = new Date(user.dates.createdAt);
        user.dates.updatedAt = new Date(user.dates.updatedAt);
        return user;
      })
    );
  }

  /**
   * Update user profile
   */
  updateProfile(userId: string, data: Partial<User>): Observable<User> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        const stored = localStorage.getItem(this.USER_STORAGE_KEY);
        if (!stored) {
          throw new Error('User not authenticated');
        }

        const user = JSON.parse(stored);
        if (user.id !== userId) {
          throw new Error('Unauthorized');
        }

        // Update user data
        const updatedUser: User = {
          ...user,
          ...data,
          id: user.id, // Prevent ID from being changed
          email: user.email, // Prevent email from being changed
          dates: {
            createdAt: new Date(user.dates.createdAt),
            updatedAt: new Date(),
          },
        };

        // Save updated user
        localStorage.setItem(this.USER_STORAGE_KEY, JSON.stringify(updatedUser));

        // Also update in users database
        const usersDb = this.getUsersDatabase();
        const index = usersDb.findIndex((u) => u.id === userId);
        if (index >= 0) {
          usersDb[index] = updatedUser;
          this.saveUsersDatabase(usersDb);
        }

        return updatedUser;
      })
    );
  }

  /**
   * Sign in with OAuth provider (Google, Facebook)
   */
  signInWithProvider(
    provider: 'google' | 'facebook'
  ): Observable<AuthResponse> {
    return of(null).pipe(
      delay(this.getRandomDelay(500, 1000)),
      map(() => {
        // Simulate OAuth flow
        // In production, this would redirect to provider and handle callback

        const mockUser: User = {
          id: this.generateId(),
          email: `${provider}user@example.com`,
          firstName: provider === 'google' ? 'Google' : 'Facebook',
          lastName: 'User',
          avatar: `https://ui-avatars.com/api/?name=${provider}+User`,
          addresses: [],
          wishlist: [],
          preferences: {
            language: 'en',
            currency: 'USD',
            theme: 'system',
            notifications: {
              email: true,
              push: true,
              sms: false,
            },
          },
          dates: {
            createdAt: new Date(),
            updatedAt: new Date(),
          },
        };

        const token = this.generateToken();
        const refreshToken = this.generateToken();

        localStorage.setItem(this.USER_STORAGE_KEY, JSON.stringify(mockUser));
        localStorage.setItem(this.TOKEN_STORAGE_KEY, token);

        return {
          user: mockUser,
          token,
          refreshToken,
        };
      })
    );
  }

  /**
   * Reset password
   */
  resetPassword(email: string): Observable<void> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        const usersDb = this.getUsersDatabase();
        const user = usersDb.find((u) => u.email === email);

        if (!user) {
          // Don't reveal if email exists or not (security best practice)
          // Just return success
          return;
        }

        // In production, this would send an email with reset link
        console.log(`Password reset email sent to ${email}`);
      })
    );
  }

  /**
   * Helper: Get users database from localStorage
   */
  private getUsersDatabase(): User[] {
    const stored = localStorage.getItem(this.USERS_DB_KEY);
    if (stored) {
      const users = JSON.parse(stored);
      return users.map((u: any) => ({
        ...u,
        dates: {
          createdAt: new Date(u.dates.createdAt),
          updatedAt: new Date(u.dates.updatedAt),
        },
      }));
    }

    // Return some default users for testing
    const defaultUsers: User[] = [
      {
        id: 'user-1',
        email: 'john@example.com',
        firstName: 'John',
        lastName: 'Doe',
        avatar: 'https://ui-avatars.com/api/?name=John+Doe',
        phone: '+1234567890',
        addresses: [
          {
            id: 'addr-1',
            type: 'both',
            firstName: 'John',
            lastName: 'Doe',
            address1: '123 Main St',
            city: 'New York',
            state: 'NY',
            postalCode: '10001',
            country: 'USA',
            phone: '+1234567890',
            isDefault: true,
          },
        ],
        defaultAddressId: 'addr-1',
        wishlist: [],
        preferences: {
          language: 'en',
          currency: 'USD',
          theme: 'light',
          notifications: {
            email: true,
            push: true,
            sms: false,
          },
        },
        dates: {
          createdAt: new Date('2024-01-01'),
          updatedAt: new Date('2024-01-01'),
        },
      },
      {
        id: 'user-2',
        email: 'jane@example.com',
        firstName: 'Jane',
        lastName: 'Smith',
        avatar: 'https://ui-avatars.com/api/?name=Jane+Smith',
        addresses: [],
        wishlist: [],
        preferences: {
          language: 'en',
          currency: 'USD',
          theme: 'dark',
          notifications: {
            email: true,
            push: false,
            sms: false,
          },
        },
        dates: {
          createdAt: new Date('2024-01-15'),
          updatedAt: new Date('2024-01-15'),
        },
      },
    ];

    this.saveUsersDatabase(defaultUsers);
    return defaultUsers;
  }

  /**
   * Helper: Save users database to localStorage
   */
  private saveUsersDatabase(users: User[]): void {
    localStorage.setItem(this.USERS_DB_KEY, JSON.stringify(users));
  }

  /**
   * Helper: Generate authentication token
   */
  private generateToken(): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let token = '';
    for (let i = 0; i < 64; i++) {
      token += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return token;
  }

  /**
   * Helper: Generate random delay
   */
  private getRandomDelay(min: number = 100, max: number = 300): number {
    return Math.floor(Math.random() * (max - min)) + min;
  }

  /**
   * Helper: Generate unique ID
   */
  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}
