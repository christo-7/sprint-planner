import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { StoryService } from '../../services/story.service';

@Component({
  selector: 'app-story-form',
  templateUrl: './story-form.component.html'
})
export class StoryFormComponent {
  name = '';
  point!: number;
  description = '';
  nameError = '';
  pointError = '';

  constructor(private storyService: StoryService, private router: Router) {}

  addStory() {
    this.nameError = ''; // Clear previous errors
    this.pointError = '';

    let hasError = false;

    if (!this.name) {
      this.nameError = 'Story name is required';
      hasError = true;
    }

    if (!this.point) {
      this.pointError = 'Story point is required';
      hasError = true;
    }

    if (hasError) {
      return;
    }

    // Check for duplicate story name
    const existingStories = this.storyService.getStories();
    const isDuplicate = existingStories.some(
      story => story.name.toLowerCase() === this.name.toLowerCase()
    );

    if (isDuplicate) {
      this.nameError = 'Story name already exists';
      return;
    }

    this.storyService.addStory({ 
      name: this.name, 
      point: this.point, 
      description: this.description 
    });
    this.router.navigate(['/stories']);
  }
  // Add this method
goToStories() {
  this.router.navigate(['/stories']);
}
}