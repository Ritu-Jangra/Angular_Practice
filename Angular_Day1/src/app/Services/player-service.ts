
import { Injectable, signal, computed, linkedSignal } from '@angular/core';
import { IPlayer } from '../Interfaces/IPlayer';

@Injectable({
  providedIn: 'root'
})
export class PlayerService {

  // 1. Signal containing an array of players
  players = signal<IPlayer[]>([
    {
      id: 1,
      playerName: 'Virat Kohli',
      country: 'India',
      role: 'Batsman',
      matchesPlayed: 292,
      totalRuns: 13848,
      totalWickets: 4,
      ballsFaced: 14800
    },
    {
      id: 2,
      playerName: 'Rohit Sharma',
      country: 'India',
      role: 'Batsman',
      matchesPlayed: 265,
      totalRuns: 10800,
      totalWickets: 9,
      ballsFaced: 11900
    },
    {
      id: 3,
      playerName: 'Jasprit Bumrah',
      country: 'India',
      role: 'Bowler',
      matchesPlayed: 89,
      totalRuns: 350,
      totalWickets: 149,
      ballsFaced: 480
    },
    {
      id: 4,
      playerName: 'Ben Stokes',
      country: 'England',
      role: 'All-rounder',
      matchesPlayed: 105,
      totalRuns: 6500,
      totalWickets: 180,
      ballsFaced: 7200
    },
    {
      id: 5,
      playerName: 'MS Dhoni',
      country: 'India',
      role: 'Wicketkeeper',
      matchesPlayed: 350,
      totalRuns: 10773,
      totalWickets: 1,
      ballsFaced: 12300
    }
  ]);

  // 2. Linked Signal for selected player
  selectedPlayer = linkedSignal<
    IPlayer[],
    IPlayer | null
  >({
    source: this.players,

    computation: (players, previous) => {

      const previousId = previous?.value?.id;

      // Check whether previously selected player still exists
      const existingPlayer = players.find(
        (player: IPlayer) => player.id === previousId
      );

      // Keep existing selection or select first available player
      return existingPlayer ?? players[0] ?? null;
    }
  });

  // 3. Linked Signal for total runs
  totalRuns = linkedSignal<number>(
    () => this.selectedPlayer()?.totalRuns ?? 0
  );

  // 4. Linked Signal for balls faced
  ballsFaced = linkedSignal<number>(
    () => this.selectedPlayer()?.ballsFaced ?? 0
  );

  // 5. Computed Signal for performance category
  performanceCategory = computed(() => {

    const runs = this.totalRuns();

    if (runs < 500) {
      return 'Beginner';
    }
    else if (runs <= 1000) {
      return 'Average';
    }
    else if (runs <= 3000) {
      return 'Good';
    }
    else {
      return 'Excellent';
    }

  });

  // 6. Computed Signal for strike rate
  strikeRate = computed(() => {

    const runs = this.totalRuns();
    const balls = this.ballsFaced();

    if (balls === 0) {
      return 0;
    }

    return (runs / balls) * 100;

  });

  // 7. Add new player
  addPlayer(newPlayer: IPlayer): void {

    this.players.update((playerList: IPlayer[]) => [
      ...playerList,
      newPlayer
    ]);

  }

  // 8. Delete player
  deletePlayer(id: number): void {

    this.players.update((playerList: IPlayer[]) =>
      playerList.filter(
        (player: IPlayer) => player.id !== id
      )
    );

  }

  // 9. Select player
  selectPlayer(player: IPlayer): void {

    this.selectedPlayer.set(player);

  }

}
