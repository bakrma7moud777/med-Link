import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoshetaComponent } from './rosheta.component';

describe('RoshetaComponent', () => {
  let component: RoshetaComponent;
  let fixture: ComponentFixture<RoshetaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RoshetaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RoshetaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
