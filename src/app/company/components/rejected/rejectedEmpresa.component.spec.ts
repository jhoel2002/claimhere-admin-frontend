import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RejectedEmpresaComponent } from './rejectedEmpresa.component';

describe('RejectedComponent', () => {
  let component: RejectedEmpresaComponent;
  let fixture: ComponentFixture<RejectedEmpresaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RejectedEmpresaComponent]
    });
    fixture = TestBed.createComponent(RejectedEmpresaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
