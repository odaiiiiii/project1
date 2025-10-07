import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UploadAiService {
  private baseUrl = 'http://localhost:3000/api/ai';

  constructor(private http: HttpClient) {}

  uploadFile(file: File, prompt: string): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('prompt', prompt);

    const token = localStorage.getItem('token');
    const headers = token ? new HttpHeaders({
      'Authorization': `Bearer ${token}`
    }) : undefined;

    return this.http.post(`${this.baseUrl}/analyze`, formData, { headers });
  }
}
