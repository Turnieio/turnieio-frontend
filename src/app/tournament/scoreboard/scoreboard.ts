import {Component, OnDestroy, OnInit} from '@angular/core';
import {Tournament} from '../../models/tournament.model';
import {TournamentService} from '../../services/tournament-service';
import {ScoreboardState} from '../../models/ScoreboardState.model';
import {FormsModule} from '@angular/forms';
import {Result} from '../../models/result.model';
import {Subscription} from 'rxjs';
import {ScoreboardTable} from '../scoreboard-table/scoreboard-table';
import {Leaderboard} from '../leaderboard/leaderboard';

@Component({
    selector: 'app-scoreboard',
    imports: [
        FormsModule,
        ScoreboardTable,
        Leaderboard
    ],
    templateUrl: './scoreboard.html',
    standalone: true,
    styleUrl: './scoreboard.css'
})
export class Scoreboard implements OnInit, OnDestroy {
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
            this.fillScoreboard(results)
        })
        this.tournamentService.fetchTournaments()
            .subscribe(tournaments => this.tournaments = tournaments)
    }

    ngOnDestroy(): void {
        this.resultSub?.unsubscribe()
        this.resultsSub?.unsubscribe()
    }

    selectRoom(tournament: Tournament): void {
        this.tournamentId = tournament.name
        this.playersState = tournament.players
        this.bouldersState = tournament.boulders
        this.initScoreboardState(this.playersState, this.bouldersState)
        this.tournamentService.connect(this.tournamentId)
    }

    sendResults(player: string, boulder: number): void {
        const resultDto: Result = {
            zone: this.resultsState[player].boulders[boulder].zoneDone,
            top: this.resultsState[player].boulders[boulder].topDone,
            zoneAttempts: this.resultsState[player].boulders[boulder].zoneAttempts,
            topAttempts: this.resultsState[player].boulders[boulder].topAttempts,
            tournamentId: this.tournamentId,
            playerName: player,
            boulderNumber: boulder,
            points: 0
        }
        this.tournamentService.sendBoulderResult(resultDto)
    }

    private initScoreboardState(players: string[], boulders: number[]): void {
        for (const player of players) {
            this.resultsState[player] = {boulders: {}, resultPoints: 0}
            for (const boulder of boulders) {
                this.resultsState[player].boulders[boulder]
                    = {topAttempts: 0, topDone: false, zoneAttempts: 0, zoneDone: false, boulderPoints: 0}
            }
        }
    }

    private updateScoreboard(result: Result) {
        this.resultsState[result.playerName].boulders[result.boulderNumber] = {
            topAttempts: result.topAttempts,
            topDone: result.top,
            zoneAttempts: result.zoneAttempts,
            zoneDone: result.zone,
            boulderPoints: result.points
        }
        this.calculateResultPoints()
    }

    private fillScoreboard(results: Result[]) {
        results.forEach(result => this.updateScoreboard(result))
    }

    private calculateResultPoints() {
        Object.entries(this.resultsState).forEach(([player, playerScore]) => {
            this.resultsState[player].resultPoints = 0
            Object.entries(playerScore.boulders).forEach(([boulder, scoreCell]) => {
                this.resultsState[player].resultPoints += scoreCell.boulderPoints
            })
        })
    }
}
