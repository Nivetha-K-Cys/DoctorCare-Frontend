import { Component } from '@angular/core'; import { CommonModule } from '@angular/common'; import { AuthComponent } from './features/auth/auth.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { DoctorsComponent } from './features/doctors/doctors.component';
import { SpecialtiesComponent } from './features/specialties/specialties.component';
import { AvailabilityComponent } from './features/availability/availability.component';
import { BookingComponent } from './features/booking/booking.component';
import { DoctorAppointmentsComponent } from './features/doctor-appointments/doctor-appointments.component';
import { MyAppointmentsComponent } from './features/my-appointments/my-appointments.component';
import { PatientsComponent } from './features/patients/patients.component';
@Component({selector:'app-root',standalone:true,imports:[CommonModule,AuthComponent,DashboardComponent,DoctorsComponent,SpecialtiesComponent,AvailabilityComponent,BookingComponent,DoctorAppointmentsComponent,MyAppointmentsComponent,PatientsComponent],templateUrl:'./app.component.html',styleUrl:'./app.component.css'}) export class AppComponent { user:any=JSON.parse(sessionStorage.getItem('user')||'null'); page='Dashboard'; pages=['Dashboard', 'Doctors', 'Specialties', 'Availability', 'Book appointment', 'Doctor appointments', 'My appointments', 'Patient lookup']; go(p:string){this.page=p;} logout(){sessionStorage.removeItem('user');this.user=null;this.page='Dashboard';} }