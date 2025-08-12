import {Component, EventEmitter, Input, OnChanges, Output, SimpleChanges} from '@angular/core';
import {LeadScoreboardState} from '../../../models/scoreboard/state/LeadScoreboardState.model';
import {FormsModule} from '@angular/forms';

@Component({
    selector: 'app-lead-scoreboard-table',
    imports: [
        FormsModule
    ],
    templateUrl: './lead-scoreboard-table.html',
    standalone: true,
    styleUrl: './lead-scoreboard-table.css'
})
export class LeadScoreboardTable implements OnChanges {
    @Input() playersState: string[] | null = null
    @Input() bouldersState: number[] | null = null
    @Input() resultsState: LeadScoreboardState | null = null
    @Output() sendResult = new EventEmitter<{
        player: string
        points: number
    }>()
    editableResults: LeadScoreboardState = {}

    ngOnChanges(changes: SimpleChanges) {
        if (changes['resultsState'] && this.resultsState) {
            this.editableResults = structuredClone(this.resultsState)
        }
    }

    onPointsChange(player: string) {
        const updatedPoints = this.editableResults[player].resultPoints
        if (updatedPoints) {
            this.sendResult.emit({ player, points: updatedPoints})
        }
    }

}
