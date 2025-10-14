import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UploadAiService } from '../../services/upload-ai.service';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';

interface UploadedFile {
  _id: string;
  originalName: string;
  createdAt?: string;
}

@Component({
  selector: 'app-upload-ai',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './upload-ai.component.html',
  styleUrls: ['./upload-ai.component.css'],
})
export class UploadAiComponent implements OnInit {
  file: File | null = null;
  files: UploadedFile[] = [];
  prompt: string = '';
  report: string = '';
  pdfUrl: string | null = null;
  loading = false;
  isSidebarOpen = false;
  searchTerm: string = '';
  alertMessage: string = '';

  constructor(
    private uploadAiService: UploadAiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const token = localStorage.getItem('token');
    if (token) {
      this.uploadAiService.getFiles(token).subscribe({
        next: (res: any) => {
          this.files = res as UploadedFile[];
        },
        error: (err: any) => console.error(err),
      });
    }
  }

  get filteredFiles() {
    const term = (this.searchTerm ?? '').toLowerCase();
    return this.files.filter((file) =>
      (file.originalName ?? '').toLowerCase().includes(term)
    );
  }

  showAlert(message: string) {
    this.alertMessage = message;
    setTimeout(() => (this.alertMessage = ''), 2000);
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement | null;
    if (!input) return;

    if (input.files && input.files.length > 0) {
      const selectedFile = input.files[0];
      const allowedExtensions = ['csv', 'xls', 'xlsx'];
      const ext = selectedFile.name.split('.').pop()?.toLowerCase();
      if (!ext || !allowedExtensions.includes(ext)) {
        this.showAlert('Invalid file type. Allowed: CSV, XLS, XLSX');
        return;
      }
      this.file = selectedFile;
    }
  }

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  generateReport() {
    if (!this.file || !this.prompt.trim()) {
      return;
    }

    this.loading = true;

    this.uploadAiService.uploadFile(this.file, this.prompt).subscribe({
      next: (res: any) => {
        this.report = res.reportText || res.message;
        this.pdfUrl = res.fileId
          ? `${environment.apiUrl}/api/ai/files/${res.fileId}/download`
          : null;
        this.loading = false;
        console.log('API response:', res);

        if (res.fileId && this.file) {
          const newFile: UploadedFile = {
            _id: res.fileId,
            originalName: this.file.name.replace(/\.[^/.]+$/, '.pdf'),
            createdAt: new Date().toISOString(),
          };
          this.files.push(newFile);
        }
      },
      error: (err: any) => {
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
      next: (blob: Blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'report.pdf';
        a.click();
        setTimeout(() => window.URL.revokeObjectURL(url), 10000);
      },
      error: (err: any) => console.error(err),
    });
  }

  deleteFile(fileId: string) {
    if (!confirm('Are you sure you want to delete this file?')) return;

    this.uploadAiService.deleteFile(fileId).subscribe({
      next: () => {
        this.files = this.files.filter((f) => f._id !== fileId);
      },
      error: (err) => console.error(err),
    });
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

  downloadFile(fileId: string) {
    const token = localStorage.getItem('token');
    if (!token) return;

    const url = `${environment.apiUrl}/api/ai/files/${fileId}/download`;
    this.uploadAiService.downloadFile(url, token).subscribe({
      next: (blob: Blob) => {
        const objectUrl = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = objectUrl;
        a.download =
          this.files.find((f) => f._id === fileId)?.originalName ||
          'file.pdf';
        a.click();
        setTimeout(() => window.URL.revokeObjectURL(objectUrl), 10000);
      },
      error: (err) => console.error(err),
    });
  }

  viewFile(fileId: string) {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please login to view the file.');
      return;
    }

    const url = `${environment.apiUrl}/api/ai/files/${fileId}/download`;
    this.uploadAiService.downloadFile(url, token).subscribe({
      next: (blob: Blob) => {
        console.log('blob:', blob);

        const objectUrl = window.URL.createObjectURL(blob);
        const win = window.open(objectUrl, '_blank');
        if (!win) {
          window.location.href = objectUrl;
        }
        setTimeout(() => window.URL.revokeObjectURL(objectUrl), 15000);
      },
      error: (err) => {
        console.error('View file error:', err);
        alert('Cannot open file.');
      },
    });
  }
}
