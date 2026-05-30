# Project Constitution (Gemini)

## 🟢 Data Schema
We have defined the core Input/Output shapes for the application:

### Request Payload (Story Input)
```json
{
  "jiraId": "string",
  "title": "string",
  "description": "string",
  "acceptanceCriteria": "array[string]",
  "additionalContext": "string"
}
```

### Response Payload (Test Plan Output)
```json
{
  "testStrategy": "string",
  "testScope": {
    "inScope": ["string"],
    "outOfScope": ["string"]
  },
  "testCases": [
    {
      "id": "string",
      "title": "string",
      "steps": ["string"],
      "expectedResult": "string"
    }
  ],
  "scheduleAndResources": "string"
}
```

## ⚖️ Behavioral Rules
- **Tone:** Formal, professional QA / Testing Engineer tone. No chatty filler.
- **Security:** API Keys and Base URLs are strictly stored in standard localStorage (or memory) and never logged locally or transmitted to external metrics servers.
- **Error handling:** Graceful UI fallbacks (Toast notifications / visual badges) for failed connections, timeouts, empty responses.
- **Architecture:** B.L.A.S.T Framework strictly enforced. React/Tailwind frontend acts as the Presentation Layer. 
