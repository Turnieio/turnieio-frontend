import { Routes } from '@angular/router';
import {TournamentCreate} from './components/tournament-create/tournament-create';
import {BoulderScoreboard} from './components/boulder-scoreboard/boulder-scoreboard';
import {Tournament} from './components/tournament/tournament';

export const routes: Routes = [
    { path: '', component: Tournament},
    { path: 'create', component: TournamentCreate }
];
