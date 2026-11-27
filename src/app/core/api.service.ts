import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
@Injectable({providedIn:'root'}) export class ApiService { http=inject(HttpClient); request(method:string,path:string,body?:any):Promise<any>{return firstValueFrom(this.http.request(method,'/api/'+path,{body}));} }
