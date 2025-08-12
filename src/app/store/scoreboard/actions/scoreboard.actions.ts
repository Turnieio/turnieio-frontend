import { createAction, props } from '@ngrx/store';
import { Result } from '../../../models/scoreboard/results/result.model';

export const initializeScoreboard = createAction(
    '[Scoreboard] Initialize',
    props<{ players: string[]; boulders: number[] }>()
)

export const updateScore = createAction(
    '[Scoreboard] Update Score',
    props<{ result: Result }>()
)

export const updateScoreRemote = createAction(
    '[Scoreboard] Update Score Remote',
    props<{ result: Result }>()
)

export const updateScoreSuccess = createAction(
    '[Scoreboard] Update Score Success'
)

export const updateScoreFailure = createAction(
    '[Scoreboard] Update Score Failure',
    props<{ error: any }>()
)

export const loadResults = createAction(
    '[Scoreboard] Load Results',
    props<{ results: Result[] }>()
)
