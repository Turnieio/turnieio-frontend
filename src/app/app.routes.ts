import { Routes } from '@angular/router';
import {TournamentCreate} from './components/tournament-create/tournament-create';
import {Scoreboard} from './components/boulder-scoreboard/scoreboard';
import {Tournament} from './components/tournament/tournament';

export const routes: Routes = [
    { path: '', component: Tournament},
    { path: 'create', component: TournamentCreate }
];
