import { Routes } from '@angular/router';
import {TournamentCreate} from './tournament/tournament-create/tournament-create';
import {Scoreboard} from './tournament/scoreboard/scoreboard';

export const routes: Routes = [
    { path: '', component: Scoreboard},
    { path: 'create', component: TournamentCreate }
];
