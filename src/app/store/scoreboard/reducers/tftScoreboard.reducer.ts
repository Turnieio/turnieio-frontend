import {createReducer, on} from '@ngrx/store';
import {
    DayResult, GameResult,
    TftScoreboardState
} from '../../../models/scoreboard/state/TftScoreboardState.model';
import {initializeTftScoreboard, loadTftResults, updateTftScore} from '../actions/tftScoreboard.actions';
import {TftResult} from '../../../models/scoreboard/results/tftResult.model';

const initialTftScoreboardState: TftScoreboardState = new TftScoreboardState()

export const tftScoreboardReducer = createReducer(
    initialTftScoreboardState,

    on(initializeTftScoreboard, (state: TftScoreboardState, { players, days, games }): TftScoreboardState => {
        const newState: TftScoreboardState = new TftScoreboardState()

        newState.players = players.map(playerName => ({
            name: playerName,
            resultPoints: 0,
            days: Array.from({ length: days }, () => ({
                games: Array.from({ length: games }, () => ({ points: 0 }))
            }))
        }))

        return newState
    }),

    on(updateTftScore, (state: TftScoreboardState, { result }): TftScoreboardState => {
        return updateTftScoreFunction(state, result)
    }),

    on(loadTftResults, (state: TftScoreboardState, { results }): TftScoreboardState =>
        results.reduce(
            (accState, result) => tftScoreboardReducer(accState, updateTftScore({ result })),
            {...state}
        )
    )

)

function updateTftScoreFunction(state: TftScoreboardState, result: TftResult): TftScoreboardState  {
    const { playerName, day, game, points } = result

    const newState = new TftScoreboardState()
    newState.resultPoints = state.resultPoints

    newState.players = state.players.map(player => {
        if (player.name !== playerName) return player

        const updatedDays = player.days.map((d, dayIndex) => {
            if (dayIndex !== day) return d

            const updatedGames = d.games.map((g, gameIndex) =>
                gameIndex === game ? { points } : g
            )

            return { games: updatedGames };
        })

        return {
            ...player,
            days: updatedDays,
            resultPoints: updatedDays
                .flatMap(d => d.games)
                .reduce((sum, g) => sum + g.points, 0)
        }
    })

    return newState
}
