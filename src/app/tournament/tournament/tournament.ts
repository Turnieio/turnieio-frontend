import {Component, OnInit} from '@angular/core';
import {TournamentService} from '../../services/tournament-service';
import {Scoreboard} from '../scoreboard/scoreboard';
import {TournamentModel} from '../../models/tournament.model';
import {Store} from '@ngrx/store';
import {
    selectAllTournaments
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

    constructor(
        private tournamentService: TournamentService,
        private store: Store
    ) {
        this.tournaments$ = this.store.select(selectAllTournaments)
    }

    ngOnInit() {
        this.store.dispatch(loadTournaments())
    }

    selectRoom(tournament: TournamentModel) {
        this.store.dispatch(selectTournament({ tournamentId: tournament.name }))
    }
}
