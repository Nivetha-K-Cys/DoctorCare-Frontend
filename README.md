# DoctorCare Angular frontend
Frontend only. No backend files changed. Requires Node 22.12+ or a compatible Angular 20 Node version.

1. Extract ZIP and open doctorcare-ui in VS Code.
2. Run `npm install` then `npm start`.
3. Start the separate .NET backend using its HTTPS launch profile (https://localhost:7071).
4. Open http://localhost:4200. Register/login, create specialty, doctor and future slot, then book.

The Angular development proxy forwards /api to the documented HTTPS backend, avoiding browser CORS changes. If the actual backend port differs, edit proxy.conf.json only. For deployment configure a same-origin reverse proxy. No fake data or fake role accounts. Management pages are demo tools visible after patient login because the reference backend does not implement admin/doctor login or role restrictions. Do not use real patient data. Backend reference may have JSON navigation cycles and a malformed RegisterRequest annotation in its extracted text; if the actual backend has these issues, its owner must resolve them. Frontend cannot fix server serialization or authorization. No payment or video-call endpoints are provided. Build and live API integration have not been verified here.

## Feature structure
Each feature has separate component, template, stylesheet, model and service. Shared HTTP and JWT interceptor live in core. Existing API and global CSS are retained. Build and live integration not verified.
