import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ButtonsActionComponent } from './buttons-action.component';

describe('ButtonsActionComponent', () => {
  let component: ButtonsActionComponent;
  let fixture: ComponentFixture<ButtonsActionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ButtonsActionComponent]
    });
    fixture = TestBed.createComponent(ButtonsActionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
