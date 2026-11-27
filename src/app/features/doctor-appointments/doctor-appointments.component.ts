import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PageState } from '../../core/page-state';
import { FeatureService } from './doctor-appointments.service';
@Component({selector:'app-doctor-appointments',standalone:true,imports:[CommonModule,FormsModule],templateUrl:'./doctor-appointments.component.html',styleUrl:'./doctor-appointments.component.css'})
export class DoctorAppointmentsComponent extends PageState { service=inject(FeatureService); override api(method:string,path:string,body?:any){return this.service.request(method,path,body);} doctors:any[]=[]; specialties:any[]=[]; slots:any[]=[]; appointments:any[]=[]; doctorId=0; date=""; slotId=0; mode=1; notes=""; slot:any={}; user=JSON.parse(sessionStorage.getItem("user")||"null");page:string='Doctor appointments';
ngOnInit(){this.run(async()=>{this.doctors=await this.api('GET','doctors');this.specialties=await this.api('GET','specialties');});}
async fetchSlots(){this.slotId=0;this.slots=this.doctorId?await this.api('GET',`doctors/${this.doctorId}/availability`+(this.date?'?date='+this.date:'')):[];}
loadSlots(){this.run(()=>this.fetchSlots());}
saveSlot(){this.run(async()=>{await this.api('POST',`doctors/${this.doctorId}/availability`,{slotStart:new Date(this.slot.slotStart).toISOString(),slotEnd:new Date(this.slot.slotEnd).toISOString()});await this.fetchSlots();this.notice='Slot created';});}
book(){this.run(async()=>{await this.api('POST','appointments?patientId='+this.user.patientId,{doctorId:this.doctorId,availabilityId:this.slotId,mode:this.mode,notes:this.notes});await this.fetchSlots();this.notice='Appointment booked';});}
doctorAppointments(){this.run(async()=>{this.appointments=await this.api('GET','appointments/doctor/'+this.doctorId+(this.date?'?date='+this.date:''));});}
action(id:number,action:string){if(!confirm('Confirm '+action+'?'))return;this.run(async()=>{await this.api('PATCH',`appointments/${id}/${action}`);this.appointments=await this.api('GET',this.page==='My appointments'?'appointments/patient/'+this.user.patientId:'appointments/doctor/'+this.doctorId+(this.date?'?date='+this.date:''));this.notice='Appointment updated';});}
remove(path:string){if(confirm('Confirm deletion?'))this.run(async()=>{await this.api('DELETE',path);await this.fetchSlots();this.notice='Deleted';});}
}