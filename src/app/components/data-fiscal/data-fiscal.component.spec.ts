import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataFiscalComponent } from './data-fiscal.component';

describe('DataFiscalComponent', () => {
  let component: DataFiscalComponent;
  let fixture: ComponentFixture<DataFiscalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataFiscalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataFiscalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
