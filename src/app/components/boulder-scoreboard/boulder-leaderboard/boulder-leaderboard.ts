import {Component, Input, OnChanges, SimpleChanges} from '@angular/core';
import {ScoreboardState} from '../../../models/scoreboard/state/ScoreboardState.model';
import {NgIf} from '@angular/common';
import {ScoreCell} from '../../../models/scoreboard/results/scoreCell.model';

@Component({
    selector: 'app-boulder-leaderboard',
    imports: [
        NgIf
    ],
    templateUrl: './boulder-leaderboard.html',
    standalone: true,
    styleUrl: './boulder-leaderboard.css'
})
export class BoulderLeaderboard implements OnChanges {
    @Input() playersState: string[] | null = null
    @Input() bouldersState: number[] | null = null
    @Input() resultsState: ScoreboardState | null = null
    sortedResults: {
        player: string,
        boulders: { [boulder: number]: ScoreCell },
        resultPoints: number}[] = []

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['resultsState'] && this.resultsState) {
            this.sortedResults = Object.entries(this.resultsState)
                .map(([player, state]) => ({
                    player,
                    boulders: state.boulders,
                    resultPoints: state.resultPoints
                }))
                .sort((a, b) => b.resultPoints - a.resultPoints)
        }
    }
}
