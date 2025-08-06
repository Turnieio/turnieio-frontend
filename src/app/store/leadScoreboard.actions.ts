import {createAction, props} from '@ngrx/store';
import {Result} from '../models/result.model';

export const initializeLeadScoreboard = createAction(
    '[LeadScoreboard] Initialize Lead',
    props<{ players: string[] }>()
)

export const updateLeadScore = createAction(
    '[LeadScoreboard] Update Lead Score',
    props<{ result: Result }>()
)

export const loadLeadResults = createAction(
    '[LeadScoreboard] Load Lead Results',
    props<{ results: Result[] }>()
)
