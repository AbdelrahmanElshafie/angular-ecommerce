import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';
import { SearchQuery, SearchResult, SearchSuggestion } from '../../models';

/**
 * Repository interface for search operations
 * Implementations: MockSearchRepository, FirebaseSearchRepository
 */
export interface SearchRepository {
  search(query: SearchQuery): Observable<SearchResult>;

  getSuggestions(query: string, limit?: number): Observable<SearchSuggestion[]>;

  getPopularSearches(limit?: number): Observable<string[]>;

  getRecentSearches(userId?: string, limit?: number): Observable<string[]>;

  saveSearch(query: string, userId?: string): Observable<void>;
}

export const SEARCH_REPOSITORY = new InjectionToken<SearchRepository>(
  'SearchRepository',
  {
    providedIn: 'root',
    factory: () => {
      throw new Error(
        'SearchRepository not provided! Make sure to configure the repository in app.config.ts'
      );
    },
  }
);
