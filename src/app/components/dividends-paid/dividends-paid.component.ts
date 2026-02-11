import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  imports: [CommonModule],
  selector: 'app-dividends-paid',
  templateUrl: './dividends-paid.component.html',
  styleUrls: ['./dividends-paid.component.css']
})
export class DividendsPaidComponent {
  dividends = [
    {
      title: 'Dividend 1',
      date: 'Aug 19, 2025',
      currency: 'GBP',
      amount: '1,234.67',
      equityClass: 'Common Shares - Class A',
      uft: 'No',
      preAcq: 'No',
      roc: 'No'
    },
    {
      title: 'Dividend 2',
      date: 'Oct 21, 2024',
      currency: 'CAD',
      amount: '2,110.00',
      equityClass: 'Common Shares - Class A',
      uft: 'Yes',
      preAcq: 'No',
      roc: 'No'
    }
  ];
}
