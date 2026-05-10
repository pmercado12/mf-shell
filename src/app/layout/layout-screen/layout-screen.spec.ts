import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LayoutScreen } from './layout-screen';

describe('LayoutScreen', () => {
  let component: LayoutScreen;
  let fixture: ComponentFixture<LayoutScreen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LayoutScreen]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LayoutScreen);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
