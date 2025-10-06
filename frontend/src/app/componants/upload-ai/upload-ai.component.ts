import { Component } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-upload-ai',
  templateUrl: './upload-ai.component.html',
  styleUrls: ['./upload-ai.component.css'],
  imports:[FormsModule,HttpClientModule]
})
export class UploadAiComponent {
  file: File | null = null;
  prompt: string = '';
  report: string = '';
  pdfUrl: string | null = null;
  loading = false;

  constructor(private http: HttpClient) {}

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const selectedFile = input.files[0];
      const allowedExtensions = ['csv', 'xls', 'xlsx'];
      const ext = selectedFile.name.split('.').pop()?.toLowerCase();
      if (!ext || !allowedExtensions.includes(ext)) {
        alert('Invalid file extension. Please use CSV or XLS/XLSX only.');
        return;
      }
      this.file = selectedFile;
    }
  }

  generateReport() {
    if (!this.file) {
      alert('Please select a file first.');
      return;
    }

    this.loading = true;
    const formData = new FormData();
    formData.append('datafile', this.file);
    formData.append('prompt', this.prompt);

    this.http.post<any>('/api/generate', formData).subscribe({
      next: (res) => {
        this.report = res.report || '';
        this.pdfUrl = res.pdfUrl || null;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        alert('An error occurred: '+ (err.error?.error || err.message));
        this.loading = false;
      },
    });
  }

  downloadPdf() {
    if (!this.pdfUrl) return;
    window.open(this.pdfUrl, '_blank');
  }
}
