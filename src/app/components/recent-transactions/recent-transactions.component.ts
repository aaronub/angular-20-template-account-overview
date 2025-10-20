import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { TagModule } from 'primeng/tag';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { Transaction, MockDataService } from '../../services/mock-data.service';

@Component({
  selector: 'app-recent-transactions',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    InputTextModule,
    ButtonModule,
    SelectModule,
    TagModule,
    IconFieldModule,
    InputIconModule
  ],
  templateUrl: './recent-transactions.component.html',
  styleUrls: ['./recent-transactions.component.scss']
})
export class RecentTransactionsComponent implements OnInit {
  transactions: Transaction[] = [];
  filteredTransactions: Transaction[] = [];

  searchText: string = '';
  showFilters: boolean = true;
  dateFilter: string = '';
  statusFilter: string = '';
  accountFilter: string = '';
  categoryFilter: string = '';
  descriptionFilter: string = '';
  amountFromFilter: number | null = null;
  amountToFilter: number | null = null;

  statusOptions = [
    { label: 'Any', value: '' },
    { label: 'Pending', value: 'Pending' },
    { label: 'Complete', value: 'Complete' }
  ];

  accountOptions = [
    { label: 'Any', value: '' },
    { label: 'HSA', value: 'HSA' },
    { label: 'Lifestyle FSA', value: 'Lifestyle FSA' },
    { label: 'Dependent Care FSA', value: 'Dependent Care FSA' },
    { label: 'Transit FSA', value: 'Transit FSA' }
  ];

  categoryOptions = [
    { label: 'Any', value: '' },
    { label: 'Contribution', value: 'Contribution' },
    { label: 'Pharmacy', value: 'Pharmacy' },
    { label: 'Distribution', value: 'Distribution' },
    { label: 'Medical', value: 'Medical' },
    { label: 'Dependent Care', value: 'Dependent Care' },
    { label: 'Interest', value: 'Interest' },
    { label: 'Commuter', value: 'Commuter' },
    { label: 'Dental', value: 'Dental' }
  ];

  private mockDataService = new MockDataService();

  ngOnInit() {
    this.transactions = this.mockDataService.getTransactions();
    this.filteredTransactions = [...this.transactions];
  }

  applyFilters() {
    this.filteredTransactions = this.transactions.filter(transaction => {
      const matchesSearch = !this.searchText ||
        transaction.description.toLowerCase().includes(this.searchText.toLowerCase()) ||
        transaction.account.toLowerCase().includes(this.searchText.toLowerCase()) ||
        transaction.category.toLowerCase().includes(this.searchText.toLowerCase());

      const matchesDate = !this.dateFilter || transaction.date.toLowerCase().includes(this.dateFilter.toLowerCase());
      const matchesStatus = !this.statusFilter || transaction.status === this.statusFilter;
      const matchesAccount = !this.accountFilter || transaction.account === this.accountFilter;
      const matchesCategory = !this.categoryFilter || transaction.category === this.categoryFilter;
      const matchesDescription = !this.descriptionFilter ||
        transaction.description.toLowerCase().includes(this.descriptionFilter.toLowerCase());

      const matchesAmountFrom = this.amountFromFilter === null || transaction.amount >= this.amountFromFilter;
      const matchesAmountTo = this.amountToFilter === null || transaction.amount <= this.amountToFilter;

      return matchesSearch && matchesDate && matchesStatus && matchesAccount && matchesCategory && matchesDescription && matchesAmountFrom && matchesAmountTo;
    });
  }

  clearFilters() {
    this.searchText = '';
    this.dateFilter = '';
    this.statusFilter = '';
    this.accountFilter = '';
    this.categoryFilter = '';
    this.descriptionFilter = '';
    this.amountFromFilter = null;
    this.amountToFilter = null;
    this.applyFilters();
  }

  getStatusSeverity(status: string): 'warn' | 'success' {
    return status === 'Pending' ? 'warn' : 'success';
  }

  toggleFilters() {
    this.showFilters = !this.showFilters;
  }
}
