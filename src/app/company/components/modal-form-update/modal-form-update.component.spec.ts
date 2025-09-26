import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalFormUpdateComponent } from './modal-form-update.component';

describe('ModalFormUpdateComponent', () => {
  let component: ModalFormUpdateComponent;
  let fixture: ComponentFixture<ModalFormUpdateComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModalFormUpdateComponent]
    });
    fixture = TestBed.createComponent(ModalFormUpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
