import {createAction, props} from '@ngrx/store';
import {TftResult} from '../../../models/scoreboard/results/tftResult.model';

export const initializeTftScoreboard = createAction(
    '[TftScoreboard] Initialize Tft',
    props<{ players: string[]; days: number; games: number }>()
)

export const updateTftScore = createAction(
    '[TftScoreboard] Update Tft Score',
    props<{ result: TftResult }>()
)

export const updateTftScoreRemote = createAction(
    '[TftScoreboard] Update Tft Score Remote',
    props<{ result: TftResult }>()
)

export const loadTftResults = createAction(
    '[TftScoreboard] Load Tft Results',
    props<{ results: TftResult[] }>()
)
