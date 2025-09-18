import {Component} from '@angular/core';
import {TournamentService} from '../../services/tournament-service';
import {ScoreboardState} from '../../models/scoreboard/state/ScoreboardState.model';
import {FormsModule} from '@angular/forms';
import {BoulderResult} from '../../models/scoreboard/results/result.model';
import {combineLatest, Observable} from 'rxjs';
import {BoulderTable} from './boulder-table/boulder-table';
import {BoulderLeaderboard} from './boulder-leaderboard/boulder-leaderboard';
import {Store} from '@ngrx/store';
import {selectScoreboardState} from '../../store/scoreboard/selectors/scoreboard.selectors';
import {initializeScoreboard, loadResults, updateScore, updateScoreRemote} from '../../store/scoreboard/actions/scoreboard.actions';
import {AsyncPipe} from '@angular/common';
import {
    selectBoulders
} from '../../store/tournament/tournament.selector';
import {BaseScoreboardComponent} from '../BaseScoreboardComponent';
import {BoulderEvent} from '../../models/scoreboard/events/BoulderEvent';
import {StoreOptions} from '../../models/scoreboard/util/StoreOptions';

@Component({
    selector: 'app-boulder-scoreboard',
    templateUrl: './boulder-scoreboard.html',
    styleUrls: ['./boulder-scoreboard.css'],
    standalone: true,
    imports: [FormsModule, BoulderTable, BoulderLeaderboard, AsyncPipe]
})
export class BoulderScoreboard
    extends BaseScoreboardComponent<BoulderEvent, BoulderResult> {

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
        return combineLatest({
            id: this.tournamentId$,
            players: this.playersState$,
            boulders: this.bouldersState$,
            selectedTournament: this.selectedTournament$
        })
    }

    override handleInit(values: any) {
        this.initializeStore(values.players, { boulders: values.boulders })
        this.tournamentService.connect(this.tournamentId, this.tournamentType)
        this.subscribeResults()
    }

    toDto(event: BoulderEvent): BoulderResult {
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

    initializeStore(players: string[], options?: StoreOptions) {
        this.store.dispatch(initializeScoreboard({ players, boulders: options?.boulders! }))
    }

    updateRemote(result: BoulderResult) {
        this.store.dispatch(updateScoreRemote({ result }))
    }

    subscribeResults() {
        const resultSub = this.tournamentService.result$.subscribe(result => {
            const boulderResult = result as BoulderResult
            this.store.dispatch(updateScore({ result: boulderResult }))
        })

        const resultsSub = this.tournamentService.results$.subscribe(results => {
            const boulderResults = results as BoulderResult[]
            this.store.dispatch(loadResults({ results: boulderResults }))
        })

        this.subscriptions.add(resultSub)
        this.subscriptions.add(resultsSub)
    }
}

