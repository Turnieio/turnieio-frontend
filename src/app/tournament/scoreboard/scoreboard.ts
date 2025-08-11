import {Component} from '@angular/core';
import {TournamentService} from '../../services/tournament-service';
import {ScoreboardState} from '../../models/ScoreboardState.model';
import {FormsModule} from '@angular/forms';
import {Result} from '../../models/result.model';
import {combineLatest, filter, Observable} from 'rxjs';
import {ScoreboardTable} from '../scoreboard-table/scoreboard-table';
import {Leaderboard} from '../leaderboard/leaderboard';
import {Store} from '@ngrx/store';
import {selectScoreboardState} from '../../store/scoreboard.selectors';
import {initializeScoreboard, loadResults, updateScore, updateScoreRemote} from '../../store/scoreboard.actions';
import {AsyncPipe} from '@angular/common';
import {
    selectBoulders,
    selectPlayers,
    selectSelectedTournament,
    selectSelectedTournamentId
} from '../../store/tournament.selector';
import {TournamentModel} from '../../models/tournament.model';
import {BaseScoreboardComponent} from '../BaseScoreboardComponent';
import {BoulderEvent} from '../../models/events/BoulderEvent';

@Component({
    selector: 'app-scoreboard',
    templateUrl: './scoreboard.html',
    styleUrls: ['./scoreboard.css'],
    standalone: true,
    imports: [FormsModule, ScoreboardTable, Leaderboard, AsyncPipe]
})
export class Scoreboard
    extends BaseScoreboardComponent<BoulderEvent, Result> {

    resultsState$: Observable<ScoreboardState>
    bouldersState$: Observable<number[]>

    constructor(tournamentService: TournamentService, store: Store) {
        super(
            tournamentService,
            store
        )
        this.bouldersState$ = store.select(selectBoulders)
        this.resultsState$ = store.select(selectScoreboardState)
    }

    handleResult(event: BoulderEvent) {
        this.scoreChanges$.next(event)
    }

    override getInitObservable() {
        return combineLatest([
            this.tournamentId$,
            this.playersState$,
            this.bouldersState$,
            this.selectedTournament$
        ])
    }

    override initFilter() {
        return filter(([id, players, boulders, selectedTournament]) =>
            !!id && players.length > 0 && boulders.length > 0 && !!selectedTournament
        )
    }

    override handleInit([tournamentId, players, boulders, selectedTournament]: any) {
        this.tournamentId = tournamentId as string
        this.initializeStore(players, boulders)
        this.tournamentService.connect(tournamentId as string, (selectedTournament as TournamentModel).type)
        this.subscribeResults()
    }

    toDto(event: BoulderEvent): Result {
        return {
            type: 'BOULDER',
            zone: event.result.zoneDone,
            top: event.result.topDone,
            zoneAttempts: event.result.zoneAttempts,
            topAttempts: event.result.topAttempts,
            tournamentId: this.tournamentId,
            playerName: event.player,
            boulderNumber: event.boulder,
            points: 0
        }
    }

    initializeStore(players: string[], boulders?: number[]) {
        this.store.dispatch(initializeScoreboard({ players, boulders: boulders! }))
    }

    updateRemote(result: Result) {
        this.store.dispatch(updateScoreRemote({ result }))
    }

    subscribeResults() {
        const resultSub = this.tournamentService.result$.subscribe(result => {
            this.store.dispatch(updateScore({ result }))
        })

        const resultsSub = this.tournamentService.results$.subscribe(results => {
            this.store.dispatch(loadResults({ results }))
        })

        this.subscriptions.add(resultSub)
        this.subscriptions.add(resultsSub)
    }
}

