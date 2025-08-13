import { createAction, props } from '@ngrx/store';
import { BoulderResult } from '../../../models/scoreboard/results/result.model';

export const initializeScoreboard = createAction(
    '[BoulderScoreboard] Initialize',
    props<{ players: string[]; boulders: number[] }>()
)

export const updateScore = createAction(
    '[BoulderScoreboard] Update Score',
    props<{ result: BoulderResult }>()
)

export const updateScoreRemote = createAction(
    '[BoulderScoreboard] Update Score Remote',
    props<{ result: BoulderResult }>()
)

export const updateScoreSuccess = createAction(
    '[BoulderScoreboard] Update Score Success'
)

export const updateScoreFailure = createAction(
    '[BoulderScoreboard] Update Score Failure',
    props<{ error: any }>()
)

export const loadResults = createAction(
    '[BoulderScoreboard] Load Results',
    props<{ results: BoulderResult[] }>()
)
