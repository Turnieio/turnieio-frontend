import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Client, Message, over } from 'stompjs';
import SockJS from 'sockjs-client/dist/sockjs'
import {Observable, of, Subject, throwError} from 'rxjs';
import { Result } from '../models/result.model';
import {TournamentModel} from '../models/tournament.model';

@Injectable({ providedIn: 'root' })
export class TournamentService {
    private host = window.location.host
    private tempHost = "localhost:30080"
    private stompClient: Client | null = null
    private currentSubscription: any
    private tournamentId: string | null = null

    private resultSubject = new Subject<Result>()
    public result$ = this.resultSubject.asObservable()
    private resultsSubject = new Subject<Result[]>()
    public results$ = this.resultsSubject.asObservable()

    constructor(private http: HttpClient) {}

    fetchTournaments() {
        return this.http.get<TournamentModel[]>(`http://${this.tempHost}/api/tournaments/getAll`)
    }

    fetchScoreboard(tournamentId: string) {
        return this.http.get<Result[]>(`http://${this.tempHost}/api/scores/results/${tournamentId}`)
    }

    connect(tournamentId: string) {
        this.tournamentId = tournamentId

        if (this.stompClient && this.stompClient.connected) {
            this.unsubscribe()
        }

        if (!this.stompClient || !this.stompClient.connected) {
            const socket = new SockJS(`http://${this.tempHost}/ws-scoreboard`)
            this.stompClient = over(socket)
            this.stompClient.connect({}, () => this.subscribe(tournamentId))
        } else {
            this.subscribe(tournamentId)
        }
    }

    private subscribe(tournamentId: string) {
        if (this.stompClient) {
            this.currentSubscription = this.stompClient.subscribe(
                `/topic/results/${tournamentId}`,
                (message: Message) => {
                    const result = JSON.parse(message.body)
                    this.resultSubject.next(result)
                }
            )
            this.fetchScoreboard(tournamentId)
                .subscribe(results => this.resultsSubject.next(results))
        }
    }

    unsubscribe() {
        if (this.currentSubscription) {
            this.currentSubscription.unsubscribe()
        }
    }

    sendBoulderResult(result: Result): Observable<any> {
        if (this.stompClient && this.tournamentId) {
            try {
                this.stompClient.send(
                    `/app/result/update/${this.tournamentId}`,
                    {},
                    JSON.stringify(result)
                )
                return of({ success: true })
            } catch (err) {
                return throwError(() => err)
            }
        }
        return throwError(new Error('STOP error'))
    }
}
