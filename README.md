# Tutor CRM

A full-stack CRM system for tutors to manage students and lessons with a weekly calendar view. This project is built with a modern tech stack and is designed to be run with Docker.

## Features

- **User Authentication**: Secure login and registration (mocked).
- **Weekly Calendar View**: An intuitive, Google Calendar-like interface to view weekly schedules.
- **Mass Lesson Generation**: Create a full year of lessons for a student with a single form submission.
- **Dynamic Scheduling**: Add multiple lessons per week for a single student series.
- **Lesson Details**: Click on any lesson to view and edit details, including private notes.
- **Telegram Integration**: Quick links to contact students and parents via Telegram.
- **Responsive Design**: Looks great on both desktop and mobile devices.

## Tech Stack

- **Frontend**: React, Tailwind CSS, date-fns (served via simple HTTP server).
- **Backend**: FastAPI (Python), SQLAlchemy 2.0, Pydantic v2.
- **Database**: PostgreSQL.
- **Infrastructure**: Docker, Docker Compose.

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- [Docker](https://www.docker.com/get-started)
- [Docker Compose](https://docs.docker.com/compose/install/)

## Getting Started

Follow these steps to get the application running locally.

### 1. Clone the Repository

```bash
git clone https://github.com/kapskapskaps/petrovichcrmv4.git
cd petrovichcrmv4
```

### 2. Configure Environment Variables

Create a `.env` file in the project root by copying the example file. This file will hold your database credentials.

```bash
cp .env.example .env
```

The default values in the `.env` file are suitable for a local development environment and do not need to be changed.

### 3. Build and Run with Docker Compose

From the project root directory, run the following command to build the images and start all services:

```bash
docker-compose up --build -d
```
*The `-d` flag runs the containers in detached mode.*

### 4. Access the Application

Once the containers are up and running:

-   **Frontend (Tutor CRM)** will be available at 👉 [**http://localhost:3000**](http://localhost:3000)
-   **Backend (API Docs)** will be available at 👉 [**http://localhost:8000/docs**](http://localhost:8000/docs)

That's it! You can now register a new user (any email/password will work) and start exploring the Tutor CRM.
