import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';

import { FavouritesService } from '../services/favourites';

@Component({
  selector: 'app-favourites',
  templateUrl: './favourites.page.html',
  styleUrls: ['./favourites.page.scss'],
  standalone: true,
  imports: [
    RouterLink,
    IonButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonItem,
    IonLabel,
    
    IonTitle,
    IonToolbar
  ]
})
export class FavouritesPage implements OnInit {

  favourites: any[] = [];

  imageBaseUrl = 'https://image.tmdb.org/t/p/w200';

  constructor(private favouritesService: FavouritesService) { }

  ngOnInit() {
    this.loadFavourites();
  }

  ionViewWillEnter() {
    this.loadFavourites();
  }

  loadFavourites() {
    this.favourites = this.favouritesService.getFavourites();
  }
}