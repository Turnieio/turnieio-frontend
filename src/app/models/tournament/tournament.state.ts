import {TournamentModel} from './tournament.model';

export interface TournamentState {
    tournaments: TournamentModel[]
    selectedTournamentId: string | null
}
