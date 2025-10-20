import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { SelectModule } from 'primeng/select';
import { FormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { PreviousPlanYearRecord, PlanDetails, MockDataService } from '../../services/mock-data.service';

@Component({
  selector: 'app-previous-plan-year',
  standalone: true,
  imports: [CommonModule, TableModule, SelectModule, FormsModule, DialogModule, ButtonModule],
  templateUrl: './previous-plan-year.component.html',
  styleUrls: ['./previous-plan-year.component.scss']
})
export class PreviousPlanYearComponent implements OnInit {
  records: PreviousPlanYearRecord[] = [];
  selectedYear: string = '01/01/2024 - 12/31/2024';
  yearOptions = [{ label: '01/01/2024 - 12/31/2024', value: '01/01/2024 - 12/31/2024' }];
  visible: boolean = false;
  planDetails: PlanDetails | null = null;

  private mockDataService = new MockDataService();

  ngOnInit() {
    this.records = this.mockDataService.getPreviousPlanYearRecords();
  }

  onRowClick(record: PreviousPlanYearRecord) {
    this.planDetails = record.planDetails || null;
    this.visible = true;
  }
}
