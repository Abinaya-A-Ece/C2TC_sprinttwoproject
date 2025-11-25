import { Component } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';   // ⭐ ADD THIS

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HttpClientModule, FormsModule],   // ⭐ ADD HERE
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {

  colleges: any[] = [];

  collegeForm = {
    collegeName: '',
    location: '',
    university: '',
    totalDepartments: '',
    establishedYear: '',
    principalName: '',
    accreditation: ''
  };

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadColleges();
  }

  loadColleges() {
    this.http.get<any[]>('http://localhost:8080/api/colleges')
      .subscribe({
        next: (data) => this.colleges = data,
        error: (err) => console.log("GET error =", err)
      });
  }

  addCollege() {
    this.http.post('http://localhost:8080/api/colleges', this.collegeForm)
      .subscribe({
        next: () => {
          this.loadColleges();
          this.resetForm();
        },
        error: (err) => console.log("POST error =", err)
      });
  }

  deleteCollege(id: number) {
    this.http.delete(`http://localhost:8080/api/colleges/${id}`)
      .subscribe({
        next: () => this.loadColleges(),
        error: (err) => console.log("DELETE error =", err)
      });
  }

  resetForm() {
    this.collegeForm = {
      collegeName: '',
      location: '',
      university: '',
      totalDepartments: '',
      establishedYear: '',
      principalName: '',
      accreditation: ''
    };
  }
}
