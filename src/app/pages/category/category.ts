import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { movies } from '../../data/movies';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './category.html',
  styleUrl: './category.css'
})
export class CategoryComponent {
  genres = [...new Set(movies.map(m => m.genre))];
  selected = '';
  movies = movies;

  select(genre: string) {
    this.selected = genre;
  }

  get filtered() {
    return this.selected
      ? this.movies.filter(m => m.genre === this.selected)
      : this.movies;
  }
}
