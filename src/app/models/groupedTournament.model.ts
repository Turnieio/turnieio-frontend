import {TournamentModel} from './tournament.model';

export type GroupedTournamentModel = {
    [type: string]: {
        [stage: string]: TournamentModel[]
    }
}
