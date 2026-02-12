import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Country } from '../models/country.model';
import { Currency } from '../models/currency.model';

@Injectable({
  providedIn: 'root'
})
export class LookupService {

  private baseUrl = 'https://localhost:59820/api';

  constructor(private http: HttpClient) { }

  getCountries(): Observable<Country[]> {
    return this.http.get<Country[]>(`${this.baseUrl}/Countries/GetCountries`);
  }

  getCurrencies(): Observable<Currency[]> {
    return this.http.get<Currency[]>(`${this.baseUrl}/Currencies/GetCurrencies`);
  }
}
