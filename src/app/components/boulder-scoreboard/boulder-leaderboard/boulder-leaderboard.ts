import {Component, Input} from '@angular/core';
import {ScoreboardState} from '../../../models/scoreboard/state/ScoreboardState.model';
import {NgIf} from '@angular/common';

@Component({
    selector: 'app-boulder-leaderboard',
    imports: [
        NgIf
    ],
    templateUrl: './boulder-leaderboard.html',
    standalone: true,
    styleUrl: './boulder-leaderboard.css'
})
export class BoulderLeaderboard {
    @Input() playersState: string[] | null = null
    @Input() bouldersState: number[] | null = null
    @Input() resultsState: ScoreboardState | null = null
}
