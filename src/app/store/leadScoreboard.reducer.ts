import {LeadScoreboardState} from '../models/LeadScoreboardState.model';
import {createReducer, on} from '@ngrx/store';
import {initializeLeadScoreboard, loadLeadResults, updateLeadScore} from './leadScoreboard.actions';
import {Result} from '../models/result.model';

const initialLeadScoreboardState: LeadScoreboardState = {}

export const leadScoreboardReducer = createReducer(
    initialLeadScoreboardState,

    on(initializeLeadScoreboard, (state: LeadScoreboardState, { players }): LeadScoreboardState => {
        const newState: LeadScoreboardState = {}
        players.forEach(player => {
            newState[player] = {
                resultPoints: 0
            }
        })
        return newState
    }),

    on(updateLeadScore, (state: LeadScoreboardState, { result }): LeadScoreboardState => {
        return updateLeadScoreFunction(state, result)
    }),

    on(loadLeadResults, (state: LeadScoreboardState, { results }): LeadScoreboardState =>
        results.reduce(
            (accState, result) => leadScoreboardReducer(accState, updateLeadScore({ result })),
            {...state}
        )
    )

)

function updateLeadScoreFunction(state: LeadScoreboardState, result: Result): LeadScoreboardState  {
    const player = result.playerName

    const newState = { ...state }

    if (!newState[player]) return state

    newState[player] = {
        ...newState[player],
        resultPoints: result.points
    }

    return newState
}
