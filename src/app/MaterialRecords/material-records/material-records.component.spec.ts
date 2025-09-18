import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaterialRecordsComponent } from './material-records.component';

describe('MaterialRecordsComponent', () => {
  let component: MaterialRecordsComponent;
  let fixture: ComponentFixture<MaterialRecordsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaterialRecordsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MaterialRecordsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
