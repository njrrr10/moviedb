import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { movies } from '../../data/movies';
import { WatchlistService } from '../../core/watchlist.service';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './movie-detail.html',
  styleUrl: './movie-detail.css'
})
export class MovieDetailComponent {
  movie: any;

  constructor(
    route: ActivatedRoute,
    public watchlist: WatchlistService,
    public auth: AuthService
  ) {
    const id = Number(route.snapshot.paramMap.get('id'));
    this.movie = movies.find(m => m.id === id);
  }
}
