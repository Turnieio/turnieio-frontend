import {Component, OnInit} from '@angular/core';
import {TournamentService} from '../../services/tournament-service';
import {BoulderScoreboard} from '../boulder-scoreboard/boulder-scoreboard';
import {TournamentModel} from '../../models/tournament/tournament.model';
import {Store} from '@ngrx/store';
import {
    selectAllTournaments
} from '../../store/tournament/tournament.selector';
import {loadTournaments, selectTournament} from '../../store/tournament/tournament.actions';
import {AsyncPipe, NgIf} from '@angular/common';
import {Observable} from 'rxjs';
import {GroupedTournamentModel} from '../../models/tournament/groupedTournament.model';
import {map} from 'rxjs/operators';
import {LeadScoreboard} from '../lead-scoreboard/lead-scoreboard';
import {TftScoreboard} from '../tft-scoreboard/tft-scoreboard';

@Component({
    selector: 'app-tournament',
    imports: [
        BoulderScoreboard,
        AsyncPipe,
        NgIf,
        LeadScoreboard,
        TftScoreboard
    ],
    templateUrl: './tournament.html',
    standalone: true,
    styleUrl: './tournament.css'
})
export class Tournament implements OnInit {
    tournaments$: Observable<TournamentModel[]>
    groupedTournaments$!: Observable<GroupedTournamentModel>
    protected readonly Object = Object
    selectedTournamentType: string | null = null

    constructor(
        private tournamentService: TournamentService,
        private store: Store
    ) {
        this.tournaments$ = this.store.select(selectAllTournaments)
    }

    ngOnInit() {
        this.store.dispatch(loadTournaments())
        this.groupedTournaments$ = this.groupTournaments()
    }

    selectRoom(tournament: TournamentModel) {
        this.store.dispatch(selectTournament({ tournamentId: tournament.name }))
        this.selectedTournamentType = tournament.type
    }

    private groupTournaments() {
        return this.tournaments$.pipe(
            map(tournaments => {
                const grouped: GroupedTournamentModel = {}
                for (const tournament of tournaments) {
                    const { type, stage } = tournament
                    grouped[type] ??= {}
                    grouped[type][stage] ??= []
                    grouped[type][stage].push(tournament)
                }
                return grouped
            })
        )
    }

}
