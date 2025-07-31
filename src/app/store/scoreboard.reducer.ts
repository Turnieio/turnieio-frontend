import { createReducer, on } from '@ngrx/store';
import {ScoreboardState} from '../models/ScoreboardState.model';
import {initializeScoreboard, loadResults, updateScore, updateScoreRemote} from './scoreboard.actions';

export const initialScoreboardState: ScoreboardState = {}

export const scoreboardReducer = createReducer(
    initialScoreboardState,

    on(initializeScoreboard, (state, { players, boulders }) => {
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

    on(updateScore, (state, { result }) => {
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
                    boulderPoints: result.points,
                }
            },
        }

        // Recalculate resultPoints
        const resultPoints = Object.values(newState[player].boulders)
            .reduce((sum, cell) => sum + cell.boulderPoints, 0);
        newState[player].resultPoints = resultPoints

        console.log("new state: " + result.top) //TODO: result points 0?
        return newState
    }),

    on(updateScoreRemote, (state, { result }) => {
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
                    boulderPoints: result.points,
                }
            },
        }

        // Recalculate resultPoints
        const resultPoints = Object.values(newState[player].boulders)
            .reduce((sum, cell) => sum + cell.boulderPoints, 0);
        newState[player].resultPoints = resultPoints

        console.log("update REMOTE")
        return newState
    }),

    on(loadResults, (state, { results }) => {
        let newState = { ...state }
        results.forEach(result => {
            newState = scoreboardReducer(newState, updateScore({ result }))
        })
        return newState
    })
)
