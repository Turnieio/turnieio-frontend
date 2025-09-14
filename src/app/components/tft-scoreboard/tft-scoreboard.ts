import {Component} from '@angular/core';
import {TournamentService} from '../../services/tournament-service';
import {ScoreboardState} from '../../models/scoreboard/state/ScoreboardState.model';
import {FormsModule} from '@angular/forms';
import {combineLatest, Observable} from 'rxjs';
import {Store} from '@ngrx/store';
import {selectScoreboardState} from '../../store/scoreboard/selectors/scoreboard.selectors';
import {initializeScoreboard, loadResults, updateScore, updateScoreRemote} from '../../store/scoreboard/actions/scoreboard.actions';
import {AsyncPipe} from '@angular/common';
import {BaseScoreboardComponent} from '../BaseScoreboardComponent';
import {TftTable} from './tft-table/tft-table';

@Component({
    selector: 'app-tft-scoreboard',
    templateUrl: './tft-scoreboard.html',
    styleUrls: ['./tft-scoreboard.css'],
    standalone: true,
    imports: [FormsModule, AsyncPipe, TftTable]
})
export class TftScoreboard
    // extends BaseScoreboardComponent<TftEvent, TftResult>
{

    // resultsState$: Observable<ScoreboardState>

    constructor(tournamentService: TournamentService, store: Store) {
        // super(
        //     tournamentService,
        //     store
        // )
        // this.resultsState$ = store.select(selectTftState)
    }

    // handleResult(event: TftEvent) {
    //     this.scoreChanges$.next(event)
    // }
    //
    // override getInitObservable() {
    //     return combineLatest({
    //         id: this.tournamentId$,
    //         players: this.playersState$,
    //         selectedTournament: this.selectedTournament$
    //     })
    // }
    //
    // override handleInit(values: any) {
    //     this.initializeStore(values.players, values.boulders)
    //     this.tournamentService.connect(this.tournamentId, this.tournamentType)
    //     this.subscribeResults()
    // }

    // toDto(event: BoulderEvent): BoulderResult {
    //     return {
    //         type: 'TFT',
    //         zone: event.result.zoneDone,
    //         top: event.result.topDone,
    //         zoneAttempts: event.result.zoneAttempts,
    //         topAttempts: event.result.topAttempts,
    //         tournamentId: this.tournamentId,
    //         playerName: event.player,
    //         boulderNumber: event.boulder,
    //         points: 0
    //     }
    // }

    // initializeStore(players: string[], boulders?: number[]) {
    //     this.store.dispatch(initializeScoreboard({ players, boulders: boulders! }))
    // }
    //
    // updateRemote(result: BoulderResult) {
    //     this.store.dispatch(updateScoreRemote({ result }))
    // }
    //
    // subscribeResults() {
    //     const resultSub = this.tournamentService.result$.subscribe(result => {
    //         const boulderResult = result as BoulderResult
    //         this.store.dispatch(updateScore({ result: boulderResult }))
    //     })
    //
    //     const resultsSub = this.tournamentService.results$.subscribe(results => {
    //         const boulderResults = results as BoulderResult[]
    //         this.store.dispatch(loadResults({ results: boulderResults }))
    //     })
    //
    //     this.subscriptions.add(resultSub)
    //     this.subscriptions.add(resultsSub)
    // }
}

