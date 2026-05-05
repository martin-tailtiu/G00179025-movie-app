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

@Component({
  selector: 'app-person-details',
  templateUrl: './person-details.page.html',
  styleUrls: ['./person-details.page.scss'],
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
export class PersonDetailsPage implements OnInit {

  person: any;
  personDetails: any;
  movieCredits: any[] = [];

  imageBaseUrl = 'https://image.tmdb.org/t/p/w200';

  constructor(private tmdbService: TmdbService) { }

  ngOnInit() {
    this.person = history.state.person;

    if (this.person && this.person.id) {
      this.loadPersonDetails(this.person.id);
      this.loadPersonMovieCredits(this.person.id);
    }
  }

  loadPersonDetails(personId: number) {
    this.tmdbService.getPersonDetails(personId).subscribe((data) => {
      this.personDetails = data;
    });
  }

  loadPersonMovieCredits(personId: number) {
    this.tmdbService.getPersonMovieCredits(personId).subscribe((data) => {
      this.movieCredits = data.cast;
    });
  }
}