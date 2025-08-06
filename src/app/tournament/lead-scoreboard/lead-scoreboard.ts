import {Component, OnDestroy, OnInit} from '@angular/core';
import {combineLatest, filter, Observable, Subscription} from 'rxjs';
import {Store} from '@ngrx/store';
import {selectPlayers, selectSelectedTournamentId} from '../../store/tournament.selector';
import {
    initializeLeadScoreboard, loadLeadResults, updateLeadScore
} from '../../store/leadScoreboard.actions';
import {TournamentService} from '../../services/tournament-service';
import {LeadScoreboardState} from '../../models/LeadScoreboardState.model';
import {selectLeadScoreboardState} from '../../store/leadScoreboard.selectors';

@Component({
    selector: 'app-lead-scoreboard',
    imports: [],
    templateUrl: './lead-scoreboard.html',
    standalone: true,
    styleUrl: './lead-scoreboard.css'
})
export class LeadScoreboard implements OnInit, OnDestroy {
    tournamentId$: Observable<string | null>
    playersState$: Observable<string[]>
    resultsState$: Observable<LeadScoreboardState>
    private subscriptions = new Subscription()

    constructor(
        private tournamentService: TournamentService,
        private store: Store
    ) {
        this.tournamentId$ = this.store.select(selectSelectedTournamentId)
        this.playersState$ = this.store.select(selectPlayers)
        this.resultsState$ = this.store.select(selectLeadScoreboardState)
    }

    ngOnInit() {
        const initSub = combineLatest([
            this.tournamentId$, this.playersState$
        ])
            .pipe(
                filter(([id, players]) => !!id && players.length > 0)
            )
            .subscribe(([tournamentId, players]) => {
                this.store.dispatch(initializeLeadScoreboard({ players }));
                console.log(players)
                this.tournamentService.connect(tournamentId as string);

                // Subscribe once the tournament is selected
                const resultSub = this.tournamentService.result$.subscribe(result => {
                    this.store.dispatch(updateLeadScore({ result }));
                });

                const resultsSub = this.tournamentService.results$.subscribe(results => {
                    this.store.dispatch(loadLeadResults({ results }));
                });

                this.subscriptions.add(resultSub);
                this.subscriptions.add(resultsSub);
            });

        this.subscriptions.add(initSub);
    }

    ngOnDestroy(): void {
        this.subscriptions?.unsubscribe()
    }


}
