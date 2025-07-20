import {Component, OnInit} from '@angular/core';
import {Tournament} from '../../models/tournament.model';
import {TournamentService} from '../../services/tournament-service';
import {ScoreboardState} from '../../models/ScoreboardState.model';
import {FormsModule} from '@angular/forms';
import {Result} from '../../models/result.model';
import {Subscription} from 'rxjs';

@Component({
    selector: 'app-scoreboard',
    imports: [
        FormsModule
    ],
    templateUrl: './scoreboard.html',
    standalone: true,
    styleUrl: './scoreboard.css'
})
export class Scoreboard implements OnInit {
    tournaments: Tournament[] = []
    tournamentId: string = ""
    playersState: string[] = []
    bouldersState: number[] = []
    resultsState: ScoreboardState = {}
    private resultSub?: Subscription
    private resultsSub?: Subscription

    constructor(private tournamentService: TournamentService) {}

    ngOnInit(): void {
        this.resultSub = this.tournamentService.result$.subscribe(result => {
            this.updateScoreboard(result)
        })
        this.resultsSub = this.tournamentService.results$.subscribe(results => {
            console.log(results)
            this.fillScoreboard(results)
        })
        this.tournamentService.fetchTournaments()
            .subscribe(tournaments => this.tournaments = tournaments)
    }

    selectRoom(tournament: Tournament): void {
        this.tournamentId = tournament.name
        this.playersState = tournament.players
        this.bouldersState = tournament.boulders
        this.initScoreboardState(this.playersState, this.bouldersState)
        this.tournamentService.connect(this.tournamentId)
    }

    initScoreboardState(players: string[], boulders: number[]): void {
        for (const player of players) {
            this.resultsState[player] = {}
            for (const boulder of boulders) {
                this.resultsState[player][boulder]
                    = {topAttempts: 0, topDone: false, zoneAttempts: 0, zoneDone: false}
            }
        }
    }

    sendResults(player: string, boulder: number): void {
        console.log(this.resultsState)
        const resultDto: Result = {
            zone: this.resultsState[player][boulder].zoneDone,
            top: this.resultsState[player][boulder].topDone,
            zoneAttempts: this.resultsState[player][boulder].zoneAttempts,
            topAttempts: this.resultsState[player][boulder].topAttempts,
            tournamentId: this.tournamentId,
            playerName: player,
            boulderNumber: boulder,
            points: 0
        }
        this.tournamentService.sendBoulderResult(resultDto)
    }

    updateScoreboard(result: Result) {
        this.resultsState[result.playerName][result.boulderNumber] = {
            topAttempts: result.topAttempts,
            topDone: result.top,
            zoneAttempts: result.zoneAttempts,
            zoneDone: result.zone
        }
    }

    fillScoreboard(results: Result[]) {
        results.forEach(result => this.updateScoreboard(result))
    }
}
