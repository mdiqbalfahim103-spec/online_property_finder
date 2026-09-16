# Frontend Integration Guide

This frontend app is intended to consume the Django backend API for the Online Property Finder project.

## Project goal
The frontend should provide screens for:
- user registration and login
- property search and filtering
- property detail viewing
- owner/agent property management
- dashboard views for owners and admins
- tenant, payment, and maintenance management screens

## Backend API base
Use the following backend base URL while developing locally:

- http://127.0.0.1:8000/api/

## Authentication
The backend uses Django session authentication with REST framework. The frontend should:
- send login/register requests using form data or JSON payloads
- keep the session cookie after successful authentication
- include credentials when calling authenticated APIs in a browser environment

### Register
Endpoint:
- POST /api/register/

Payload example:
```json
{
  "username": "alice",
  "email": "alice@example.com",
  "password": "securepass123",
  "role": "buyer"
}
```

Expected response:
```json
{
  "message": "Registration successful",
  "username": "alice",
  "role": "buyer"
}
```

### Login
Endpoint:
- POST /api/login/

Payload example:
```json
{
  "username": "alice",
  "password": "securepass123"
}
```

Expected response:
```json
{
  "message": "Login successful",
  "username": "alice",
  "role": "buyer"
}
```

### Profile
Endpoint:
- GET /api/profile/
- PUT /api/profile/

Sample profile response:
```json
{
  "username": "alice",
  "email": "alice@example.com",
  "role": "owner",
  "phone": "+8801700000000",
  "address": "Dhaka"
}
```

## Property API contract

### List properties
Endpoint:
- GET /api/properties/

Optional query filters:
- location
- property_type
- min_price
- max_price

Example:
```text
/api/properties/?location=Dhaka&property_type=apartment&min_price=4000000&max_price=6000000
```

Sample response:
```json
[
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
]
```

### Property detail
Endpoint:
- GET /api/properties/<id>/

### Create property
Endpoint:
- POST /api/properties/create/

Required permissions:
- owner
- agent
- admin

Payload example:
```json
{
  "title": "Lake View Apartment",
  "location": "Dhaka",
  "property_type": "apartment",
  "price": "5500000",
  "bedrooms": 3,
  "bathrooms": 2,
  "area_sqft": 1200,
  "description": "A modern apartment near the city center.",
  "amenities": ["parking", "security", "lift"],
  "is_featured": true
}
```

### Update property
Endpoint:
- PUT /api/properties/<id>/update/

### Delete property
Endpoint:
- DELETE /api/properties/<id>/delete/

## Frontend pages to build
The frontend should include at least:
- home page
- login page
- registration page
- property search page
- property detail page
- add/edit property page
- owner dashboard
- admin dashboard
- tenant management page
- payment tracking page
- maintenance request page

## Recommended frontend state handling
- store user session after login
- use authenticated requests for create/update/delete flows
- show loading and error states for all API calls
- validate required form fields before submitting
- display property filters clearly on the search page

## Notes for teammates
- The backend is already prepared with the core API contract.
- The frontend should not reimplement business rules; it should consume the backend responses and present them clearly.
- The backend currently supports the core property workflow and role checks. More modules such as tenant, lease, and maintenance endpoints can be added next.

## Local frontend setup
From the project root:
```bash
cd frontend
npm install
npm run dev
```
