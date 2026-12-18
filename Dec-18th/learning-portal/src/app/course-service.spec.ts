import { TestBed } from '@angular/core/testing';
import { CoursesService } from './course-service';

describe('CoursesService', () => {
  let service: CoursesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CoursesService);
  });

  it('filters categories without regard to case', () => {
    expect(service.getByCategory('development').map((course) => course.id)).toEqual([101, 103]);
    expect(service.getByCategory('unknown')).toEqual([]);
  });
});
