import { Injectable, inject } from '@angular/core';
import { ApiService } from '../../core/api.service';
@Injectable({providedIn:'root'}) export class FeatureService { api=inject(ApiService); request(method:string,path:string,body?:any){return this.api.request(method,path,body);} }
