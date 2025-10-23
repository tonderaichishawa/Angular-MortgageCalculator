import { TestBed } from '@angular/core/testing';

import { DataBus } from './data-bus';

describe('DataBus', () => {
  let service: DataBus;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DataBus);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
