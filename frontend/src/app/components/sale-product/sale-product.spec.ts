import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SaleProduct } from './sale-product';

describe('SaleProduct', () => {
  let component: SaleProduct;
  let fixture: ComponentFixture<SaleProduct>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SaleProduct],
    }).compileComponents();

    fixture = TestBed.createComponent(SaleProduct);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
