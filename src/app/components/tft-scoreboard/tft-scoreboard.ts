import {Component} from '@angular/core';
import {TournamentService} from '../../services/tournament-service';
import {FormsModule} from '@angular/forms';
import {combineLatest, Observable} from 'rxjs';
import {Store} from '@ngrx/store';
import {AsyncPipe} from '@angular/common';
import {BaseScoreboardComponent} from '../BaseScoreboardComponent';
import {TftTable} from './tft-table/tft-table';
import {TftEvent} from '../../models/scoreboard/events/TftEvent';
import {TftResult} from '../../models/scoreboard/results/tftResult.model';
import {TftScoreboardState} from '../../models/scoreboard/state/TftScoreboardState.model';
import {selectTftScoreboardState} from '../../store/scoreboard/selectors/tftScoreboard.selectors';
import {
    initializeTftScoreboard,
    loadTftResults,
    updateTftScore,
    updateTftScoreRemote
} from '../../store/scoreboard/actions/tftScoreboard.actions';
import {StoreOptions} from '../../models/scoreboard/util/StoreOptions';
import {selectDays, selectGames} from '../../store/tournament/tournament.selector';

@Component({
    selector: 'app-tft-scoreboard',
    templateUrl: './tft-scoreboard.html',
    styleUrls: ['./tft-scoreboard.css'],
    standalone: true,
    imports: [FormsModule, AsyncPipe, TftTable]
})
export class TftScoreboard
    extends BaseScoreboardComponent<TftEvent, TftResult>
{
    resultsState$: Observable<TftScoreboardState>
    daysState$: Observable<number>
    gamesState$: Observable<number>

    constructor(tournamentService: TournamentService, store: Store) {
        super(
            tournamentService,
            store
        )
        this.resultsState$ = store.select(selectTftScoreboardState)
        this.daysState$ = store.select(selectDays)
        this.gamesState$ = store.select(selectGames)
    }

    handleResult(event: TftEvent) {
        this.scoreChanges$.next(event)
    }

    override getInitObservable() {
        return combineLatest({
            id: this.tournamentId$,
            players: this.playersState$,
            days: this.daysState$,
            games: this.gamesState$,
            selectedTournament: this.selectedTournament$
        })
    }

    override handleInit(values: any) {
        this.initializeStore(values.players, { days: values.days, games: values.games })
        this.tournamentService.connect(this.tournamentId, this.tournamentType)
        this.subscribeResults()
    }

    toDto(event: TftEvent): TftResult {
        return {
            type: 'TFT',
            tournamentId: this.tournamentId,
            playerName: event.player,
            points: event.points,
            day: event.day,
            game: event.game
        }
    }

    initializeStore(players: string[], options?: StoreOptions) {
        this.store.dispatch(initializeTftScoreboard({ players, days: options?.days, games: options?.games }))
    }

    updateRemote(result: TftResult) {
        this.store.dispatch(updateTftScoreRemote({ result }))
    }

    subscribeResults() {
        const resultSub = this.tournamentService.result$.subscribe(result => {
            const tftResult = result as TftResult
            this.store.dispatch(updateTftScore({ result: tftResult }))
        })

        const resultsSub = this.tournamentService.results$.subscribe(results => {
            const tftResults = results as TftResult[]
            this.store.dispatch(loadTftResults({ results: tftResults }))
        })

        this.subscriptions.add(resultSub)
        this.subscriptions.add(resultsSub)
    }
}

