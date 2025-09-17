import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { SelectSymptomsComponent } from './components/select-symptoms/select-symptoms.component';
import { ResultsComponent } from './components/results/results.component';
import { AboutComponent } from './components/about/about.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'symptoms', component: SelectSymptomsComponent },
    { path: 'results', component: ResultsComponent },
    { path: 'about', component: AboutComponent },
    { path: '**', redirectTo: '' } // Wildcard route for a 404-like experience
];
