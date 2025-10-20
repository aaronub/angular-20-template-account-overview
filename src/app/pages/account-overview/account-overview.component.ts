import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { AppHeaderComponent } from '../../components/app-header/app-header.component';
import { FsaAccountCardComponent } from '../../components/fsa-account-card/fsa-account-card.component';
import { RecentTransactionsComponent } from '../../components/recent-transactions/recent-transactions.component';
import { PreviousPlanYearComponent } from '../../components/previous-plan-year/previous-plan-year.component';
import { FsaAccount, MockDataService } from '../../services/mock-data.service';

@Component({
  selector: 'app-account-overview',
  standalone: true,
  imports: [
    CommonModule,
    ButtonModule,
    AppHeaderComponent,
    FsaAccountCardComponent,
    RecentTransactionsComponent,
    PreviousPlanYearComponent
  ],
  templateUrl: './account-overview.component.html'
})
export class AccountOverviewComponent implements OnInit {
  accounts: FsaAccount[] = [];
  private mockDataService = new MockDataService();

  ngOnInit() {
    this.accounts = this.mockDataService.getFsaAccounts();
  }
}
