import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UploadAiService {
  private baseUrl = 'http://localhost:3000/api/ai';

  constructor(private http: HttpClient) {}

  // رفع الملف + النص
  uploadFile(file: File, prompt: string): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('prompt', prompt);
    return this.http.post(`${this.baseUrl}/analyze`, formData);
  }
}
