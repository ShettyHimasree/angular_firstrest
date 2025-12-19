import { TestBed } from '@angular/core/testing';

import { AddloansService } from './addloans.service';

describe('AddloansService', () => {
  let service: AddloansService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AddloansService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
