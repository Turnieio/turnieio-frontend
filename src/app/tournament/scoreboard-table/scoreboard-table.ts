import {Component, EventEmitter, Input, Output} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {ScoreboardState} from '../../models/ScoreboardState.model';

@Component({
    selector: 'app-scoreboard-table',
    imports: [
        ReactiveFormsModule,
        FormsModule
    ],
    templateUrl: './scoreboard-table.html',
    standalone: true,
    styleUrl: './scoreboard-table.css'
})
export class ScoreboardTable {
    @Input() playersState: string[] = [];
    @Input() bouldersState: number[] = [];
    @Input() resultsState: ScoreboardState = {};

    @Output() sendResult = new EventEmitter<{ player: string, boulder: number }>();

    onSend(player: string, boulder: number) {
        this.sendResult.emit({ player, boulder });
    }
}
