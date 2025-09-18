import {inject, Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {loadTournaments, loadTournamentsSuccess} from './tournament.actions';
import {catchError, map, mergeMap, tap} from 'rxjs/operators';
import {TournamentService} from '../../services/tournament-service';
import {updateScoreFailure, updateScoreRemote, updateScoreSuccess} from '../scoreboard/actions/scoreboard.actions';
import {of} from 'rxjs';
import {updateLeadScoreRemote} from '../scoreboard/actions/leadScoreboard.actions';
import {updateTftScoreRemote} from '../scoreboard/actions/tftScoreboard.actions';

@Injectable()
export class TournamentEffects {
    private actions$ = inject(Actions)
    private tournamentService = inject(TournamentService)

    loadTournaments$ = createEffect(() =>
        this.actions$.pipe(
            ofType(loadTournaments),
            mergeMap(() =>
                this.tournamentService.fetchTournaments().pipe(
                    map(tournaments => loadTournamentsSuccess({ tournaments }))
                )
            )
        )
    )

    sendScore$ = createEffect(() =>
        this.actions$.pipe(
            ofType(updateScoreRemote),
            mergeMap(action =>
                this.tournamentService.sendAnyResult(action.result).pipe(
                    map(() => updateScoreSuccess()),
                    catchError(error => of(updateScoreFailure({ error })))
                )
            )
        )
    )

    sendLeadScore$ = createEffect(() =>
        this.actions$.pipe(
            ofType(updateLeadScoreRemote),
            mergeMap(action =>
                this.tournamentService.sendAnyResult(action.result).pipe(
                    map(() => updateScoreSuccess()),
                    catchError(error => of(updateScoreFailure({ error })))
                )
            )
        )
    )

    sendTftScore$ = createEffect(() =>
        this.actions$.pipe(
            ofType(updateTftScoreRemote),
            mergeMap(action =>
                this.tournamentService.sendAnyResult(action.result).pipe(
                    map(() => updateScoreSuccess()),
                    catchError(error => of(updateScoreFailure({ error })))
                )
            )
        )
    )
}
