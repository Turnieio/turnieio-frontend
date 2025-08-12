import {createReducer, on} from '@ngrx/store';
import {loadTournamentsSuccess, selectTournament} from './tournament.actions';
import {TournamentState} from '../../models/tournament/tournament.state';

const initialState: TournamentState = {
    tournaments: [],
    selectedTournamentId: null,
}

export const tournamentReducer = createReducer(
    initialState,
    on(loadTournamentsSuccess, (state, { tournaments }) => ({
        ...state,
        tournaments,
    })),
    on(selectTournament, (state, { tournamentId }) => ({
        ...state,
        selectedTournamentId: tournamentId,
    }))
)
