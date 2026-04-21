import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DepositComponenet } from './deposit-componenet';

describe('DepositComponenet', () => {
  let component: DepositComponenet;
  let fixture: ComponentFixture<DepositComponenet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DepositComponenet],
    }).compileComponents();

    fixture = TestBed.createComponent(DepositComponenet);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
