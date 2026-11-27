import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PageState } from '../../core/page-state';
import { FeatureService } from './dashboard.service';
@Component({selector:'app-dashboard',standalone:true,imports:[CommonModule,FormsModule],templateUrl:'./dashboard.component.html',styleUrl:'./dashboard.component.css'})
export class DashboardComponent extends PageState { service=inject(FeatureService); override api(method:string,path:string,body?:any){return this.service.request(method,path,body);} summary:any={};
ngOnInit(){this.run(async()=>{this.summary=await this.api('GET','dashboard/summary');});}

}