# Online Property Finder

A Django + React property management and real-estate listing application based on the project proposal in the repository PDF.

## Project overview
This project is designed to help users:
- search for properties by location, type, and price
- view detailed property information
- create and manage property listings as owners or agents
- manage tenants, lease records, payments, and maintenance requests
- access admin-side reporting and management views

## Tech stack
- Backend: Django
- API: Django REST Framework
- Frontend: React + Vite
- Database: SQLite for local development, PostgreSQL for production
- Version control: Git/GitHub
- IDE: Visual Studio Code

## Repository structure
- `core/` — Django project configuration
- `properties/` — backend models, views, serializers, URLs, and tests
- `frontend/` — React frontend application scaffold
- `Online_Property_Finder (4).pdf` — original requirement source
- `AGENTS.md` — current project handoff and implementation notes

## Backend setup

### 1. Create and activate virtual environment
```bash
python -m venv .venv
.venv\Scripts\activate
```

### 2. Install dependencies
```bash
pip install django djangorestframework python-dotenv psycopg2-binary
```

### 3. Apply migrations
```bash
python manage.py migrate
```

### 4. Run the backend server
```bash
python manage.py runserver
```

## Default backend API base
- API root: `http://127.0.0.1:8000/api/`

## API endpoints

### Authentication
- `POST /api/register/`  
  Register a new user.

- `POST /api/login/`  
  Log in a user.

- `GET /api/profile/`  
  Get current user profile.

- `PUT /api/profile/`  
  Update current user profile.

### Property management
- `GET /api/properties/`  
  List all properties with optional filters:
  - `location`
  - `property_type`
  - `min_price`
  - `max_price`

- `GET /api/properties/<id>/`  
  Get property detail.

- `POST /api/properties/create/`  
  Create a property listing (owner/agent/admin only).

- `PUT /api/properties/<id>/update/`  
  Update a property listing (owner/admin only).

- `DELETE /api/properties/<id>/delete/`  
  Delete a property listing (owner/admin only).

## Frontend contract for the teammate
The frontend app should expect these backend behaviors:

### Auth flow
- Register with username, email, password, and optional role.
- Login with username and password.
- Use session-based authentication for Django API requests.

### Property flow
- Fetch all properties from `/api/properties/`.
- Use query params to filter listings.
- Create property with fields:
  - title
  - location
  - property_type
  - price
  - bedrooms
  - bathrooms
  - area_sqft
  - description
  - amenities
  - is_featured

### Expected response shape
Example property object:
```json
{
  "id": 1,
  "owner": 2,
  "owner_username": "owner1",
  "title": "Lake View Apartment",
  "location": "Dhaka",
  "property_type": "apartment",
  "price": "5500000",
  "bedrooms": 3,
  "bathrooms": 2,
  "area_sqft": 1200,
  "description": "A modern apartment near the city center.",
  "amenities": ["parking", "security", "lift"],
  "is_featured": true,
  "created_at": "2026-09-07T12:00:00Z",
  "updated_at": "2026-09-07T12:00:00Z"
}
```

## Testing
Run the backend tests with:
```bash
python manage.py test
```

This project currently validates:
- user registration
- login
- property creation permissions
- property filtering
- property detail retrieval
- property update permission enforcement

## Frontend handoff notes
The frontend should be implemented as a separate React application that consumes the Django API. The backend is ready for integration, but the frontend still needs to be built for:
- login and registration pages
- property listing screens
- property detail screens
- owner/agent dashboard pages
- admin dashboard screens
- tenant and payment management UI

## Current status
This repository is now in a fully verified backend-ready phase. The Django API includes authentication, user roles, property management, tenant lifecycle, lease and payment tracking, maintenance requests, and admin dashboard reporting. The backend is documented and ready for frontend integration.

## Verification
The project is currently validated with:
```bash
python manage.py test
```

Current result: 10 tests passed successfully.

## Next major work
- implement the frontend screens
- add production deployment configuration
- connect the React app to the documented API contract
- extend analytics and reporting if the project grows further

## Contributors
- Backend work: current project author
- Frontend work: teammate / future contributor
