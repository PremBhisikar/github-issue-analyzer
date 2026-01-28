GitHub Issue Analyzer with Local Caching & LLM Processing



// Overview

This project is a backend service that:
Fetches open GitHub issues from a repository
Caches them locally
Analyzes cached issues using a natural-language prompt and an LLM
Returns a readable analysis result
The service is designed to be simple, reliable, and demo-safe, with proper handling of edge cases and external dependency failures.

 

//Tech Stack

Node.js
Express.js
GitHub REST API
Local JSON file storage
OpenAI API (with mock fallback mode)

📂 Project Structure
github-issue-analyzer/
│
├── src/
│   ├── server.js
│   ├── routes/
│   │   ├── scan.js
│   │   └── analyze.js
│   ├── services/
│   │   ├── github.service.js
│   │   └── llm.service.js
│   └── storage/
│       └── cache.json
│
├── .env
├── package.json
└── README.md

🚀 How to Run the Server
1️⃣ Install dependencies
npm install

2️⃣ Create .env file
PORT=3000
GITHUB_TOKEN=your_github_token_here
MOCK_LLM=true


🔹 GITHUB_TOKEN is optional but recommended to avoid GitHub rate limits
🔹 MOCK_LLM=true enables mock LLM mode (no OpenAI billing required)

3️⃣ Start the server:
npm run dev


Server will start on:

http://localhost:3000

 API Endpoints
// POST /scan

Fetches all open GitHub issues for a repository and caches them locally.

Request
{
  "repo": "owner/repository-name"
}

Response
{
  "repo": "owner/repository-name",
  "issues_fetched": 30,
  "cached_successfully": true
}

Cached Fields:

id
title
body
html_url
created_at

// POST /analyze

Analyzes cached issues using a natural-language prompt and an LLM.

Request
{
  "repo": "owner/repository-name",
  "prompt": "Identify recurring issue themes and suggest priorities"
}

Response
{
  "analysis": "Based on the cached GitHub issues, the following patterns emerge..."
}

🗄️ Storage Choice & Reasoning
Chosen Storage: JSON File Storage

Reasoning:
Simple and transparent
Easy to inspect during demos
No additional setup required
Suitable for small to medium datasets
Cached data is stored in:
src/storage/cache.json
🤖 LLM Integration & Fallback Strategy
The system supports two modes:


//Mock LLM Mode (Default)

Enabled using MOCK_LLM=true
Returns a predefined analysis response
Ensures the system works even when:
API keys are missing
Billing is unavailable
External services fail

//Real LLM Mode (Optional)
Uses OpenAI API via environment variable OPENAI_API_KEY
Can be enabled by setting:
MOCK_LLM=false


This design ensures reliability, testability, and demo safety.

// Edge Cases Handled

Repository not scanned yet
No cached issues available
GitHub API errors
LLM API failures
Missing environment variables
All errors are handled gracefully with meaningful responses.


//Testing the APIs

APIs can be tested using:
Thunder Client
Postman
curl
Example tools are interchangeable.



//Prompts Used During Development

“Design a backend service to fetch and cache GitHub issues”
“Create an API that analyzes GitHub issues using an LLM”
“Handle missing API keys and external service failures gracefully”
“Design a mock fallback strategy for LLM integration”


//Final Notes

The project is fully functional end-to-end
No UI is required or included
The system is production-aware and demo-safe
Mock LLM mode is intentionally included for reliability

// Author
Prem Bhisikar
Full Stack Developer