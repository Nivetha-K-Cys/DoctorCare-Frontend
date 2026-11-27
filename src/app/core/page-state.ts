import { inject } from '@angular/core';
import { ApiService } from './api.service';
export class PageState { client=inject(ApiService); error=''; notice=''; busy=false; detail:any=null; api(method:string,path:string,body?:any){return this.client.request(method,path,body);}
async run(fn:()=>Promise<void>){this.error='';this.notice='';this.busy=true;try{await fn();}catch(e:any){this.error=e.error?.message||Object.values(e.error?.errors||{}).flat().join(' ')||e.message||'Request failed';}finally{this.busy=false;}}
view(path:string){this.run(async()=>{this.detail=await this.api('GET',path);});}
}