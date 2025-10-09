// files.component.ts
import { Component, OnInit } from '@angular/core';
import { FileService } from '../../services/file.service';
@Component({
  selector: 'app-files',
  templateUrl: './files.component.html',
  styleUrls: ['./files.component.css'],
})
export class FilesComponent implements OnInit {
  files: any[] = [];

  constructor(private fileService: FileService) {}

  ngOnInit(): void {
    const token = localStorage.getItem('token'); // أو أي مكان خزنت فيه JWT
    if (token) {
      this.fileService.getFiles(token).subscribe({
        next: (res: any) => {
          this.files = res;
        },
        error: (err) => console.error(err),
      });
    }
  }
}
