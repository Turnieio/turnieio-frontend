import {Component} from '@angular/core';
import {Observable} from 'rxjs';
import {Store} from '@ngrx/store';
import {selectPlayers, selectSelectedTournament, selectSelectedTournamentId} from '../../store/tournament.selector';
import {
    initializeLeadScoreboard, loadLeadResults, updateLeadScore, updateLeadScoreRemote
} from '../../store/leadScoreboard.actions';
import {TournamentService} from '../../services/tournament-service';
import {LeadScoreboardState} from '../../models/LeadScoreboardState.model';
import {selectLeadScoreboardState} from '../../store/leadScoreboard.selectors';
import {AsyncPipe} from '@angular/common';
import {LeadScoreboardTable} from './lead-scoreboard-table/lead-scoreboard-table';
import {LeadResult} from '../../models/leadResult.model';
import {BaseScoreboardComponent} from '../BaseScoreboardComponent';
import {LeadEvent} from '../../models/events/LeadEvent';

@Component({
    selector: 'app-lead-scoreboard',
    templateUrl: './lead-scoreboard.html',
    styleUrls: ['./lead-scoreboard.css'],
    standalone: true,
    imports: [AsyncPipe, LeadScoreboardTable]
})
export class LeadScoreboard
    extends BaseScoreboardComponent<LeadEvent, LeadResult> {

    resultsState$: Observable<LeadScoreboardState>

    constructor(tournamentService: TournamentService, store: Store) {
        super(
            tournamentService,
            store
        )
        this.resultsState$ = store.select(selectLeadScoreboardState)
    }

    handleResult(event: LeadEvent) {
        this.scoreChanges$.next(event)
    }

    toDto(event: LeadEvent): LeadResult {
        return {
            type: 'LEAD',
            tournamentId: this.tournamentId,
            playerName: event.player,
            points: event.points
        }
    }

    initializeStore(players: string[]) {
        this.store.dispatch(initializeLeadScoreboard({ players }))
    }

    updateRemote(result: LeadResult) {
        this.store.dispatch(updateLeadScoreRemote({ result }))
    }

    subscribeResults() {
        const resultSub = this.tournamentService.result$.subscribe(result => {
            this.store.dispatch(updateLeadScore({ result }))
        })

        const resultsSub = this.tournamentService.results$.subscribe(results => {
            this.store.dispatch(loadLeadResults({ results }))
        })

        this.subscriptions.add(resultSub)
        this.subscriptions.add(resultsSub)
    }
}
