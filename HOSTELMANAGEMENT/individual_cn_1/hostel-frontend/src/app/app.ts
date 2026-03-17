import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from './services/api.service';

interface Toast {
  message: string;
  type: 'success' | 'error' | 'info';
  icon: string;
  hiding?: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit, OnDestroy {

  // ─── STUDENT FIELDS ───
  id: any;
  name: any;
  course: any;
  roomNumber: any;
  phone: any;
  students: any[] = [];

  // ─── COMPLAINT FIELDS ───
  studentName: any;
  issue: any;
  status: any;
  complaints: any[] = [];

  // ─── ROOM FIELDS ───
  roomNumberInput: any;
  capacity: any;
  isOccupied: boolean = false;
  rooms: any[] = [];

  // ─── VISITOR FIELDS ───
  visitorName: any;
  relation: any;
  studentVisit: any;
  purpose: any;
  visitors: any[] = [];

  // ─── FEES FIELDS ───
  feeStudentName: any;
  amount: any;
  paymentStatus: any;
  fees: any[] = [];

  // ─── CANTEEN FIELDS ───
  day: any;
  breakfast: any;
  lunch: any;
  dinner: any;
  menus: any[] = [];

  // ─── LEAVE FIELDS ───
  leaveStudentName: any;
  fromDate: any;
  toDate: any;
  reason: any;
  leaveStatus: any = 'Pending';
  leaves: any[] = [];

  // ─── NOTICE FIELDS ───
  title: any;
  description: any;
  notices: any[] = [];

  // ─── COURIER FIELDS ───
  courierStudent: any;
  company: any;
  receivedDate: any;
  courierStatus: any;
  couriers: any[] = [];

  // ─── UI STATE ───
  currentSection: string = 'dashboard';
  currentTime: Date = new Date();
  toasts: Toast[] = [];

  private clockInterval: any;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadStudents();
    this.loadComplaints();
    this.loadRooms();
    this.loadVisitors();
    this.loadFees();
    this.loadLeaves();
    this.loadNotices();
    this.loadCourier();
    this.loadMenus();

    // Live clock
    this.clockInterval = setInterval(() => {
      this.currentTime = new Date();
    }, 1000);
  }

  ngOnDestroy() {
    if (this.clockInterval) clearInterval(this.clockInterval);
  }

  // ─── TOAST SYSTEM ───
  showToast(message: string, type: 'success' | 'error' | 'info' = 'success') {
    const icons = { success: '✅', error: '❌', info: 'ℹ️' };
    const toast: Toast = { message, type, icon: icons[type] };
    this.toasts.push(toast);
    setTimeout(() => {
      toast.hiding = true;
      setTimeout(() => {
        this.toasts = this.toasts.filter(t => t !== toast);
      }, 300);
    }, 3000);
  }

  // ─── DASHBOARD HELPER ───
  getOccupiedRooms(): number {
    return this.rooms.filter(r => r.isOccupied).length;
  }

  // ─── STUDENT FUNCTIONS ───
  addStudent() {
    const data = { name: this.name, course: this.course, roomNumber: this.roomNumber, phone: this.phone };
    this.api.addStudent(data).subscribe({
      next: () => { this.showToast('Student added successfully!'); this.loadStudents(); this.clearForm(); },
      error: () => this.showToast('Failed to add student.', 'error')
    });
  }

  loadStudents() {
    this.api.getStudents().subscribe({
      next: (res: any) => this.students = res,
      error: () => this.showToast('Could not load students.', 'error')
    });
  }

  editStudent(s: any) {
    this.id = s.id; this.name = s.name; this.course = s.course;
    this.roomNumber = s.roomNumber; this.phone = s.phone;
    this.currentSection = 'students';
  }

  updateStudent() {
    const data = { id: this.id, name: this.name, course: this.course, roomNumber: this.roomNumber, phone: this.phone };
    this.api.updateStudent(this.id, data).subscribe({
      next: () => { this.showToast('Student updated successfully!'); this.loadStudents(); this.clearForm(); },
      error: () => this.showToast('Failed to update student.', 'error')
    });
  }

  deleteStudent(id: number) {
    if (confirm('Are you sure you want to delete this student?')) {
      this.api.deleteStudent(id).subscribe({
        next: () => { this.showToast('Student deleted.', 'info'); this.loadStudents(); },
        error: () => this.showToast('Failed to delete student.', 'error')
      });
    }
  }

  clearForm() {
    this.id = ''; this.name = ''; this.course = ''; this.roomNumber = ''; this.phone = '';
  }

  // ─── COMPLAINT FUNCTIONS ───
  addComplaint() {
    const data = { studentName: this.studentName, issue: this.issue, status: this.status };
    this.api.addComplaint(data).subscribe({
      next: () => { this.showToast('Complaint submitted!'); this.loadComplaints(); this.studentName = ''; this.issue = ''; this.status = ''; },
      error: () => this.showToast('Failed to submit complaint.', 'error')
    });
  }

  loadComplaints() {
    this.api.getComplaints().subscribe({ next: (res: any) => this.complaints = res });
  }

  // ─── ROOM FUNCTIONS ───
  addRoom() {
    const data = { roomNumber: this.roomNumberInput, capacity: this.capacity, isOccupied: this.isOccupied };
    this.api.addRoom(data).subscribe({
      next: () => { this.showToast('Room added successfully!'); this.loadRooms(); this.roomNumberInput = ''; this.capacity = ''; this.isOccupied = false; },
      error: () => this.showToast('Failed to add room.', 'error')
    });
  }

  loadRooms() {
    this.api.getRooms().subscribe({ next: (res: any) => this.rooms = res });
  }

  // ─── VISITOR FUNCTIONS ───
  addVisitor() {
    const data = { visitorName: this.visitorName, relation: this.relation, studentName: this.studentVisit, purpose: this.purpose };
    this.api.addVisitor(data).subscribe({
      next: () => { this.showToast('Visitor logged successfully!'); this.loadVisitors(); this.visitorName = ''; this.relation = ''; this.studentVisit = ''; this.purpose = ''; },
      error: () => this.showToast('Failed to add visitor.', 'error')
    });
  }

  loadVisitors() {
    this.api.getVisitors().subscribe({ next: (res: any) => this.visitors = res });
  }

  // ─── FEES FUNCTIONS ───
  addFees() {
    const data = { studentName: this.feeStudentName, amount: this.amount, status: this.paymentStatus };
    this.api.addFees(data).subscribe({
      next: () => { this.showToast('Payment recorded!'); this.loadFees(); this.feeStudentName = ''; this.amount = ''; this.paymentStatus = ''; },
      error: () => this.showToast('Failed to add payment.', 'error')
    });
  }

  loadFees() {
    this.api.getFees().subscribe({ next: (res: any) => this.fees = res });
  }

  // ─── CANTEEN FUNCTIONS ───
  addMenu() {
    const data = { day: this.day, breakfast: this.breakfast, lunch: this.lunch, dinner: this.dinner };
    this.api.addMenu(data).subscribe({
      next: (res: any) => { this.showToast('Menu added!'); this.menus.push(res); this.day = ''; this.breakfast = ''; this.lunch = ''; this.dinner = ''; },
      error: () => this.showToast('Failed to add menu.', 'error')
    });
  }

  loadMenus() {
    this.api.getMenus().subscribe({ next: (res: any) => this.menus = res });
  }

  // ─── LEAVE FUNCTIONS ───
  applyLeave() {
    const data = { studentName: this.leaveStudentName, fromDate: this.fromDate, toDate: this.toDate, reason: this.reason, status: this.leaveStatus };
    this.api.applyLeave(data).subscribe({
      next: () => { this.showToast('Leave application submitted!'); this.loadLeaves(); this.leaveStudentName = ''; this.fromDate = ''; this.toDate = ''; this.reason = ''; this.leaveStatus = 'Pending'; },
      error: () => this.showToast('Failed to apply leave.', 'error')
    });
  }

  loadLeaves() {
    this.api.getLeaves().subscribe({ next: (res: any) => this.leaves = res });
  }

  // ─── NOTICE FUNCTIONS ───
  addNotice() {
    const data = { title: this.title, description: this.description };
    this.api.addNotice(data).subscribe({
      next: () => { this.showToast('Notice posted!'); this.loadNotices(); this.title = ''; this.description = ''; },
      error: () => this.showToast('Failed to post notice.', 'error')
    });
  }

  loadNotices() {
    this.api.getNotices().subscribe({ next: (res: any) => this.notices = res });
  }

  // ─── COURIER FUNCTIONS ───
  addCourier() {
    const data = { studentName: this.courierStudent, courierCompany: this.company, status: this.courierStatus };
    this.api.addCourier(data).subscribe({
      next: () => { this.showToast('Courier record added!'); this.loadCourier(); this.courierStudent = ''; this.company = ''; this.receivedDate = ''; this.courierStatus = ''; },
      error: () => this.showToast('Failed to add courier.', 'error')
    });
  }

  loadCourier() {
    this.api.getCourier().subscribe({ next: (res: any) => this.couriers = res });
  }
}