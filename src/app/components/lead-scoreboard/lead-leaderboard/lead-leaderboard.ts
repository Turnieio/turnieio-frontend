import {Component, Input, OnChanges, SimpleChanges} from '@angular/core';
import {LeadScoreboardState} from '../../../models/scoreboard/state/LeadScoreboardState.model';

@Component({
    selector: 'app-lead-leaderboard',
    imports: [],
    templateUrl: './lead-leaderboard.html',
    standalone: true,
    styleUrl: './lead-leaderboard.css'
})
export class LeadLeaderboard implements OnChanges {
    @Input() playersState: string[] | null = null
    @Input() resultsState: LeadScoreboardState | null = null
    sortedResults: {player: string, resultPoints: number}[] = []

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['resultsState'] && this.resultsState) {
            this.sortedResults = Object.entries(this.resultsState)
                .map(([player, state]) => ({
                    player, resultPoints: state.resultPoints
                }))
                .sort((a, b) => b.resultPoints - a.resultPoints)
        }
    }
}
