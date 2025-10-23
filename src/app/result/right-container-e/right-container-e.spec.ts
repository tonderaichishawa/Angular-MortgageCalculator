import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RightContainerE } from './right-container-e';

describe('RightContainerE', () => {
  let component: RightContainerE;
  let fixture: ComponentFixture<RightContainerE>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RightContainerE]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RightContainerE);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
