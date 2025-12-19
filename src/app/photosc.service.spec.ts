import { TestBed } from '@angular/core/testing';

import { PhotoscService } from './photosc.service';

describe('PhotoscService', () => {
  let service: PhotoscService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PhotoscService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
