import {createFeatureSelector, createSelector} from '@ngrx/store';
import {TournamentState} from '../../models/tournament/tournament.state';

export const selectTournamentFeature
    = createFeatureSelector<TournamentState>('tournament')

export const selectAllTournaments = createSelector(
    selectTournamentFeature,
    (state) => state.tournaments
)

export const selectSelectedTournamentId = createSelector(
    selectTournamentFeature,
    (state) => state.selectedTournamentId
)

export const selectSelectedTournament = createSelector(
    selectAllTournaments,
    selectSelectedTournamentId,
    (tournaments, selectedId) =>
        tournaments.find(t => t.name === selectedId) ?? null
)

export const selectPlayers = createSelector(
    selectSelectedTournament,
    (tournament) => tournament?.players ?? []
)

export const selectBoulders = createSelector(
    selectSelectedTournament,
    (tournament) => tournament?.boulders ?? []
)

export const selectDays = createSelector(
    selectSelectedTournament,
    (tournament) => tournament?.days ?? 0
)

export const selectGames = createSelector(
    selectSelectedTournament,
    (tournament) => tournament?.games ?? 0
)
