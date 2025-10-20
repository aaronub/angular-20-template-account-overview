import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { FsaAccount } from '../../services/mock-data.service';

@Component({
  selector: 'app-fsa-account-card',
  standalone: true,
  imports: [CommonModule, CardModule, TagModule],
  templateUrl: './fsa-account-card.component.html'
})
export class FsaAccountCardComponent {
  @Input() account!: FsaAccount;
}
