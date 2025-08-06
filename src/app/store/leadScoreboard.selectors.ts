import {createFeatureSelector, createSelector} from '@ngrx/store';
import {LeadScoreboardState} from '../models/LeadScoreboardState.model';

export const selectLeadScoreboard
    = createFeatureSelector<LeadScoreboardState>('leadScoreboard');

export const selectLeadScoreboardState = createSelector(
    selectLeadScoreboard,
    state => state
)
