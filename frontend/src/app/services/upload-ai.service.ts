import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment'; // استيراد environment

@Injectable({
  providedIn: 'root',
})
export class UploadAiService {
  private analyzeUrl = `${environment.apiUrl}/api/ai/analyze`;
  private filesUrl = `${environment.apiUrl}/api/ai/files`;

  constructor(private http: HttpClient) {}

  uploadFile(file: File, prompt: string): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('prompt', prompt);

    const token = localStorage.getItem('token');
    const headers = token
      ? new HttpHeaders({ Authorization: `Bearer ${token}` })
      : undefined;

    return this.http.post(this.analyzeUrl, formData, { headers });
  }

  getFiles(token: string): Observable<any> {
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this.http.get(this.filesUrl, { headers });
  }

  downloadFile(url: string, token: string | null): Observable<Blob> {
    const headers = token
      ? new HttpHeaders({ Authorization: `Bearer ${token}` })
      : undefined;
    return this.http.get(url, { headers, responseType: 'blob' });
  }

  deleteFile(fileId: string) {
    const token = localStorage.getItem('token');
    const headers = token
      ? new HttpHeaders({ Authorization: `Bearer ${token}` })
      : undefined;
    return this.http.delete(`${this.filesUrl}/${fileId}`, { headers });
  }
}
