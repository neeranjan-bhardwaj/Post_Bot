# Post-Bot

**Post-Bot** is an AI-powered LinkedIn post generator that helps users create customized LinkedIn posts from a simple title or topic.

Enter a topic, let the AI generate a post, and copy the result to publish it on LinkedIn.

## Features

- **AI-Powered Post Generation:** Generate LinkedIn posts based on a user-provided title or topic.
- **Customized Content:** Generate content tailored to the topic entered by the user.
- **Simple Workflow:** Enter a topic, generate a post, and copy the result.
- **Frontend and Backend Separation:** Independent Next.js frontend and FastAPI backend.

## Tech Stack

| Technology    | Purpose                  |
| ------------- | ------------------------ |
| Next.js       | Frontend                 |
| TypeScript    | Frontend development     |
| Python        | Backend development      |
| FastAPI       | Backend API              |
| Generative AI | LinkedIn post generation |

## Project Structure

```text
Post-Bot/
├── front_end/
│   └── # Next.js frontend application
│
├── Back_End/
│   └── # FastAPI backend application
│
└── README.md
```

## Project Setup

The project is divided into two independent applications: a Next.js frontend and a FastAPI backend. Both applications must be configured and run separately.

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Post-Bot
```

### 2. Backend Setup

The backend is built using Python and FastAPI. It handles API requests and the AI-powered post-generation functionality.

**Navigate to the backend directory:**

```bash
cd Back_End
```

**Create and activate a virtual environment:**

Linux/macOS:

```bash
python -m venv venv
source venv/bin/activate
```

Windows:

```bash
python -m venv venv
venv\Scripts\activate
```

**Install dependencies:**

If the project contains a `requirements.txt` file:

```bash
pip install -r requirements.txt
```

**Configure environment variables:**

Create a `.env` file in the `Back_End` directory and add the configuration required by your backend.

```env
# Add the environment variables required by your backend
# Example: AI provider API key
```

Do not commit API keys or other secrets to GitHub.

**Run the backend:**

Start the FastAPI application using the entry-point module and application name configured in your project.

For example, if your application instance is named `app` inside `main.py`:

```bash
uvicorn main:app --reload
```

### 3. Frontend Setup

The frontend is built using Next.js and provides the user interface for entering topics, generating posts, and copying the generated content.

**Open a new terminal and navigate to the frontend directory:**

```bash
cd Post-Bot/front_end
```

**Install dependencies:**

```bash
npm install
```

**Configure environment variables:**

Create a `.env.local` file in the `front_end` directory.

```env
# Add the backend API URL using the variable name
# expected by your frontend application
```

Make sure the frontend API configuration points to the running backend.

**Start the development server:**

```bash
npm run dev
```

The Next.js development server will display its local URL in the terminal.

## Running the Project

To run the complete application:

1. Start the FastAPI backend from the `Back_End` directory.
2. Start the Next.js frontend from the `front_end` directory.
3. Open the frontend's local development URL in your browser.
4. Enter a topic or title.
5. Generate a LinkedIn post using the AI functionality.
6. Copy the generated content and use it on LinkedIn.

## Project Goal

Post-Bot was developed as a personal project to explore full-stack development and Generative AI integration. It provided an opportunity to work with Next.js, TypeScript, Python, and FastAPI while building a practical AI-powered application.
