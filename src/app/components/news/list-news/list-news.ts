import { Component, Input, OnInit } from '@angular/core';
import { StoryService } from '../../../services/story.service';
import { StoryModel } from '../../../models/story.model';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-list-news',
  imports: [MatCardModule, MatButtonModule, MatPaginatorModule, MatFormFieldModule, MatInputModule, FormsModule, MatIconModule],
  templateUrl: './list-news.html',
  styleUrl: './list-news.css',
})
export class ListNews implements OnInit {
  stories: StoryModel[] = [];
  filterStories: StoryModel[] = [];
  pageStories: StoryModel[] = [];

  totalStories = 0;
  pageSize = 5;
  currentPage = 0;
  filterTitle: string = "";
  constructor(private storyService: StoryService) { }

  applyFilters(newfilter: string): void {
    if (newfilter == '') {
      this.filterStories = this.stories;
      this.filterTitle = '';
    } else {
      this.filterStories = this.stories.filter((item: StoryModel) =>
        item.title.toLowerCase().includes(newfilter.toLowerCase())
      );
    }

    this.totalStories = this.filterStories.length;
    this.currentPage = 0;
    this.pageSize = 5;
    this.updatePageStories();
  }

  ngOnInit(): void {
    this.LoadStories();
  }

  LoadStories(): void {
    this.storyService.GetNewStories().subscribe(stories => {
      this.stories = stories;
      this.filterStories = stories;
      this.totalStories = this.stories.length;
      this.updatePageStories();
    });

  }

  onPageChange(event: PageEvent) {
    this.currentPage = event.pageIndex;
    this.pageSize = event.pageSize;
    this.updatePageStories();
  }
  
  updatePageStories() {
    let start = this.currentPage * this.pageSize;
    let end = start + this.pageSize
    this.pageStories = this.filterStories.slice(start, end)
  }

}

