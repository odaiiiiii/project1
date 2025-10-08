import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UploadAiService } from '../../services/upload-ai.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-upload-ai',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './upload-ai.component.html',
  styleUrls: ['./upload-ai.component.css'],
})
export class UploadAiComponent {
  file: File | null = null;
  prompt: string = '';
  report: string = '';
  pdfUrl: string | null = null;
  loading = false;
  isSidebarOpen = false;

  constructor(
    private uploadAiService: UploadAiService,
    private router: Router
  ) {}

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const selectedFile = input.files[0];
      const allowedExtensions = ['csv', 'xls', 'xlsx'];
      const ext = selectedFile.name.split('.').pop()?.toLowerCase();
      if (!ext || !allowedExtensions.includes(ext)) {
        alert('Invalid file type. Allowed: CSV, XLS, XLSX');
        return;
      }
      this.file = selectedFile;
    }
  }
  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

generateReport() {
  if (!this.file) {
    alert('Please select a file first.');
    return;
  }

  this.loading = true;

  this.uploadAiService.uploadFile(this.file, this.prompt).subscribe({
    next: (res) => {
      console.log('API response:', res);
      this.report = res.reportText || res.message;
      this.pdfUrl = res.fileId 
        ? `http://localhost:3000/api/ai/files/${res.fileId}/download` 
        : null;
      this.loading = false;
    },
    error: (err) => {
      console.error('API error:', err);
      alert('Error: ' + (err.error?.error || err.message));
      this.loading = false;
    },
  });
}


downloadPdf() {
  if (!this.pdfUrl) return;

  const token = localStorage.getItem('token');
  this.uploadAiService.downloadFile(this.pdfUrl, token).subscribe({
    next: (blob) => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'report.pdf';
      a.click();
      window.URL.revokeObjectURL(url);
    },
    error: (err) => console.error(err)
  });
}

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}
