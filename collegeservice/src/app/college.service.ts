import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface College {
  id?: number;
  collegeName: string;
  location: string;
  university: string;
  totalDepartments: number;
  establishedYear: number;
  principalName: string;
  accreditation: string;
}

@Injectable({
  providedIn: 'root'
})
export class CollegeService {

  private apiUrl = 'http://localhost:8080/api/colleges';

  constructor(private http: HttpClient) {}

  getAll(): Observable<College[]> {
    return this.http.get<College[]>(this.apiUrl);
  }

  getById(id: number): Observable<College> {
    return this.http.get<College>(`${this.apiUrl}/${id}`);
  }

  create(college: College): Observable<College> {
    return this.http.post<College>(this.apiUrl, college);
  }

  update(id: number, college: College): Observable<College> {
    return this.http.put<College>(`${this.apiUrl}/${id}`, college);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
