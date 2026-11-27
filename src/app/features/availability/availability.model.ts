export interface Availability { id:number; doctorId:number; slotStart:string; slotEnd:string; isBooked:boolean; }
export interface AppointmentRequest { doctorId:number; availabilityId:number; mode:1|2; notes?:string; }
