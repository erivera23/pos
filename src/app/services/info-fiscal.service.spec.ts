import { TestBed } from '@angular/core/testing';

import { InfoFiscalService } from './info-fiscal.service';

describe('InfoFiscalService', () => {
  let service: InfoFiscalService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(InfoFiscalService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
