import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { movies } from '../../data/movies';
import { WatchlistService } from '../../core/watchlist.service';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './movies.html',
  styleUrl: './movies.css'
})
export class MoviesComponent {
  movies = movies;

  constructor(
    public watchlist: WatchlistService,
    public auth: AuthService
  ) {}
}
