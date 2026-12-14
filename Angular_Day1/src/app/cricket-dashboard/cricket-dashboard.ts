import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IPlayer } from '../Interfaces/IPlayer';
import { PlayerService } from '../Services/player-service';

@Component({
  selector: 'cricket-dashboard',
  imports: [CommonModule, FormsModule],
  templateUrl: './cricket-dashboard.html',
  styleUrl: './cricket-dashboard.css'
})
export class CricketDashboard {

  playerService = inject(PlayerService);

  // New player form object
  newPlayer: IPlayer = {
    id: 0,
    playerName: '',
    country: '',
    role: 'Batsman',
    matchesPlayed: 0,
    totalRuns: 0,
    totalWickets: 0,
    ballsFaced: 0
  };

  // Add player
  addPlayer(): void {

    if (!this.newPlayer.playerName.trim() ||
        !this.newPlayer.country.trim()) {
      return;
    }

    const player: IPlayer = {
      ...this.newPlayer,
      id: Math.max(
        0,
        ...this.playerService.players().map(p => p.id)
      ) + 1
    };

    this.playerService.addPlayer(player);

    // Reset form
    this.newPlayer = {
      id: 0,
      playerName: '',
      country: '',
      role: 'Batsman',
      matchesPlayed: 0,
      totalRuns: 0,
      totalWickets: 0,
      ballsFaced: 0
    };
  }

  // Select player
  selectPlayer(player: IPlayer): void {
    this.playerService.selectPlayer(player);
  }

  // Delete player
  deletePlayer(event: Event, id: number): void {

    event.stopPropagation();

    this.playerService.deletePlayer(id);
  }

}
