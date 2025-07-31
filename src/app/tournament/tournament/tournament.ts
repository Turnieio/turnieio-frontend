import {Component, OnInit} from '@angular/core';
import {TournamentService} from '../../services/tournament-service';
import {Scoreboard} from '../scoreboard/scoreboard';
import {TournamentModel} from '../../models/tournament.model';
import {Store} from '@ngrx/store';
import {
    selectAllTournaments,
    selectBoulders,
    selectPlayers,
    selectSelectedTournamentId
} from '../../store/tournament.selector';
import {loadTournaments, selectTournament} from '../../store/tournament.actions';
import {AsyncPipe} from '@angular/common';
import {Observable} from 'rxjs';

@Component({
    selector: 'app-tournament',
    imports: [
        Scoreboard,
        AsyncPipe
    ],
    templateUrl: './tournament.html',
    standalone: true,
    styleUrl: './tournament.css'
})
export class Tournament implements OnInit {
    tournaments$: Observable<TournamentModel[]>
    // tournamentId$ = this.store.select(selectSelectedTournamentId)
    // playersState$ = this.store.select(selectPlayers)
    // bouldersState$ = this.store.select(selectBoulders)

    constructor(
        private tournamentService: TournamentService,
        private store: Store
    ) {
        this.tournaments$ = this.store.select(selectAllTournaments)
    }

    ngOnInit() {
        // this.tournamentService.fetchTournaments()
        //     .subscribe(tournaments => this.tournaments = tournaments)
        this.store.dispatch(loadTournaments())
    }


    selectRoom(tournament: TournamentModel) {
        // this.tournamentId = tournament.name
        // this.playersState = tournament.players
        // this.bouldersState = tournament.boulders
        this.store.dispatch(selectTournament({ tournamentId: tournament.name }))
    }
}
