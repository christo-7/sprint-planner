import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { StoryService } from '../../services/story.service';

@Component({
  selector: 'app-sprint-view',
  templateUrl: './sprint-view.component.html'
})
export class SprintViewComponent implements OnInit {
  sprint: any;

  constructor(private storyService: StoryService,
    private router: Router
  ) {}

  ngOnInit() {
    this.sprint = this.storyService.getSprint();
  }

  goToStories() {
  this.router.navigate(['/stories']);
}
}

