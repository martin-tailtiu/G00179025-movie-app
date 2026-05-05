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
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';

import { TmdbService } from '../services/tmdb';
import { FavouritesService } from '../services/favourites';

@Component({
  selector: 'app-movie-details',
  templateUrl: './movie-details.page.html',
  styleUrls: ['./movie-details.page.scss'],
  standalone: true,
  imports: [
    RouterLink,
    IonButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonItem,
    IonLabel,
    IonList,
    IonTitle,
    IonToolbar
  ]
})
export class MovieDetailsPage implements OnInit {

  movie: any;
  cast: any[] = [];
  crew: any[] = [];
  isFavourite: boolean = false;

  imageBaseUrl = 'https://image.tmdb.org/t/p/w300';
  
  constructor(
    private tmdbService: TmdbService,
    private favouritesService: FavouritesService
  ) { }

  ngOnInit() {
    this.movie = history.state.movie;

    if (this.movie && this.movie.id) {
      this.loadMovieCredits(this.movie.id);
      this.checkFavouriteStatus();
    }
  }

  loadMovieCredits(movieId: number) {
    this.tmdbService.getMovieCredits(movieId).subscribe((data) => {
      this.cast = data.cast;
      this.crew = data.crew;
    });
  }

  checkFavouriteStatus() {
    this.isFavourite = this.favouritesService.isFavourite(this.movie.id);
  }

  addToFavourites() {
    this.favouritesService.addFavourite(this.movie);
    this.checkFavouriteStatus();
  }

  removeFromFavourites() {
    this.favouritesService.removeFavourite(this.movie.id);
    this.checkFavouriteStatus();
  }
}