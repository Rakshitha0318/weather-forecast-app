import { Component, OnInit } from '@angular/core';
import { WeatherService } from '../service/weather.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './weather.component.html',
  styleUrl: './weather.component.css'
})
export class WeatherComponent implements OnInit {
forecast:any
city:string=""
loading=false
 constructor(private weatherService:WeatherService) { }
 ngOnInit(): void {
   
 }
searchWeather(){
  this.loading=true
 this.weatherService.getCityDetails(this.city).subscribe({
  next:(data)=>{
    const lat=data.results[0].latitude;
    const lon=data.results[0].longitude;
    this.weatherService.getWeather(lat,lon).subscribe({
      next:(data)=>{
        this.forecast=data.daily
      this.loading=false
      }
    })
  }
 })
}

 
}
