import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { CoursesService } from '../course-service';

@Component({
  selector: 'app-courses-list',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './course-list.html',
})
export class CourseList {
  coursesService = inject(CoursesService);
  category = input<string>();

  selectedCategory = computed(() => this.category() || 'All');

  filteredCourses = computed(() => {
    const active = this.selectedCategory();
    return active === 'All'
      ? this.coursesService.getAll()
      : this.coursesService.getByCategory(active);
  });
}
