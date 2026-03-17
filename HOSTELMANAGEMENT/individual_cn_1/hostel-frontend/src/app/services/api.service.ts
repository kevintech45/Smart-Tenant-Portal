import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  studentUrl = "https://localhost:7209/api/Student";
  complaintUrl = "https://localhost:7209/api/Complaint";
  feesUrl="https://localhost:7209/api/Fees";
  canteenUrl="https://localhost:7209/api/Canteen";
  leaveUrl="https://localhost:7209/api/Leave";
  noticeUrl="https://localhost:7209/api/Notice";
  courierUrl="https://localhost:7209/api/Courier";

  constructor(private http: HttpClient) {}

  // STUDENT APIs
  getStudents() {
    return this.http.get(this.studentUrl);
  }

  addStudent(data:any) {
    return this.http.post(this.studentUrl, data);
  }

  updateStudent(id:number, data:any) {
    return this.http.put(this.studentUrl + "/" + id, data);
  }

  deleteStudent(id:number) {
    return this.http.delete(this.studentUrl + "/" + id);
  }

  // COMPLAINT APIs
  getComplaints(){
    return this.http.get(this.complaintUrl);
  }

  addComplaint(data:any){
    return this.http.post(this.complaintUrl,data);
  }
  // ROOM APIs

  roomUrl = "https://localhost:7209/api/Room";

  getRooms(){
    return this.http.get(this.roomUrl);
  }

  addRoom(data:any){
    return this.http.post(this.roomUrl,data);
  }
  visitorUrl = "https://localhost:7209/api/Visitor";

  // VISITOR APIs

  getVisitors(){
    return this.http.get(this.visitorUrl);
  }

  addVisitor(data:any){
    return this.http.post(this.visitorUrl,data);
  }

  getFees(){ return this.http.get(this.feesUrl); }
  addFees(data:any){ return this.http.post(this.feesUrl,data); }

 getMenus(){
return this.http.get(this.canteenUrl);
}

addMenu(data:any){
return this.http.post(this.canteenUrl,data);
}

  getLeaves(){ return this.http.get(this.leaveUrl); }
  applyLeave(data:any){ return this.http.post(this.leaveUrl,data); }

  getNotices(){ return this.http.get(this.noticeUrl); }
  addNotice(data:any){ return this.http.post(this.noticeUrl,data); }

  getCourier(){ return this.http.get(this.courierUrl); }
  addCourier(data:any){ return this.http.post(this.courierUrl,data); }

}