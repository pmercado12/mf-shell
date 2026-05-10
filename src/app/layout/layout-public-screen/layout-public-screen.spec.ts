import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LayoutPublicScreen } from './layout-public-screen';

describe('LayoutPublicScreen', () => {
  let component: LayoutPublicScreen;
  let fixture: ComponentFixture<LayoutPublicScreen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LayoutPublicScreen]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LayoutPublicScreen);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
