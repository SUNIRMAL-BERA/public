import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { HttpClientModule } from '@angular/common/http';

import { ForeignAffiliateService } from '../../Services/foreign-affiliate.service';
import { ForeignAffiliate } from '../../Model/foreign-affiliate.model';
import { AddEntityDialogComponent } from '../add-entity-dialog/add-entity-dialog.component';

@Component({
  selector: 'app-foreign-affiliate',
  standalone: true,
  templateUrl: './foreign-affiliate.component.html',
  styleUrls: ['./foreign-affiliate.component.css'],
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatDialogModule,
    HttpClientModule
  ]
})
export class ForeignAffiliateComponent implements OnInit {

  affiliates: ForeignAffiliate[] = [];

  displayedColumns: string[] = [
    'entityName',
    'country',
    'currency',
    'dateBecameFA'
  ];

  constructor(
    private service: ForeignAffiliateService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.service.getAll().subscribe(data => {
      this.affiliates = data;
    });
  }

  openAddDialog() {
    const dialogRef = this.dialog.open(AddEntityDialogComponent, {
      width: '450px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const newEntity: ForeignAffiliate = {
          id: 0,
          isActive: true,
          ...result
        };

        this.service.add(newEntity).subscribe(() => {
          this.loadData(); // reload instantly
        });
      }
    });
  }
}
