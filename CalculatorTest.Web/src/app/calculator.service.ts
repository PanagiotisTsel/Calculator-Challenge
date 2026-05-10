import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';
import { Observable } from 'rxjs';

export interface CalculatorRequest {
  start: number;
  amount: number;
}

export interface OperationResult {
  result: number;
}

@Injectable({
  providedIn: 'root'
})
export class CalculatorService {
  private baseUrl = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  add(start: number, amount: number): Observable<OperationResult> {
    const body: CalculatorRequest = { start, amount };
    return this.http.post<OperationResult>(`${this.baseUrl}/api/calculator/add`, body);
  }

  subtract(start: number, amount: number): Observable<OperationResult> {
    const body: CalculatorRequest = { start, amount };
    return this.http.post<OperationResult>(`${this.baseUrl}/api/calculator/subtract`, body);
  }
}

