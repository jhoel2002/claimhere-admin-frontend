import { Component, Input } from '@angular/core';
import { EvidenceService } from 'src/app/commons/services/evidence.service';
import { saveAs } from 'file-saver';
import { AlertService } from 'src/app/commons/services/alert.service';

@Component({
  selector: 'app-file-card',
  templateUrl: './file-card.component.html',
  styleUrls: ['./file-card.component.scss'],
})
export class FileCardComponent {
  @Input() evidence: any;

  constructor(
    private evidenceService: EvidenceService,
    private alertService: AlertService
  ) {}

  downloadFile(evidenceId: number) {
    this.evidenceService.downloadFile(evidenceId).subscribe({
      next: (blob) => {
        saveAs(blob, this.evidence.nombreFile);
      },
      error: (error) => {
        this.alertService.error({
          message: error,
        });
      },
    });
  }
}
