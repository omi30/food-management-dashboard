# Food Management Dashboard

## Project Overview

A Food Management Dashboard is developed using React, TypeScript, Tailwind CSS, ShadCN UI, Node.js, Express.js, and MySQL.

The application allows users to:

* Add Food Items
* View Food Items
* Search Food Items
* Update Food Items
* Delete Food Items
* View Dashboard Statistics

---

## Technology Stack

### Frontend

* React
* TypeScript
* Tailwind CSS
* ShadCN UI
* Axios
* React Router DOM

### Backend

* Node.js
* Express.js

### Database

* MySQL

---

## Features

* Dashboard with statistics
* Add Food
* View Food List
* Search Food
* Edit Food
* Delete Food
* Responsive Design
* Form Validation

---

## Screenshots

### Dashboard

![Dashboard](screenshots/dashboard.png)

### Dashboard Responsive

![Dashboard Responsive](screenshots/dashboard-responsive.png)

### Food List

![Food List](screenshots/food-list.png)

### Add Food

![Add Food](screenshots/add-food.png)

### Edit Food

![Edit Food](screenshots/edit-food.png)

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

## Backend Setup

```bash
cd backend
npm install
npm start
```

Backend runs on:

```text
http://localhost:5000
```

---

## Database Setup

1. Open MySQL Workbench.
2. Create a database named:

```sql
food_management
```

3. Import the provided:

```text
database/food_management.sql
```

4. Update database credentials in:

```text
backend/db.js
```

if required.

---

## API Endpoints

### Get All Foods

```http
GET /api/fooditem
```

### Search Food

```http
GET /api/fooditem?Name=vadapaav
```

### Get Food By ID

```http
GET /api/fooditem/:id
```

### Add Food

```http
POST /api/fooditem
```

### Update Food

```http
PUT /api/fooditem/:id
```

### Delete Food

```http
DELETE /api/fooditem/:id
```
