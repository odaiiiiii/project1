import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UploadAiService {
  private apiUrl = 'http://localhost:3000/api/ai/analyze';

  constructor(private http: HttpClient) {}

  // رفع الملف مع prompt
  uploadFile(file: File, prompt: string): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('prompt', prompt);

    const token = localStorage.getItem('token');
    const headers = token ? new HttpHeaders({ Authorization: `Bearer ${token}` }) : undefined;

    return this.http.post(this.apiUrl, formData, { headers });
  }

  // تحميل الملف (PDF)
  downloadFile(url: string, token: string | null): Observable<Blob> {
    const headers = token ? new HttpHeaders({ Authorization: `Bearer ${token}` }) : undefined;
    return this.http.get(url, { headers, responseType: 'blob' });
  }
}
