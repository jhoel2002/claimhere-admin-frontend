import { Injectable } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';

@Injectable({
  providedIn: 'root',
})
export class SpinnerService {
  constructor(private spinnerService: NgxSpinnerService) {}

  public callSpinner(): void {
    this.spinnerService.show();
  }

  public stopSpinner(): void {
    this.spinnerService.hide();
  }
}
