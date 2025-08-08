import {Component, OnDestroy, OnInit} from '@angular/core';
import {combineLatest, debounceTime, filter, Observable, Subject, Subscription} from 'rxjs';
import {Store} from '@ngrx/store';
import {selectPlayers, selectSelectedTournament, selectSelectedTournamentId} from '../../store/tournament.selector';
import {
    initializeLeadScoreboard, loadLeadResults, updateLeadScore, updateLeadScoreRemote
} from '../../store/leadScoreboard.actions';
import {TournamentService} from '../../services/tournament-service';
import {LeadScoreboardState} from '../../models/LeadScoreboardState.model';
import {selectLeadScoreboardState} from '../../store/leadScoreboard.selectors';
import {AsyncPipe} from '@angular/common';
import {LeadScoreboardTable} from './lead-scoreboard-table/lead-scoreboard-table';
import {LeadResult} from '../../models/leadResult.model';
import {TournamentModel} from '../../models/tournament.model';

@Component({
    selector: 'app-lead-scoreboard',
    imports: [
        AsyncPipe,
        LeadScoreboardTable
    ],
    templateUrl: './lead-scoreboard.html',
    standalone: true,
    styleUrl: './lead-scoreboard.css'
})
export class LeadScoreboard implements OnInit, OnDestroy {
    tournamentId$: Observable<string | null>
    selectedTournament$: Observable<TournamentModel | null>
    playersState$: Observable<string[]>
    resultsState$: Observable<LeadScoreboardState>
    tournamentId: string
    private subscriptions = new Subscription()
    private scoreChanges$ = new Subject<{ player: string; points: number }>()

    constructor(
        private tournamentService: TournamentService,
        private store: Store
    ) {
        this.tournamentId$ = this.store.select(selectSelectedTournamentId)
        this.playersState$ = this.store.select(selectPlayers)
        this.resultsState$ = this.store.select(selectLeadScoreboardState)
        this.selectedTournament$ = this.store.select(selectSelectedTournament)
        this.tournamentId = ""
    }

    handleResult(event: {player: string, points: number}) {
        this.scoreChanges$.next(event)
    }

    ngOnInit() {
        const scoreDebounceSub = this.scoreChanges$
            .pipe(debounceTime(1000))
            .subscribe(event => {
                const resultDto: LeadResult = {
                    type: "LEAD",
                    tournamentId: this.tournamentId,
                    playerName: event.player,
                    points: event.points
                }
                this.store.dispatch(updateLeadScoreRemote({result: resultDto}))
            })
        this.subscriptions.add(scoreDebounceSub)

        const initSub = combineLatest([
            this.tournamentId$, this.playersState$, this.selectedTournament$
        ])
            .pipe(
                filter(([id, players, selectedTournament]) =>
                    !!id && players.length > 0 && !!selectedTournament)
            )
            .subscribe(([tournamentId, players, selectedTournament]) => {
                this.tournamentId = tournamentId as string
                this.store.dispatch(initializeLeadScoreboard({ players }));
                this.tournamentService.connect(tournamentId as string, (selectedTournament as TournamentModel).type);

                // Subscribe once the tournament is selected
                const resultSub = this.tournamentService.result$.subscribe(result => {
                    this.store.dispatch(updateLeadScore({ result }));
                });

                const resultsSub = this.tournamentService.results$.subscribe(results => {
                    this.store.dispatch(loadLeadResults({ results }));
                });

                this.subscriptions.add(resultSub);
                this.subscriptions.add(resultsSub);
            });

        this.subscriptions.add(initSub);
    }

    ngOnDestroy(): void {
        this.subscriptions?.unsubscribe()
    }


}
