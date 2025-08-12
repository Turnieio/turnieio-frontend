import {createAction, props} from '@ngrx/store';
import {TournamentModel} from '../../models/tournament/tournament.model';

export const loadTournaments
    = createAction('[Tournament] Load Tournaments')

export const loadTournamentsSuccess = createAction(
    '[Tournament] Load Tournaments Success',
    props<{ tournaments: TournamentModel[] }>()
)

export const selectTournament = createAction(
    '[Tournament] Select Tournament',
    props<{ tournamentId: string }>()
)
