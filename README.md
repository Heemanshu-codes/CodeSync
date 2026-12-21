\# CodeSync | Real-Time Collaborative Code Editor



\- Developed a real-time collaborative code editor where multiple users code together in shared rooms, with live sync powered by React, Spring Boot, and WebSocket.

\- Implemented JWT authentication and role-based access control (owner, editor, viewer) to control who can edit each room.

\- Designed REST APIs for room creation, invites, and saved code versions, with data stored in PostgreSQL.

\- Handled concurrent edits using ordered message updates.

\- Added simple IP-based rate limiting (`429 Too Many Requests`) in Spring Boot with frontend error handling.

