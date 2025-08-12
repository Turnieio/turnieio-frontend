import {createFeatureSelector, createSelector} from '@ngrx/store';
import {ScoreboardState} from '../../../models/scoreboard/state/ScoreboardState.model';

export const selectScoreboard
    = createFeatureSelector<ScoreboardState>('scoreboard');

export const selectScoreboardState = createSelector(
    selectScoreboard,
    state => state
)
