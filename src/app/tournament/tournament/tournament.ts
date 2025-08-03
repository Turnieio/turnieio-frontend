import {Component, OnDestroy, OnInit} from '@angular/core';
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
import {GroupedTournamentModel} from '../../models/groupedTournament.model';
import {map} from 'rxjs/operators';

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
export class Tournament implements OnInit, OnDestroy {
    tournaments$: Observable<TournamentModel[]>
    groupedTournaments: GroupedTournamentModel = {}

    constructor(
        private tournamentService: TournamentService,
        private store: Store
    ) {
        this.tournaments$ = this.store.select(selectAllTournaments)
    }

    ngOnInit() {
        this.store.dispatch(loadTournaments())
        this.tournaments$.subscribe(tournament => {
            this.groupTournaments(tournament)
        })
    }

    ngOnDestroy() {

    }

    selectRoom(tournament: TournamentModel) {
        this.store.dispatch(selectTournament({ tournamentId: tournament.name }))
    }

    private groupTournaments(tournaments: TournamentModel[]) {
        this.groupedTournaments = {}
        for (const tournament of tournaments) {
            const {type, stage} = tournament

            this.groupedTournaments[type] ??= {}
            this.groupedTournaments[type][stage] ??= []

            this.groupedTournaments[type][stage].push(tournament)
        }
    }

    protected readonly Object = Object;
}
