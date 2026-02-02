import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { MoviesComponent } from './pages/movies/movies';
import { MovieDetailComponent } from './pages/movie-detail/movie-detail';
import { CategoryComponent } from './pages/category/category';
import { WatchlistComponent } from './pages/watchlist/watchlist';


import { LoginComponent } from './pages/login/login';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'movies', component: MoviesComponent },
  { path: 'movie/:id', component: MovieDetailComponent },
  { path: 'category/:name', component: CategoryComponent },
  { path: 'watchlist', component: WatchlistComponent },
  { path: 'login', component: LoginComponent }
];
