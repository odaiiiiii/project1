import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HttpClientModule], // ✅ أضف HttpClientModule هنا
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'] // ✅ صححنا الاسم
})
export class AppComponent {
  title = 'AI-Powered';
}
