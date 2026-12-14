import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AddressManage } from './address-manage';

describe('AddressManage', () => {
  let component: AddressManage;
  let fixture: ComponentFixture<AddressManage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddressManage],
    }).compileComponents();

    fixture = TestBed.createComponent(AddressManage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
