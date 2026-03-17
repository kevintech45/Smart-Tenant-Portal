<p align="center">
  <h1 align="center">🏠 Smart Tenant Portal</h1>
  <p align="center">
    A modern, full-stack Hostel Management System built with <strong>.NET 8 Web API</strong> and <strong>Angular 21</strong>.
    <br />
    Manage students, rooms, fees, complaints, visitors, and more — all from a sleek dark-themed admin dashboard.
  </p>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/.NET-8.0-512BD4?style=for-the-badge&logo=dotnet&logoColor=white" />
  <img src="https://img.shields.io/badge/Angular-21-DD0031?style=for-the-badge&logo=angular&logoColor=white" />
  <img src="https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white" />
  <img src="https://img.shields.io/badge/EF_Core-8.0-512BD4?style=for-the-badge&logo=dotnet&logoColor=white" />
  <img src="https://img.shields.io/badge/Swagger-85EA2D?style=for-the-badge&logo=swagger&logoColor=black" />
</p>

---

## ✨ Features

| Module | Description |
|---|---|
| 📊 **Dashboard** | Real-time overview with total students, rooms, occupancy stats, and a live clock |
| 👨‍🎓 **Student Management** | Full CRUD — add, edit, update, and delete student records |
| 🛏️ **Room Management** | Track room numbers, capacity, and occupancy status |
| 💰 **Fees Management** | Record and monitor student fee payments and statuses |
| 📝 **Complaint System** | Students can submit complaints; admins can track issue statuses |
| 🚪 **Visitor Log** | Log visitor details — name, relation, purpose of visit |
| 📅 **Leave Management** | Students apply for leave; track from/to dates, reasons, and approval status |
| 📢 **Notice Board** | Post and view hostel announcements and notices |
| 🍽️ **Canteen Menu** | Manage daily meal plans — breakfast, lunch, and dinner |
| 📦 **Courier Tracking** | Log incoming courier packages with company and delivery status |

---

## 🏗️ Tech Stack

### Backend
- **ASP.NET Core 8** — RESTful Web API
- **Entity Framework Core 8** — ORM with Code-First approach
- **SQLite** — Lightweight embedded database
- **Swagger / Swashbuckle** — Interactive API documentation
- **CORS** — Configured for Angular dev server (`localhost:4200`)

### Frontend
- **Angular 21** — Standalone component architecture
- **TypeScript 5.9** — Type-safe development
- **RxJS** — Reactive HTTP calls and data streams
- **Modern Dark UI** — Glassmorphism design with dynamic animations
- **Toast Notifications** — Non-intrusive success/error/info alerts
- **Live Clock** — Real-time clock display in the dashboard header

---

## 📁 Project Structure

```
Smart-Tenant-Portal/
├── HOSTELMANAGEMENT/
│   ├── SmartHostelManagement/          # 🔧 Backend (.NET 8 Web API)
│   │   ├── SmartHostelManagement.sln
│   │   └── SmartHostelManagement/
│   │       ├── Controllers/            # API Controllers (9 modules)
│   │       │   ├── StudentController.cs
│   │       │   ├── RoomController.cs
│   │       │   ├── FeesController.cs
│   │       │   ├── ComplaintController.cs
│   │       │   ├── VisitorController.cs
│   │       │   ├── LeaveController.cs
│   │       │   ├── NoticeController.cs
│   │       │   ├── CanteenController.cs
│   │       │   └── CourierController.cs
│   │       ├── Models/                 # Entity Models
│   │       ├── Data/                   # EF Core DbContext
│   │       ├── Migrations/             # Database Migrations
│   │       ├── Program.cs              # App entry point & config
│   │       └── appsettings.json
│   │
│   └── individual_cn_1/
│       └── hostel-frontend/            # 🎨 Frontend (Angular 21)
│           ├── src/
│           │   ├── app/
│           │   │   ├── app.ts          # Main component (all modules)
│           │   │   ├── app.html        # Dashboard & module templates
│           │   │   ├── app.css         # Dark-themed styles
│           │   │   └── services/       # API service layer
│           │   ├── styles.css          # Global styles
│           │   └── index.html
│           ├── angular.json
│           └── package.json
│
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- [Node.js](https://nodejs.org/) (v18+ recommended)
- [Angular CLI](https://angular.dev/) (`npm install -g @angular/cli`)

### 1. Clone the Repository

```bash
git clone https://github.com/kevintech45/Smart-Tenant-Portal.git
cd Smart-Tenant-Portal
```

### 2. Run the Backend

```bash
cd HOSTELMANAGEMENT/SmartHostelManagement/SmartHostelManagement
dotnet restore
dotnet run
```

The API will start at `https://localhost:5001` (or `http://localhost:5000`).  
📄 Swagger UI available at: `https://localhost:5001/swagger`

### 3. Run the Frontend

```bash
cd HOSTELMANAGEMENT/individual_cn_1/hostel-frontend
npm install
ng serve
```

The app will be served at: `http://localhost:4200`

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET/POST` | `/api/Student` | List / Add students |
| `PUT/DELETE` | `/api/Student/{id}` | Update / Delete a student |
| `GET/POST` | `/api/Room` | List / Add rooms |
| `GET/POST` | `/api/Complaint` | List / Submit complaints |
| `GET/POST` | `/api/Visitor` | List / Log visitors |
| `GET/POST` | `/api/Fees` | List / Record payments |
| `GET/POST` | `/api/Leave` | List / Apply for leave |
| `GET/POST` | `/api/Notice` | List / Post notices |
| `GET/POST` | `/api/CanteenMenu` | List / Add menu items |
| `GET/POST` | `/api/Courier` | List / Add courier records |

---

## 🎨 UI Highlights

- 🌑 **Dark Glassmorphism Theme** — Premium admin panel aesthetic
- 🔔 **Toast Notification System** — Contextual success, error, and info alerts
- ⏰ **Live Clock** — Real-time clock in the dashboard header
- 📱 **Responsive Design** — Works across desktop and tablet viewports
- ⚡ **Single Page Application** — Smooth section-based navigation without page reloads

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available for educational and personal use.

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/kevintech45">kevintech45</a>
</p>
