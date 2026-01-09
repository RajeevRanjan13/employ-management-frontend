import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../service/employee.service';
import { Employee } from '../model/employee';

@Component({
  selector: 'app-employee',
  imports: [CommonModule,FormsModule],
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.css'
})
export class EmployeeComponent implements OnInit {

  employees: Employee[] = [];
  employee: Employee = { name: '', email: '', department: '' };

  constructor(private service: EmployeeService) {}

  ngOnInit() {
    this.loadEmployees();
  }

  loadEmployees() {
    this.service.getAll().subscribe(data => this.employees = data);
  }

  save() {
    this.service.create(this.employee).subscribe(() => {
      this.employee = { name: '', email: '', department: '' };
      this.loadEmployees();
    });
  }

  delete(id: number) {
    this.service.delete(id).subscribe(() => this.loadEmployees());
  }

}
