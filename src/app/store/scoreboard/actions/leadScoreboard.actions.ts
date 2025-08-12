import {createAction, props} from '@ngrx/store';
import {Result} from '../../../models/scoreboard/results/result.model';
import {LeadResult} from '../../../models/scoreboard/results/leadResult.model';

export const initializeLeadScoreboard = createAction(
    '[LeadScoreboard] Initialize Lead',
    props<{ players: string[] }>()
)

export const updateLeadScore = createAction(
    '[LeadScoreboard] Update Lead Score',
    props<{ result: Result }>()
)

export const updateLeadScoreRemote = createAction(
    '[LeadScoreboard] Update Lead Score Remote',
    props<{ result: LeadResult }>()
)

export const loadLeadResults = createAction(
    '[LeadScoreboard] Load Lead Results',
    props<{ results: Result[] }>()
)
