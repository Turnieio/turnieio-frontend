import {Component, EventEmitter, Input, OnChanges, Output, SimpleChanges} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {TftScoreboardState} from '../../../models/scoreboard/state/TftScoreboardState.model';

@Component({
    selector: 'app-tft-table',
    imports: [
        ReactiveFormsModule,
        FormsModule
    ],
    templateUrl: './tft-table.html',
    standalone: true,
    styleUrl: './tft-table.css'
})
export class TftTable implements OnChanges {
    @Input() playersState: string[] | null = null
    @Input() daysState: number | null = null
    @Input() gamesState: number | null = null
    @Input() resultsState: TftScoreboardState | null = null
    @Output() sendResult = new EventEmitter<{
        player: string
        day: number
        game: number
        points: number
    }>()
    editableResults: TftScoreboardState = new TftScoreboardState()

    ngOnChanges(changes: SimpleChanges) {
        if (changes['resultsState'] && this.resultsState) {
            this.editableResults = structuredClone(this.resultsState)
            this.editableResults.players
                .sort((a, b) => b.resultPoints - a.resultPoints)
            console.log(this.editableResults)
        }
    }

    onCellChange(player: string, day: number, game: number) {
        const updatedPoints = this.editableResults.players
            .find(p => p.name === player)?.days[day].games[game].points
        if (updatedPoints) {
            this.sendResult.emit({ player, day, game, points: updatedPoints })
        }
    }

    getPlayerResultPoints(player: string): number {
        return this.editableResults.players
            .find(p => p.name === player)?.resultPoints ?? 0
    }

    getCellValue(player: string, day: number, game: number): number {
        return this.editableResults.players
            .find(p => p.name === player)?.days[day].games[game].points ?? 0
    }
}
