import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonSearchbar,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';

import { TmdbService } from '../services/tmdb';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    RouterLink,
    IonButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonItem,
    IonLabel,
    IonList,
    IonSearchbar,
    IonTitle,
    IonToolbar
  ],
})
export class HomePage implements OnInit {

  movies: any[] = [];
  searchText: string = '';

  imageBaseUrl = 'https://image.tmdb.org/t/p/w200';

  constructor(private tmdbService: TmdbService) { }

  ngOnInit() {
    this.loadTrendingMovies();
  }

  loadTrendingMovies() {
    this.tmdbService.getTrendingMovies().subscribe((data) => {
      this.movies = data.results;
    });
  }

  updateSearchText(event: any) {
    this.searchText = event.target.value;
  }

  searchMovies() {
    if (this.searchText.trim() === '') {
      this.loadTrendingMovies();
    } else {
      this.tmdbService.searchMovies(this.searchText).subscribe((data) => {
        this.movies = data.results;
      });
    }
  }
}