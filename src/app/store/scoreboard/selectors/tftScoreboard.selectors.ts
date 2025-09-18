import {createFeatureSelector, createSelector} from '@ngrx/store';
import {TftScoreboardState} from '../../../models/scoreboard/state/TftScoreboardState.model';

export const selectTftScoreboard
    = createFeatureSelector<TftScoreboardState>('tftScoreboard');

export const selectTftScoreboardState = createSelector(
    selectTftScoreboard,
    state => state
)
