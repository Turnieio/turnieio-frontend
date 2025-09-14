import {Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {ScoreboardState} from '../../../models/scoreboard/state/ScoreboardState.model';
import {NgIf} from '@angular/common';
import {ScoreCell} from '../../../models/scoreboard/results/scoreCell.model';

@Component({
    selector: 'app-tft-table',
    imports: [
        ReactiveFormsModule,
        FormsModule,
        NgIf
    ],
    templateUrl: './tft-table.html',
    standalone: true,
    styleUrl: './tft-table.css'
})
export class TftTable implements OnChanges {
    // @Input() playersState: string[] | null = null
    // @Input() bouldersState: number[] | null = null
    // @Input() resultsState: ScoreboardState | null = null
    // editableResults: ScoreboardState = {}
    //
    // @Output() sendResult = new EventEmitter<{
    //     player: string
    //     boulder: number
    //     result: ScoreCell
    // }>()

    days = new Array(2)
    games = new Array(3)
    players = new Array(5)

    ngOnChanges(changes: SimpleChanges) {
        // if (changes['resultsState'] && this.resultsState) {
        //     this.editableResults = structuredClone(this.resultsState)
        // }
    }
    //
    // onCellChange(player: string, boulder: number) {
    //     const updatedCell = this.editableResults[player].boulders[boulder]
    //     if (updatedCell) {
    //         this.sendResult.emit({ player, boulder, result: updatedCell })
    //     }
    // }
}
