import {Component, Input} from '@angular/core';
import {ScoreboardState} from '../../models/ScoreboardState.model';

@Component({
    selector: 'app-leaderboard',
    imports: [],
    templateUrl: './leaderboard.html',
    standalone: true,
    styleUrl: './leaderboard.css'
})
export class Leaderboard {
    @Input() playersState: string[] = [];
    @Input() bouldersState: number[] = [];
    @Input() resultsState: ScoreboardState = {};
}
