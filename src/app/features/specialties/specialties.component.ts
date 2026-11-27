import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PageState } from '../../core/page-state';
import { FeatureService } from './specialties.service';
@Component({selector:'app-specialties',standalone:true,imports:[CommonModule,FormsModule],templateUrl:'./specialties.component.html',styleUrl:'./specialties.component.css'})
export class SpecialtiesComponent extends PageState { service=inject(FeatureService); override api(method:string,path:string,body?:any){return this.service.request(method,path,body);} specialties:any[]=[]; specialty:any={}; editSpecialty=0;
ngOnInit(){this.run(async()=>{this.specialties=await this.api('GET','specialties');});}
setSpecialty(s:any){this.specialty={name:s.name,description:s.description};this.editSpecialty=s.id;}
saveSpecialty(){this.run(async()=>{await this.api(this.editSpecialty?'PUT':'POST','specialties'+(this.editSpecialty?'/'+this.editSpecialty:''),this.specialty);this.specialty={};this.editSpecialty=0;this.specialties=await this.api('GET','specialties');this.notice='Specialty saved';});}
remove(path:string){if(confirm('Confirm deletion?'))this.run(async()=>{await this.api('DELETE',path);this.specialties=await this.api('GET','specialties');this.notice='Deleted';});}
}