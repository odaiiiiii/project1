import { Component, OnInit } from '@angular/core';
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
export class UploadAiComponent implements OnInit {
  file: File | null = null;
  files: any[] = [];
  prompt: string = '';
  report: string = '';
  pdfUrl: string | null = null;
  loading = false;
  isSidebarOpen = false;
  searchTerm: string = '';

  constructor(
    private uploadAiService: UploadAiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const token = localStorage.getItem('token');
    if (token) {
      this.uploadAiService.getFiles(token).subscribe({
        next: (res: any) => {
          this.files = res;
        },
        error: (err: any) => console.error(err),
      });
    }
  }
  get filteredFiles() {
    return this.files.filter((file) =>
      file.originalName.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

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
    if (!this.file || !this.prompt.trim()) {
      alert('Please select a file and enter a prompt first.');
      return;
    }

    this.loading = true;

    this.uploadAiService.uploadFile(this.file, this.prompt).subscribe({
      next: (res: any) => {
        this.report = res.reportText || res.message;
        this.pdfUrl = res.fileId
          ? `http://localhost:3000/api/ai/files/${res.fileId}/download`
          : null;
        this.loading = false;

        if (res.fileId && this.file) {
          const newFile = {
            _id: res.fileId,
            originalName: this.file.name,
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
        window.URL.revokeObjectURL(url);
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
    if (!token) {
      return;
    }

    const url = `http://localhost:3000/api/ai/files/${fileId}/download`;
    this.uploadAiService.downloadFile(url, token).subscribe({
      next: (blob: Blob) => {
        const a = document.createElement('a');
        a.href = window.URL.createObjectURL(blob);
        a.download = 'report.pdf';
        a.click();
        window.URL.revokeObjectURL(a.href);
      },
      error: (err) => console.error(err),
    });
  }
}
