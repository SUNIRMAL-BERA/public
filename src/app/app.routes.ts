import { Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';
import { ForeignAffiliateComponent } from './components/foreign-affiliate/foreign-affiliate.component';
import { DividendsPaidComponent } from './components/dividends-paid/dividends-paid.component';
import { DividendsReceivedComponent } from './components/dividends-received/dividends-received.component';
import { RelationshipsComponent } from './components/relationships/relationships.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: 'entities', component: ForeignAffiliateComponent },
      { path: 'relationships', component: RelationshipsComponent },
      { path: 'dividends-paid', component: DividendsPaidComponent },
      { path: 'dividends-received', component: DividendsReceivedComponent },
      { path: '', redirectTo: 'entities', pathMatch: 'full' }
    ]
  }
];
