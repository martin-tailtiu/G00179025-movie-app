import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TmdbService {

  private apiKey = '01cba5464fdec5bf06913974d995f7a0';
  private baseUrl = 'https://api.themoviedb.org/3';

  constructor(private http: HttpClient) { }

  getTrendingMovies() {
    return this.http.get<any>(
      `${this.baseUrl}/trending/movie/day?api_key=${this.apiKey}`
    );
  }

  searchMovies(searchText: string) {
    return this.http.get<any>(
      `${this.baseUrl}/search/movie?query=${searchText}&api_key=${this.apiKey}`
    );
  }

  getMovieCredits(movieId: number) {
    return this.http.get<any>(
      `${this.baseUrl}/movie/${movieId}/credits?api_key=${this.apiKey}`
    );
  }

  getPersonDetails(personId: number) {
    return this.http.get<any>(
      `${this.baseUrl}/person/${personId}?api_key=${this.apiKey}`
    );
  }

  getPersonMovieCredits(personId: number) {
    return this.http.get<any>(
      `${this.baseUrl}/person/${personId}/movie_credits?api_key=${this.apiKey}`
    );
  }
}