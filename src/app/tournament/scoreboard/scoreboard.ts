import {Component, Input, OnChanges, OnDestroy, OnInit, SimpleChanges} from '@angular/core';
import {TournamentService} from '../../services/tournament-service';
import {ScoreboardState} from '../../models/ScoreboardState.model';
import {FormsModule} from '@angular/forms';
import {Result} from '../../models/result.model';
import {combineLatest, filter, Observable, Subscription} from 'rxjs';
import {ScoreboardTable} from '../scoreboard-table/scoreboard-table';
import {Leaderboard} from '../leaderboard/leaderboard';
import {Store} from '@ngrx/store';
import {selectScoreboardState} from '../../store/scoreboard.selectors';
import {initializeScoreboard, loadResults, updateScore, updateScoreRemote} from '../../store/scoreboard.actions';
import {AsyncPipe} from '@angular/common';
import {selectBoulders, selectPlayers, selectSelectedTournamentId} from '../../store/tournament.selector';
import {ScoreCell} from '../../models/scoreCell.model';

@Component({
    selector: 'app-scoreboard',
    imports: [
        FormsModule,
        ScoreboardTable,
        Leaderboard,
        AsyncPipe
    ],
    templateUrl: './scoreboard.html',
    standalone: true,
    styleUrl: './scoreboard.css'
})
export class Scoreboard implements OnInit, OnDestroy {
    tournamentId$: Observable<string | null>
    playersState$: Observable<string[]>
    bouldersState$: Observable<number[]>
    resultsState$: Observable<ScoreboardState>
    private subscriptions = new Subscription()
    private tournamentId: string

    constructor(
        private tournamentService: TournamentService,
        private store: Store
    ) {
        this.tournamentId$ = this.store.select(selectSelectedTournamentId)
        this.playersState$ = this.store.select(selectPlayers)
        this.bouldersState$ = this.store.select(selectBoulders)
        this.resultsState$ = this.store.select(selectScoreboardState)
        this.tournamentId = ""
    }

    handleResult(event: {player: string, boulder: number, result: ScoreCell}) {
        const resultDto: Result = {
            zone: event.result.zoneDone,
            top: event.result.topDone,
            zoneAttempts: event.result.zoneAttempts,
            topAttempts: event.result.topAttempts,
            tournamentId: this.tournamentId,
            playerName: event.player,
            boulderNumber: event.boulder,
            points: 0
        }
        this.store.dispatch(updateScore({result: resultDto}))
        this.store.dispatch(updateScoreRemote({result: resultDto}))
    }

    ngOnInit(): void {
        // When all values are available, dispatch initialization
        const initSub = combineLatest([
            this.tournamentId$,
            this.playersState$,
            this.bouldersState$
        ])
            .pipe(
                filter(([id, players, boulders]) => !!id && players.length > 0 && boulders.length > 0)                 ,
            )
            .subscribe(([tournamentId, players, boulders]) => {
                this.tournamentId = tournamentId as string
                this.store.dispatch(initializeScoreboard({ players, boulders }));
                this.tournamentService.connect(tournamentId as string);

                // Subscribe once the tournament is selected
                const resultSub = this.tournamentService.result$.subscribe(result => {
                    this.store.dispatch(updateScore({ result }));
                });

                const resultsSub = this.tournamentService.results$.subscribe(results => {
                    this.store.dispatch(loadResults({ results }));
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
