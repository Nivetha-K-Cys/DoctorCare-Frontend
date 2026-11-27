import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PageState } from '../../core/page-state';
import { FeatureService } from './doctors.service';
@Component({selector:'app-doctors',standalone:true,imports:[CommonModule,FormsModule],templateUrl:'./doctors.component.html',styleUrl:'./doctors.component.css'})
export class DoctorsComponent extends PageState { service=inject(FeatureService); override api(method:string,path:string,body?:any){return this.service.request(method,path,body);} doctors:any[]=[]; specialties:any[]=[]; doctor:any={}; editDoctor=0; specialtyId=0;
ngOnInit(){this.run(async()=>{this.doctors=await this.api('GET','doctors');this.specialties=await this.api('GET','specialties');});}
setDoctor(d:any){this.doctor={fullName:d.fullName,email:d.email,phone:d.phone,qualification:d.qualification,experienceYears:d.experienceYears,consultationFee:d.consultationFee,specialtyId:d.specialtyId};this.editDoctor=d.id;}
filter(){this.run(async()=>{this.doctors=await this.api('GET','doctors'+(this.specialtyId?'?specialtyId='+this.specialtyId:''));});}
saveDoctor(){this.run(async()=>{await this.api(this.editDoctor?'PUT':'POST','doctors'+(this.editDoctor?'/'+this.editDoctor:''),this.doctor);this.doctor={};this.editDoctor=0;this.doctors=await this.api('GET','doctors');this.notice='Doctor saved';});}
remove(path:string){if(confirm('Confirm deletion?'))this.run(async()=>{await this.api('DELETE',path);this.doctors=await this.api('GET','doctors');this.notice='Deleted';});}
}