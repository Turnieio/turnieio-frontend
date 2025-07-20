import {ScoreCell} from './scoreCell.model';

export type ScoreboardState = {
    [player: string]: {
        [boulder: number]: ScoreCell
    }
}
