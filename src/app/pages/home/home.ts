import { Component, NgZone, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { movies } from '../../data/movies';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent implements OnInit {
  movies = movies.slice(0, 4);
  current = 0;

  constructor(private zone: NgZone) {}

  ngOnInit() {
    this.zone.run(() => {
      setInterval(() => {
        this.current = (this.current + 1) % this.movies.length;
      }, 5000);
    });
  }
}
