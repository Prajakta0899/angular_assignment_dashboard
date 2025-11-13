import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DropdownModule } from 'primeng/dropdown';
import { CalendarModule } from 'primeng/calendar';
import { NgApexchartsModule } from 'ng-apexcharts';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, DropdownModule, CalendarModule, NgApexchartsModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class DashboardComponent implements OnInit {
  filters = [
    { label: 'Last 7 Days', value: '7d' },
    { label: 'Last 30 Days', value: '30d' },
    { label: 'This Year', value: '1y' }
  ];
  selectedFilter = this.filters[0].value;
  selectedDate: Date | null = null;

  chartOptions: any;

  ngOnInit() {
    this.chartOptions = {
      series: [{ name: 'Revenue', data: [120, 200, 150, 320, 400, 280, 500] }],
      chart: { height: 350, type: 'line' as const, toolbar: { show: false } },
      dataLabels: { enabled: false },
      stroke: { curve: 'smooth' },
      title: { text: 'Weekly Revenue Overview', align: 'left' },
      xaxis: { categories: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'] }
    };
  }
}
