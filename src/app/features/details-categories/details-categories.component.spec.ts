import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailsCategoriesComponent } from './details-categories.component';

describe('DetailsCategoriesComponent', () => {
  let component: DetailsCategoriesComponent;
  let fixture: ComponentFixture<DetailsCategoriesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailsCategoriesComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DetailsCategoriesComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
