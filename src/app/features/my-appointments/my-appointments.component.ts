import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PageState } from '../../core/page-state';
import { FeatureService } from './my-appointments.service';
@Component({selector:'app-my-appointments',standalone:true,imports:[CommonModule,FormsModule],templateUrl:'./my-appointments.component.html',styleUrl:'./my-appointments.component.css'})
export class MyAppointmentsComponent extends PageState { service=inject(FeatureService); override api(method:string,path:string,body?:any){return this.service.request(method,path,body);} page:string="My appointments"; appointments:any[]=[]; user=JSON.parse(sessionStorage.getItem("user")||"null"); doctorId=0; date="";
ngOnInit(){this.run(async()=>{this.appointments=await this.api('GET','appointments/patient/'+this.user.patientId);});}
action(id:number,action:string){if(!confirm('Confirm '+action+'?'))return;this.run(async()=>{await this.api('PATCH',`appointments/${id}/${action}`);this.appointments=await this.api('GET',this.page==='My appointments'?'appointments/patient/'+this.user.patientId:'appointments/doctor/'+this.doctorId+(this.date?'?date='+this.date:''));this.notice='Appointment updated';});}
}