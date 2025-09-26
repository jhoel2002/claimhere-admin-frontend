import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AcceptedEmpresaComponent } from './acceptedEmpresa.component';

describe('AcceptedComponent', () => {
  let component: AcceptedEmpresaComponent;
  let fixture: ComponentFixture<AcceptedEmpresaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AcceptedEmpresaComponent]
    });
    fixture = TestBed.createComponent(AcceptedEmpresaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
