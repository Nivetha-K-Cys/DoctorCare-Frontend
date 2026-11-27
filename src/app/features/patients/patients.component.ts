import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PageState } from '../../core/page-state';
import { FeatureService } from './patients.service';

@Component({
  selector: 'app-patients',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './patients.component.html',
  styleUrl: './patients.component.css'
})
export class PatientsComponent extends PageState {

  page = 'Patient lookup';

  service = inject(FeatureService);

  override api(method: string, path: string, body?: any) {
    return this.service.request(method, path, body);
  }

  patient: any = null;
  patientId = 0;

  lookup() {
    this.run(async () => {
      this.patient = await this.api(
        'GET',
        'patients/' + this.patientId
      );
    });
  }
}