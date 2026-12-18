import { Component, inject, computed, signal } from '@angular/core';

import {
  FormField,
  form,
  required,
  minLength,
  min,
  max
} from '@angular/forms/signals';
import { CricketPlayerService } from '../Services/cricket-player-service';
import { ICricketPlayer } from '../Interfaces/ICricketPlayer';

@Component({
  imports: [FormField],
  selector: 'cricket-player-management',
  styleUrl: './cricket-player-management.css',
  templateUrl: './cricket-player-management.html',
})
export class CricketPlayerManagement {

  private playerService = inject(CricketPlayerService);

  // Player form model
  playerModel = signal({
    playerName: '',
    country: '',
    role: '',
    battingStyle: '',
    totalRuns: 0,
    totalWickets: 0,
    jerseyNumber: 1
  });

  // Signal Form
  playerForm = form(this.playerModel, path => {

    required(path.playerName, {
      message: 'Player name is required'
    });

    minLength(path.playerName, 3, {
      message: 'Name must contain at least 3 characters'
    });

    required(path.country, {
      message: 'Country is required'
    });

    required(path.role, {
      message: 'Please select player role'
    });

    required(path.battingStyle, {
      message: 'Please select batting style'
    });

    required(path.totalRuns, {
      message: 'Total runs are required'
    });

    min(path.totalRuns, 0, {
      message: 'Runs cannot be negative'
    });

    required(path.totalWickets, {
      message: 'Total wickets are required'
    });

    min(path.totalWickets, 0, {
      message: 'Wickets cannot be negative'
    });

    required(path.jerseyNumber, {
      message: 'Jersey number is required'
    });

    min(path.jerseyNumber, 1, {
      message: 'Minimum jersey number is 1'
    });

    max(path.jerseyNumber, 99, {
      message: 'Maximum jersey number is 99'
    });

  });

  // Readonly player collection
  players = this.playerService.players;

  // Search
  searchText = signal('');

  // Country filter
  selectedCountry = signal('');

  // Get unique countries
  countries = computed(() => [
    ...new Set(this.players().map(p => p.country))
  ]);

  // Search and filter players
  filteredPlayers = computed(() => {

    return this.players().filter(player => {

      const matchesName =
        player.playerName.toLowerCase()
          .includes(this.searchText().toLowerCase());

      const matchesCountry =
        !this.selectedCountry() ||
        player.country === this.selectedCountry();

      return matchesName && matchesCountry;

    });

  });

  // Total players
  totalPlayers = computed(() => this.players().length);

  // Combined total runs
  totalRuns = computed(() =>
    this.players().reduce(
      (total, player) => total + player.totalRuns,
      0
    )
  );

  // Add player
  addPlayer(): void {

    if (this.playerForm().invalid()) {
      return;
    }

    const data = this.playerModel();

    // Prevent duplicate jersey numbers
    const duplicate = this.players().some(
      p => p.jerseyNumber === data.jerseyNumber
    );

    if (duplicate) {
      alert('Jersey number already exists!');
      return;
    }

    const player: ICricketPlayer = {

      playerId: Date.now(),

      ...data

    };

    this.playerService.addPlayer(player);

    alert('Player registered successfully!');

    // Reset form
    this.playerModel.set({

      playerName: '',
      country: '',
      role: '',
      battingStyle: '',
      totalRuns: 0,
      totalWickets: 0,
      jerseyNumber: 1

    });

  }

  // Delete player
  deletePlayer(playerId: number): void {

    if (confirm('Are you sure you want to delete this player?')) {

      this.playerService.deletePlayerById(playerId);

    }

  }

}