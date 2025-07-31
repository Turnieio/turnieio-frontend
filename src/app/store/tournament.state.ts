import {TournamentModel} from '../models/tournament.model';

export interface TournamentState {
    tournaments: TournamentModel[]
    selectedTournamentId: string | null
}
