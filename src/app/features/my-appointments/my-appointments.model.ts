export interface Appointment { id:number; patientId:number; doctorId:number; availabilityId:number; appointmentDate:string; status:1|2|3; mode:1|2; notes?:string; }
