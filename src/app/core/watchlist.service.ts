import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class WatchlistService {
  private list: any[] = [];

  constructor() {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('watchlist');
      this.list = saved ? JSON.parse(saved) : [];
    }
  }

  getAll() {
    return this.list;
  }

  add(movie: any) {
    if (!this.list.find(m => m.id === movie.id)) {
      this.list.push(movie);
      this.save();
    }
  }

  remove(id: number) {
    this.list = this.list.filter(m => m.id !== id);
    this.save();
  }

  isInWatchlist(id: number) {
    return this.list.some(m => m.id === id);
  }

  private save() {
    if (typeof window !== 'undefined') {
      localStorage.setItem('watchlist', JSON.stringify(this.list));
    }
  }
}
