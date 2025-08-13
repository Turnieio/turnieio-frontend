import { createReducer, on } from '@ngrx/store';
import {ScoreboardState} from '../../../models/scoreboard/state/ScoreboardState.model';
import {initializeScoreboard, loadResults, updateScore, updateScoreRemote} from '../actions/scoreboard.actions';
import {BoulderResult} from '../../../models/scoreboard/results/result.model';

const initialScoreboardState: ScoreboardState = {}

export const scoreboardReducer = createReducer(
    initialScoreboardState,

    on(initializeScoreboard, (state: ScoreboardState, { players, boulders }): ScoreboardState => {
        const newState: ScoreboardState = {}
        players.forEach(player => {
            newState[player] = {
                boulders: {},
                resultPoints: 0,
            }
            boulders.forEach(b => {
                newState[player].boulders[b] = {
                    topAttempts: 0,
                    topDone: false,
                    zoneAttempts: 0,
                    zoneDone: false,
                    boulderPoints: 0,
                }
            })
        })
        return newState
    }),

    on(updateScore, (state: ScoreboardState, { result }): ScoreboardState => {
        return updateScoreFunction(state, result)
    }),

    on(updateScoreRemote, (state: ScoreboardState, { result }): ScoreboardState => {
        return updateScoreFunction(state, result)
    }),

    on(loadResults, (state: ScoreboardState, { results }): ScoreboardState =>
        results.reduce(
            (accState, result) => scoreboardReducer(accState, updateScore({ result })),
            {...state}
        )
    )
)

function updateScoreFunction(state: ScoreboardState, result: BoulderResult): ScoreboardState  {
    const player = result.playerName
    const boulder = result.boulderNumber

    const newState = { ...state }

    if (!newState[player]) return state

    newState[player] = {
        ...newState[player],
        boulders: {
            ...newState[player].boulders,
            [boulder]: {
                topAttempts: result.topAttempts,
                topDone: result.top,
                zoneAttempts: result.zoneAttempts,
                zoneDone: result.zone,
                boulderPoints: result.points
            }
        },
    }

    // Recalculate resultPoints
    const resultPoints = Object.values(newState[player].boulders)
        .reduce((sum, cell) => sum + cell.boulderPoints, 0);
    newState[player].resultPoints = resultPoints

    return newState
}
