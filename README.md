Candidate: Shubham
Role: Full-Stack Developer (Frontend-Focused)

A mini customer support dashboard built with React.js (frontend) and Spring Boot (backend) to manage support tickets, featuring login, dashboard, ticket creation, search, and details view.


Tech Stack
LayerTechnologyFrontendReact.js, Bootstrap 5BackendJava 17, Spring Boot 3, Spring Data JPADatabaseMySQL (or H2 for testing)APIsRESTState / ContextReact Context API (ThemeContext for dark mode)RoutingReact Router v7HTTP ClientAxios

Features
Frontend


Login / Signup


Email and password validation


Error handling and feedback


User session stored in localStorage




Dashboard Layout


Sidebar navigation


Header showing user info & logout


Dark / Light mode toggle




Tickets Page


Lists all tickets: customer name, subject, status, created date


Search tickets by customer name or subject


Click ticket to view details


Loading & empty states handled




Create Ticket


Form with validation


Submission to backend API


Success/error feedback




Ticket Details


Shows full ticket info


Dynamic route /tickets/:id




Responsive design with Bootstrap


Dark Mode toggle saved in localStorage


Backend


User APIs


/api/auth/signup – create a new user


/api/auth/login – login with email & password




Ticket APIs


/api/tickets – create and list tickets


/api/tickets/{id} – fetch ticket by ID


/api/tickets/search?q=term – search tickets


/api/tickets/{id}/status?status=NEW_STATUS – update ticket status




Database Integration


MySQL or H2 support


Entities: User and Ticket




HTTP Status Codes


200 OK, 201 CREATED, 400 BAD_REQUEST, 401 UNAUTHORIZED, 403 FORBIDDEN




CORS configured to allow frontend on http://localhost:3000



Getting Started
Backend Setup (Spring Boot)


Clone the repository
git clone <your-repo-link>
cd backend



Configure database


MySQL recommended


Update application.properties:
spring.datasource.url=jdbc:mysql://localhost:3306/support_dashboard
spring.datasource.username=root
spring.datasource.password=your_password
spring.jpa.hibernate.ddl-auto=update





Build & run
./mvnw spring-boot:run

Backend will run on http://localhost:8080.



Frontend Setup (React)


Navigate to frontend folder
cd frontend



Install dependencies
npm install



Run the development server
npm start

Frontend will run on http://localhost:3000.



Usage


Open http://localhost:3000 in your browser.


Signup a new user.


Login with your credentials.


Navigate the dashboard:


Dashboard: Overview of logged-in user.


Tickets: View all tickets, search, click for details.


Create Ticket: Add a new ticket.




Dark/light mode toggle available in navbar.



Project Structure
frontend/
├─ src/
│  ├─ components/       # Reusable components (Navbar, Sidebar)
│  ├─ context/          # ThemeContext for dark mode
│  ├─ pages/            # Pages: Login, Signup, Dashboard, Tickets, CreateTicket, TicketDetails
│  ├─ services/         # Axios API service
│  └─ App.js            # Routes & layout
backend/
├─ src/main/java/com/example/demo/
│  ├─ Controller/       # AuthController, TicketController
│  ├─ Entity/           # User, Ticket
│  ├─ Repo/             # JPA Repositories
│  └─ config/           # SecurityConfig (CORS, CSRF)


Bonus / Optional Features


Dark Mode (implemented with React Context API)


JWT authentication: ❌ Not implemented


Pagination: ❌ Not implemented


Can be extended with email notifications, roles, or advanced search.



API Reference
MethodEndpointDescriptionPOST/api/auth/signupCreate new userPOST/api/auth/loginLogin userPOST/api/ticketsCreate new ticketGET/api/ticketsGet all ticketsGET/api/tickets/{id}Get ticket by IDGET/api/tickets/search?q=termSearch ticketsPUT/api/tickets/{id}/status?status=NEW_STATUSUpdate ticket status

Notes


Make sure backend is running before using the frontend.


Adjust CORS and API base URL in frontend/src/services/api.js if needed.


Default dark mode is off; toggle saved in localStorage.



Author
Shubham – Full-Stack Developer (Frontend-Focused)

