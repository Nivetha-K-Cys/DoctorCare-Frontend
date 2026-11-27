export interface AuthResponse { patientId:number; fullName:string; email:string; token:string; }
export interface LoginRequest { email:string; password:string; }
export interface RegisterRequest extends LoginRequest { fullName:string; phone?:string; }