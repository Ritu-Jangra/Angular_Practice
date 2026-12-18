import { Service,Signal,
  signal,
  WritableSignal } from '@angular/core';
import { ICricketPlayer } from '../Interfaces/ICricketPlayer';

@Service()
export class CricketPlayerService {

  private _players: WritableSignal<ICricketPlayer[]> = signal([]);

  public players: Signal<ICricketPlayer[]> =
    this._players.asReadonly();

  addPlayer(player: ICricketPlayer): void {

    this._players.update(players => [
      ...players,
      player
    ]);

  }

  getAllPlayers(): ICricketPlayer[] {

    return this._players();

  }

  deletePlayerById(playerId: number): void {

    this._players.update(players =>
      players.filter(player =>
        player.playerId !== playerId
      )
    );

  }

}