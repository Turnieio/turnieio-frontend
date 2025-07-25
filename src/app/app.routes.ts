import { Routes } from '@angular/router';
import {TournamentCreate} from './tournament/tournament-create/tournament-create';
import {Scoreboard} from './tournament/scoreboard/scoreboard';
import {Tournament} from './tournament/tournament/tournament';

export const routes: Routes = [
    { path: '', component: Tournament},
    { path: 'create', component: TournamentCreate }
];
