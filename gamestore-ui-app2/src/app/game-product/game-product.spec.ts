import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GameProduct } from './game-product';

describe('GameProduct', () => {
  let component: GameProduct;
  let fixture: ComponentFixture<GameProduct>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GameProduct]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GameProduct);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
