import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ForeignAffiliate } from '../Model/foreign-affiliate.model';

@Injectable({
  providedIn: 'root'
})
export class ForeignAffiliateService {

  private apiUrl = 'https://localhost:5001/api/ForeignAffiliate';

  constructor(private http: HttpClient) {}

  getAll(): Observable<ForeignAffiliate[]> {
    return this.http.get<ForeignAffiliate[]>(this.apiUrl);
  }

  add(entity: ForeignAffiliate): Observable<ForeignAffiliate> {
    return this.http.post<ForeignAffiliate>(this.apiUrl, entity);
  }

  update(entity: ForeignAffiliate): Observable<any> {
    return this.http.put(`${this.apiUrl}/${entity.id}`, entity);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
