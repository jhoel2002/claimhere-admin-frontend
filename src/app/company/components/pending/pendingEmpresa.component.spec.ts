import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PendingEmpresaComponent } from './pendingEmpresa.component';

describe('PendingComponent', () => {
  let component: PendingEmpresaComponent;
  let fixture: ComponentFixture<PendingEmpresaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PendingEmpresaComponent]
    });
    fixture = TestBed.createComponent(PendingEmpresaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
