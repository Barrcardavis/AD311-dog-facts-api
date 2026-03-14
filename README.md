AD311 Dog Facts API
A simple Node.js + Express API that returns dog facts.
Built as part of the AD311 – Server-Side JavaScript assignment.

🐶 Overview
This API exposes a single endpoint, /facts, which returns dog facts from a predefined dataset.
It supports an optional number query parameter to request a specific number of facts, with full validation and error handling.

🚀 How to Run the Project
1. Install dependencies
Code
npm install
2. Start the server
Code
node index.js
3. Visit the API
Default server runs at:

Code
http://localhost:3000/facts
📡 API Endpoint
GET /facts
Query Parameters
Parameter	Type	Required	Description
number	integer	No	Number of dog facts to return
✅ Successful Responses
1. All dog facts
Code
GET /facts
Returns the full list of dog facts.

2. Specific number of facts
Code
GET /facts?number=3
Returns exactly 3 dog facts (if available).

❌ Error Responses
The API returns:

json
{
  "success": false,
  "error": "Error message here"
}
Errors include:
number is 0 or negative

number is not a number (e.g., abc)

number is greater than the number of available facts

🧪 Test Cases
(From the assignment requirements)

Normal Cases
GET /facts → returns all dog facts

GET /facts?number=1 → returns 1 fact

GET /facts?number=3 → returns 3 facts

Edge Cases
GET /facts?number=0 → error JSON

GET /facts?number=abc → error JSON

GET /facts?number=999 → error JSON

📁 Project Structure
Code
dog-facts-api/
│
├── index.js          # Express server + route logic
├── dog_facts.js      # Array of dog facts
├── package.json
├── package-lock.json
└── README.md
🎯 Assignment Notes
Implements Express routing

Includes validation for query parameters

Returns consistent JSON responses

Matches AD311 Dog Facts API v1 Replica requirements
