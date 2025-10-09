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

  // جلب قائمة الملفات
  getFiles(token: string): Observable<any> {
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this.http.get('http://localhost:3000/api/ai/files', { headers });
  }

  // تحميل الملف (PDF)
  downloadFile(url: string, token: string | null): Observable<Blob> {
    const headers = token ? new HttpHeaders({ Authorization: `Bearer ${token}` }) : undefined;
    return this.http.get(url, { headers, responseType: 'blob' });
  }

deleteFile(fileId: string) {
  const token = localStorage.getItem('token');
  const headers = token ? new HttpHeaders({ Authorization: `Bearer ${token}` }) : undefined;
  return this.http.delete(`http://localhost:3000/api/ai/files/${fileId}`, { headers });
}



  
}
