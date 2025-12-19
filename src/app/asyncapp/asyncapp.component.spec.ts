import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AsyncappComponent } from './asyncapp.component';

describe('asyncappComponent', () => {
  let component: AsyncappComponent;
  let fixture: ComponentFixture<AsyncappComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AsyncappComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AsyncappComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
