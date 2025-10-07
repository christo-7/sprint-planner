import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StoryListComponent } from './components/story-list/story-list.component';
import { StoryFormComponent } from './components/story-form/story-form.component';
import { SprintCalculatorComponent } from './components/sprint-calculator/sprint-calculator.component';
import { SprintViewComponent } from './components/sprint-view/sprint-view.component';

const routes: Routes = [
  { path: '', redirectTo: 'stories', pathMatch: 'full' },
  { path: 'stories', component: StoryListComponent },
  { path: 'add-story', component: StoryFormComponent },
  { path: 'sprint-calculator', component: SprintCalculatorComponent },
  { path: 'sprint-view', component: SprintViewComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
