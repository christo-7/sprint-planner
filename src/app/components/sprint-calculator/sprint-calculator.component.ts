import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { StoryService } from '../../services/story.service';

@Component({
  selector: 'app-sprint-calculator',
  templateUrl: './sprint-calculator.component.html'
})
export class SprintCalculatorComponent {
  name = '';
  points!: number;

  constructor(private storyService: StoryService, private router: Router) {}

  generateSprint() {
    this.storyService.generateSprint(this.name, this.points);
    this.router.navigate(['/sprint-view']);
  }

  goToStories() {
  this.router.navigate(['/stories']);
}
}
