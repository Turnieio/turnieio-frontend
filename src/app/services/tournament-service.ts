import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Client, IMessage } from '@stomp/stompjs';
import SockJS from 'sockjs-client/dist/sockjs'
import {Observable, of, Subject, throwError} from 'rxjs';
import {TournamentModel} from '../models/tournament/tournament.model';
import {AnyResult} from '../models/scoreboard/results/AnyResult';

@Injectable({ providedIn: 'root' })
export class TournamentService {
    private host = window.location.host
    private stompClient: Client | null = null
    private currentSubscription: any
    private tournamentId: string | null = null
    private tournamentType: string | null = null

    private resultSubject = new Subject<AnyResult>()
    public result$ = this.resultSubject.asObservable()
    private resultsSubject = new Subject<AnyResult[]>()
    public results$ = this.resultsSubject.asObservable()

    constructor(private http: HttpClient) {}

    fetchTournaments() {
        return this.http.get<TournamentModel[]>(`http://${this.host}/api/tournaments/getAll`)
    }

    fetchScoreboard(tournamentId: string) {
        return this.http.get<AnyResult[]>(`http://${this.host}/api/scores/results/${tournamentId}`)
    }

    //TODO: remove tournamentType - no needed (backend handles any result)
    connect(tournamentId: string, tournamentType: string) {
        this.tournamentId = tournamentId
        this.tournamentType = tournamentType

        if (this.stompClient) {
            this.stompClient.deactivate()
            this.unsubscribe()
        }

        this.stompClient = new Client({
            webSocketFactory: () => new SockJS(`http://${this.host}/ws-scoreboard`),
            reconnectDelay: 5000
            // debug: (msg: string) => {
            //     console.log(msg)
            // }
        })

        this.stompClient.onConnect = () => {
            this.subscribe(tournamentId)
        }

        this.stompClient.activate()
    }

    private subscribe(tournamentId: string) {
        if (this.stompClient) {
            this.currentSubscription = this.stompClient.subscribe(
                `/topic/results/${tournamentId}`,
                (message: IMessage) => {
                    const result = JSON.parse(message.body)
                    this.resultSubject.next(result)
                })
            }

            this.fetchScoreboard(tournamentId)
                .subscribe(results => this.resultsSubject.next(results))
    }

    unsubscribe() {
        if (this.currentSubscription) {
            this.currentSubscription.unsubscribe()
        }
    }

    sendAnyResult(result: AnyResult): Observable<any> {
        if (this.stompClient && this.tournamentId) {
            try {
                this.stompClient.publish({
                    destination: `/app/result/update/${this.tournamentId}`,
                    body: JSON.stringify(result)
            })
                return of({ success: true })
            } catch (err) {
                return throwError(() => err)
            }
        }
        return throwError(new Error('STOP error'))
    }
}
