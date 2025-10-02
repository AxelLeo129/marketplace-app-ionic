import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, lastValueFrom } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class HttpService {

  constructor(
    private http: HttpClient
  ) { }

  get(url: string, data?: any) {
    return this.http.get<any>(environment.serverBaseUrl + url, { params: data });
  }

  post(url: string, data: any, formData = false) {
    if(!formData) {
      data = new HttpParams({
        fromObject: data
      });
    }
    return this.http.post<any>(environment.serverBaseUrl + url, data);
  }

  put(url: string, data: any, formData = false) {
    if(!formData) {
      data = new HttpParams({
        fromObject: data
      });
    }
    return this.http.put<any>(environment.serverBaseUrl + url, data);
  }

  patch(url: string, data: any, formData = false) {
    if(!formData) {
      data = new HttpParams({
        fromObject: data
      });
    }
    return this.http.patch<any>(environment.serverBaseUrl + url, data);
  }

  delete(url: string) {
    return this.http.delete<any>(environment.serverBaseUrl + url);
  }

  lastValueFrom(value: Observable<any>) {
    return lastValueFrom(value);
  }
}
