# RecallOps Frontend

AI incident assistant UI with memory-aware context panel. Plain React + CSS.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Structure

- `src/components/layout/` — Sidebar, AppLayout, Settings
- `src/components/chat/` — Chat area, messages, input
- `src/components/context/` — Memory summary, related conversation, recommendation
- `src/context/AppContext.jsx` — App state (swap mock data for API hooks later)
- `src/data/mockData.js` — Demo conversations and context placeholders

## Backend integration

Replace mock logic in `AppContext.sendMessage` with API calls to your Hindsight memory and chat endpoints. Context panel props are ready for live data.
