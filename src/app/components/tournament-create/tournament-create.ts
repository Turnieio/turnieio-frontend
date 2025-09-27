import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';
import {HttpClient} from '@angular/common/http';
import {TournamentCreateModel} from '../../models/tournament/tournament.create.model';
import {firstValueFrom} from 'rxjs';
import {TournamentDto} from '../../models/tournament/tournamentDto.model';

@Component({
    selector: 'app-tournament-create',
    imports: [
        FormsModule
    ],
    templateUrl: './tournament-create.html',
    standalone: true,
    styleUrl: './tournament-create.css'
})
export class TournamentCreate {
    createUrl: string = `http://${window.location.host}/api/tournaments`

    tournament: TournamentCreateModel = {
        name: '',
        type: 'BOULDER',
        stage: 'QUALI',
        players: ['', ''],
        boulders: 4,
        moves: 30,
        days: 1,
        games: 3,
        finalFormat: 'CLASSIC'
    }

    constructor(private http: HttpClient) {}


    addPlayer() {
        this.tournament.players.push('')
    }

    removePlayer() {
        if (this.tournament.players.length > 1) {
            this.tournament.players.pop()
        }
    }

    async onSubmit() {
        const tournamentDto: TournamentDto = {
            ...this.tournament,
            boulders: Array.from({length: this.tournament.boulders}, (_, i) => i + 1)
        };
        try {
            const response = await firstValueFrom(this.http.post(this.createUrl, tournamentDto))
            console.log(response)
        } catch (error) {
            console.log(error)
        }
    }

}
