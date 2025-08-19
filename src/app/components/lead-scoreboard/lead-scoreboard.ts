import {Component} from '@angular/core';
import {Observable} from 'rxjs';
import {Store} from '@ngrx/store';
import {
    initializeLeadScoreboard, loadLeadResults, updateLeadScore, updateLeadScoreRemote
} from '../../store/scoreboard/actions/leadScoreboard.actions';
import {TournamentService} from '../../services/tournament-service';
import {LeadScoreboardState} from '../../models/scoreboard/state/LeadScoreboardState.model';
import {selectLeadScoreboardState} from '../../store/scoreboard/selectors/leadScoreboard.selectors';
import {AsyncPipe} from '@angular/common';
import {LeadTable} from './lead-table/lead-table';
import {LeadResult} from '../../models/scoreboard/results/leadResult.model';
import {BaseScoreboardComponent} from '../BaseScoreboardComponent';
import {LeadEvent} from '../../models/scoreboard/events/LeadEvent';
import {LeadLeaderboard} from './lead-leaderboard/lead-leaderboard';

@Component({
    selector: 'app-lead-scoreboard',
    templateUrl: './lead-scoreboard.html',
    styleUrls: ['./lead-scoreboard.css'],
    standalone: true,
    imports: [AsyncPipe, LeadTable, LeadLeaderboard]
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
            const leadResult = result as LeadResult
            this.store.dispatch(updateLeadScore({ result: leadResult }))
        })

        const resultsSub = this.tournamentService.results$.subscribe(results => {
            const leadResults = results as LeadResult[]
            this.store.dispatch(loadLeadResults({ results: leadResults }))
        })

        this.subscriptions.add(resultSub)
        this.subscriptions.add(resultsSub)
    }
}
