import {Component, Input} from '@angular/core';
import {ScoreboardState} from '../../../models/scoreboard/state/ScoreboardState.model';
import {NgIf} from '@angular/common';

@Component({
    selector: 'app-leaderboard',
    imports: [
        NgIf
    ],
    templateUrl: './leaderboard.html',
    standalone: true,
    styleUrl: './leaderboard.css'
})
export class Leaderboard {
    @Input() playersState: string[] | null = null
    @Input() bouldersState: number[] | null = null
    @Input() resultsState: ScoreboardState | null = null
}
