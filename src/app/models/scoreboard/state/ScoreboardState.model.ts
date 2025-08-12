import {ScoreCell} from '../results/scoreCell.model';

export type ScoreboardState = {
    [player: string]: {
        boulders: { [boulder: number]: ScoreCell },
        resultPoints: number
    }
}
