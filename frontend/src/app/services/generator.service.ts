import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GeneratorService {

  private url = 'http://localhost:3000/generatecode';
  constructor(private http : HttpClient) { }

  generate(prompt: string, options?: any): Observable<{code:string}> {
    return this.http.post<{code:string}>(this.url, { prompt });
}
}
