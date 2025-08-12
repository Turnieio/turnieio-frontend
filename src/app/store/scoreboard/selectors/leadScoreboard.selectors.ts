import {createFeatureSelector, createSelector} from '@ngrx/store';
import {LeadScoreboardState} from '../../../models/scoreboard/state/LeadScoreboardState.model';

export const selectLeadScoreboard
    = createFeatureSelector<LeadScoreboardState>('leadScoreboard');

export const selectLeadScoreboardState = createSelector(
    selectLeadScoreboard,
    state => state
)
