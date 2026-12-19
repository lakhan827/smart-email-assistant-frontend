# Smart Email Assistant – Frontend

This is the frontend of the Smart Email Assistant, an AI-powered application built using React.js and Vite.

## Features

- Simple and user-friendly interface.
- Enter or paste received email content.
- Select email tone: Professional, Friendly, Formal or Casual.
- Generate email replies using AI.
- Copy generated replies to the clipboard.
- Display error messages when required.

## Technologies Used

- React.js
- JavaScript
- CSS
- Vite

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository and open the frontend folder.

Install dependencies:

```bash
npm install
```

### Run the Application

```bash
npm run dev
```

Open the local URL displayed in the terminal, usually:

`http://localhost:5173`

## Backend Integration

This frontend communicates with the Spring Boot backend through the following API:

`http://localhost:8080/api/email/generate`

Make sure the backend is running before generating email replies.

## Related Project

Backend: [Smart Email Assistant Backend](https://github.com/lakhan827/smart-email-assistant-backend)

## Author

Developed as part of a Java Full Stack Development project.