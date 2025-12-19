import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhotosCComponent } from './photos-c.component';

describe('PhotosCComponent', () => {
  let component: PhotosCComponent;
  let fixture: ComponentFixture<PhotosCComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PhotosCComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PhotosCComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
