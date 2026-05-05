import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FavouritesService {

  private storageKey = 'favouriteMovies';

  constructor() { }

  getFavourites(): any[] {
    const savedFavourites = localStorage.getItem(this.storageKey);

    if (savedFavourites) {
      return JSON.parse(savedFavourites);
    }

    return [];
  }

  addFavourite(movie: any) {
    const favourites = this.getFavourites();

    const alreadyFavourite = favourites.some((favouriteMovie) => {
      return favouriteMovie.id === movie.id;
    });

    if (!alreadyFavourite) {
      favourites.push(movie);
      localStorage.setItem(this.storageKey, JSON.stringify(favourites));
    }
  }

  removeFavourite(movieId: number) {
    const favourites = this.getFavourites();

    const updatedFavourites = favourites.filter((favouriteMovie) => {
      return favouriteMovie.id !== movieId;
    });

    localStorage.setItem(this.storageKey, JSON.stringify(updatedFavourites));
  }

  isFavourite(movieId: number): boolean {
    const favourites = this.getFavourites();

    return favourites.some((favouriteMovie) => {
      return favouriteMovie.id === movieId;
    });
  }
}
