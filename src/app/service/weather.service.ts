import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
constructor(private http:HttpClient){}
getCityDetails(city:string):Observable<any>{
  return this.http.get(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);
}
getWeather(lat:any,lon:any):Observable<any>{
return this.http.get(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max,temperature_2m_min&forecast_days=5&timezone=auto`);
}
}
