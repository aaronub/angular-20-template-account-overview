import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { MenuModule } from 'primeng/menu';
import { OverlayBadgeModule } from 'primeng/overlaybadge';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    ButtonModule,
    InputTextModule,
    IconFieldModule,
    InputIconModule,
    MenuModule,
    OverlayBadgeModule
  ],
  templateUrl: './app-header.component.html'
})
export class AppHeaderComponent {
  menuItems: MenuItem[] = [
    {
      label: 'Account Overview',
      icon: 'pi pi-home'
    },
    {
      label: 'My Accounts',
      icon: 'pi pi-wallet'
    },
    {
      label: 'Transactions',
      icon: 'pi pi-list'
    },
    {
      label: 'Submit a Claim',
      icon: 'pi pi-file'
    },
    {
      separator: true
    },
    {
      label: 'Reports',
      icon: 'pi pi-chart-pie'
    },
    {
      label: 'Settings',
      icon: 'pi pi-cog'
    },
    {
      label: 'Help',
      icon: 'pi pi-question-circle'
    }
  ];
}
