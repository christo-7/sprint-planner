import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { StoryService } from '../../services/story.service';

@Component({
  selector: 'app-story-list',
  templateUrl: './story-list.component.html'
})
export class StoryListComponent implements OnInit {
  stories: any[] = [];

  constructor(private storyService: StoryService, private router: Router) {}

  ngOnInit() {
    this.stories = this.storyService.getStories();
  }

  deleteStory(index: number) {
    if (confirm('Are you sure you want to delete this story?')) {
      this.storyService.deleteStory(index);
      this.stories = this.storyService.getStories();
    }
  }

  clearAllStories() {
    if (confirm('Are you sure you want to delete all stories? This action cannot be undone.')) {
      this.storyService.clearStories();
      this.stories = this.storyService.getStories();
    }
  }

  goToAddStory() {
    this.router.navigate(['/add-story']);
  }

  goToSprintCalculator() {
    this.router.navigate(['/sprint-calculator']);
  }
}