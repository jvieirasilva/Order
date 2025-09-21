// src/app/services/producer.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Producer {
  id: number;
  address: string;
  city: string;
  state: string;
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProducerService {
  private apiUrl = 'http://localhost:8081/api/Producer';

  constructor(private http: HttpClient) {}

  createProducer(producer: Producer): Observable<any> {
    return this.http.post(this.apiUrl, producer);
  }
}
