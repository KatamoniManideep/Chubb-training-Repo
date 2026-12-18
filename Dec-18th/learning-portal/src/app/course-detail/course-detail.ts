import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { CoursesService } from '../course-service';

@Component({
  selector: 'app-course-detail',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './course-detail.html',
})
export class CourseDetail {
  coursesService = inject(CoursesService);
  id = input<string>();

  course = computed(() => {
    const id = this.id();
    return id ? this.coursesService.getById(id) : undefined;
  });
}
