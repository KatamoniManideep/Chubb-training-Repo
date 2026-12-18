import { Injectable } from '@angular/core';

export interface Course {
  id: number;
  name: string;
  category: 'Development' | 'Cloud' | 'Database';
  durationHours: number;
  feeInr: number;
  description: string;
}

@Injectable({ providedIn: 'root' })
export class CoursesService {
  private readonly courses: readonly Course[] = [
    { id: 101, name: 'Angular Fundamentals', category: 'Development', durationHours: 40, feeInr: 5000, description: 'Components, routing, DI, and reactive state.' },
    { id: 102, name: 'Azure Fundamentals', category: 'Cloud', durationHours: 24, feeInr: 4000, description: 'Core cloud concepts, IAM, compute, and networking.' },
    { id: 103, name: 'Python Programming', category: 'Development', durationHours: 30, feeInr: 3500, description: 'Syntax, data structures, modules, and scripting.' },
    { id: 104, name: 'AWS Fundamentals', category: 'Cloud', durationHours: 25, feeInr: 4500, description: 'EC2, S3, IAM, and foundational architecture.' },
    { id: 105, name: 'SQL Fundamentals', category: 'Database', durationHours: 20, feeInr: 3000, description: 'Joins, aggregations, indexes, and transactions.' },
    { id: 106, name: 'MongoDB', category: 'Database', durationHours: 15, feeInr: 2500, description: 'Document modeling, CRUD, and aggregation pipelines.' },
  ];

  getAll(): readonly Course[] {
    return this.courses;
  }

  getByCategory(category: string): Course[] {
    const target = category.toLowerCase();
    return this.courses.filter((c) => c.category.toLowerCase() === target);
  }

  getById(id: string): Course | undefined {
    return this.courses.find((course) => String(course.id) === id);
  }
}
