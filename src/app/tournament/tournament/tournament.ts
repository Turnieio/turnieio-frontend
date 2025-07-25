import {Component, OnInit} from '@angular/core';
import {TournamentService} from '../../services/tournament-service';
import {Scoreboard} from '../scoreboard/scoreboard';
import {TournamentModel} from '../../models/tournament.model';

@Component({
    selector: 'app-tournament',
    imports: [
        Scoreboard
    ],
    templateUrl: './tournament.html',
    standalone: true,
    styleUrl: './tournament.css'
})
export class Tournament implements OnInit {
    tournaments: TournamentModel[] = []
    tournamentId: string = ""
    playersState: string[] = []
    bouldersState: number[] = []

    constructor(private tournamentService: TournamentService) {}

    ngOnInit() {
        this.tournamentService.fetchTournaments()
            .subscribe(tournaments => this.tournaments = tournaments)
    }


    selectRoom(tournament: TournamentModel) {
        this.tournamentId = tournament.name
        this.playersState = tournament.players
        this.bouldersState = tournament.boulders
    }
}
