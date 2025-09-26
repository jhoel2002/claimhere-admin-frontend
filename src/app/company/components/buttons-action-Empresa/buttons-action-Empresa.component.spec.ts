import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ButtonsActionEmpresaComponent } from './buttons-action-Empresa.component';

describe('ButtonsActionComponent', () => {
  let component: ButtonsActionEmpresaComponent;
  let fixture: ComponentFixture<ButtonsActionEmpresaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ButtonsActionEmpresaComponent]
    });
    fixture = TestBed.createComponent(ButtonsActionEmpresaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
