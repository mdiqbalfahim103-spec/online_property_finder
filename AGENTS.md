# AGENTS.md

## Project overview
This repository is the Online Property Finder project described in the PDF in the workspace root. The project goal is to build a web-based system for finding, listing, managing, and tracking residential/commercial property information.

## Source of requirements
The primary requirements were extracted from:
- Online_Property_Finder (4).pdf

The PDF indicates the project uses:
- Frontend: React.js + HTML/CSS/JavaScript
- Backend: Django (Python)
- API: Django REST Framework
- Database: PostgreSQL for production, SQLite for local development
- Version control: Git/GitHub
- IDE: Visual Studio Code

## Functional requirements
The system must support:
- User registration and login
- User profile management
- Property search and filtering by location, price, and property type
- Property detail views with images and amenities
- Property listing creation, update, and deletion by owners/agents
- Tenant management
- Rental and lease management
- Payment management
- Maintenance request management
- Owner/admin dashboard actions
- Reporting and data visualization
- Data persistence through Django ORM

## Non-functional requirements
- Fast search and smooth UI navigation
- Secure access to user and property data
- Clear, simple UX
- Reliable and consistent behavior
- Scalability for more users and listings
- Maintainability and modular design

## Current project state
The repository has been initialized with:
- Django backend project in the root
- properties app for core domain models and API logic
- React frontend scaffold in /frontend
- role-based user profile support and authentication endpoints
- property CRUD and filtering APIs for the core property workflow
- tenant, lease, payment, and maintenance APIs
- admin dashboard and reporting summary endpoints
- backend validation and API testing coverage for the full workflow

The architecture is now beyond the initial scaffold and is positioned as a backend-ready multi-role property platform with authenticated access, operational domain modules, and a clear API contract for the frontend team.

## Working conventions
- Use the Django backend for business logic, models, permissions, and API endpoints.
- Use the React frontend for user-facing pages and dashboards.
- Keep code modular and aligned with the project’s user roles.
- Prefer small, testable components and API endpoints.
- Maintain security and validation on all user-facing actions.
- Update this file whenever major implementation milestones are reached.

## Important implementation notes
- The backend includes a UserProfile model to support roles such as buyer, owner, agent, and admin.
- Property search and filtering are supported through the API with location, type, and price filters.
- Property creation, editing, and deletion are role-aware and limited to authorized users.
- Tenant, lease, payment, and maintenance models are active and exposed through API endpoints.
- Authentication and role-based access are implemented in the backend.
- Dashboard summary endpoints expose summary counts and recent records for owners, agents, and admins.
- The backend is verified and documented for frontend integration.
- The frontend is still scaffolded and needs screens and API integration.

## Completed phase summary
Phase 1: requirements extraction and project foundation
Phase 2: backend scaffold and core domain models
Phase 3: user roles + authentication + property CRUD API
Phase 4: backend validation, API testing, and frontend handoff documentation
Phase 5: tenant, lease, payment, and maintenance request management APIs
Phase 6: admin dashboard and reporting endpoints
Phase 7: final verification and project handoff polish

## Recommended next steps
1. Frontend team should implement login, register, and property listing screens against the documented API contract.
2. Add tenant, lease, payment, and maintenance request management pages.
3. Connect React to the Django REST API using fetch/axios.
4. Add dashboard pages for owners/admin and property seekers.
5. Prepare deployment configuration for production.

## Memory notes
This repository should be treated as the implementation of the Online Property Finder described in the PDF. The requirement source, project goals, and technology choices are consistent with the findings documented in the project proposal. The project is currently in a verified backend-ready + admin-reporting phase and is prepared for UI integration by a frontend collaborator.
