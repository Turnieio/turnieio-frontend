import {Directive, OnDestroy, OnInit} from '@angular/core';
import {combineLatest, debounceTime, filter, Observable, Subject, Subscription} from 'rxjs';
import {TournamentModel} from '../models/tournament/tournament.model';
import {Store} from '@ngrx/store';
import {TournamentService} from '../services/tournament-service';
import {selectPlayers, selectSelectedTournament, selectSelectedTournamentId} from '../store/tournament/tournament.selector';
import {StoreOptions} from '../models/scoreboard/util/StoreOptions';

@Directive()
export abstract class BaseScoreboardComponent<TEvent, TResult> implements OnInit, OnDestroy {
    tournamentId$: Observable<string | null>
    selectedTournament$: Observable<TournamentModel | null>
    playersState$: Observable<string[]>
    protected tournamentId: string = ''
    protected tournamentType: string = ''
    protected subscriptions = new Subscription()
    protected scoreChanges$ = new Subject<TEvent>()

    protected constructor(
        protected tournamentService: TournamentService,
        protected store: Store
    ) {
        this.tournamentId$ = store.select(selectSelectedTournamentId)
        this.playersState$ = store.select(selectPlayers)
        this.selectedTournament$ = store.select(selectSelectedTournament)
    }

    abstract handleResult(event: TEvent): void
    abstract toDto(event: TEvent): TResult
    abstract initializeStore(players: string[],
                             options?: StoreOptions): void
    abstract updateRemote(result: TResult): void
    abstract subscribeResults(): void

    ngOnInit(): void {
        this.selectedTournament$.subscribe(tournament => {
            this.tournamentType = (tournament as TournamentModel).type
            this.tournamentId = (tournament as TournamentModel).name
        })

        const scoreDebounceSub = this.scoreChanges$
            .pipe(debounceTime(1000))
            .subscribe(event => {
                this.updateRemote(this.toDto(event))
            })

        this.subscriptions.add(scoreDebounceSub)

        const initSub = this.getInitObservable()
            .pipe(this.initFilter())
            .subscribe(values => this.handleInit(values))

        this.subscriptions.add(initSub)
    }

    protected getInitObservable() {
        return combineLatest({
            id: this.tournamentId$,
            players: this.playersState$,
            selectedTournament: this.selectedTournament$
        })
    }

    protected initFilter() {
        switch (this.tournamentType) {
            case "BOULDER":
                return filter(({id, players, boulders, selectedTournament}: any) =>
                    !!id && players.length > 0 && boulders.length > 0 && !!selectedTournament)
            case "TFT":
                return filter(({id, players, selectedTournament}: any) =>
                    !!id && players.length > 0 && !!selectedTournament)
            case "LEAD":
            default:
                return filter(({id, players, selectedTournament}: any) =>
                !!id && players.length > 0 && !!selectedTournament)
        }
    }

    protected handleInit(values: any): void {
        this.initializeStore(values.players)
        this.tournamentService.connect(this.tournamentId, this.tournamentType)
        this.subscribeResults()
    }

    ngOnDestroy(): void {
        this.subscriptions.unsubscribe();
    }
}
