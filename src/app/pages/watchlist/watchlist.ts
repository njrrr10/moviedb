import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { WatchlistService } from '../../core/watchlist.service';

@Component({
  selector: 'app-watchlist',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './watchlist.html',
  styleUrl: './watchlist.css'
})
export class WatchlistComponent {
  constructor(public watchlist: WatchlistService) {}
}
