// story.service.ts
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class StoryService {
  private stories: any[] = [];
  private sprint: any = null;

  addStory(story: any) {
    this.stories.push(story);
  }

  getStories() {
    return this.stories;
  }

  deleteStory(index: number) {
    this.stories.splice(index, 1);
  }

  clearStories() {
    this.stories = [];
  }

  generateSprint(name: string, points: number) {
    // simple logic: pick stories until sprint points are filled
    let selected: any[] = [];
    let total = 0;
    for (let s of this.stories) {
      if (total + s.point <= points) {
        selected.push(s);
        total += s.point;
      }
    }
    this.sprint = { name, points, stories: selected };
  }

  getSprint() {
    return this.sprint;
  }
}