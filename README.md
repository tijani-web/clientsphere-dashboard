ClientSphere – React Admin Dashboard

ClientSphere is a multi-page, responsive admin dashboard built with React as part of my Front-End Web Development Internship at Elevvo Pathways.

The project demonstrates routing, chart integration, reusable components, and responsive UI design for a fictional freelance client dashboard. It includes project management, activity tracking, analytics, and user profile settings — all powered by mock JSON data.

🚀 Features

📊 Overview Page with summary cards, charts, and recent activities

📁 Projects Page showing project list with name, status, and deadline

👤 Profile Settings Page for editing user info (mock fields)

🔔 Notification Dropdown showing 3 latest user activities

🧩 Reusable Components (cards, tables, charts, header, sidebar)

📈 Interactive Charts (using Recharts for analytics visualization)

🌓 Dark/Light mode theme toggle

🔄 Dynamic routing using React Router v6 (no page refresh)

📱 Fully responsive across mobile, tablet, and desktop

⚡ Fast performance powered by Vite

🛠️ Tech Stack

React – Component-based UI

React Router – Multi-page routing

CSS – Custom responsive styling

Recharts – Analytics charts

Lucide React – Icon library for UI and actions

Vite – Build tool for fast development

📂 Project Structure
```
src/
  components/
    DashboardWrapper.js     // parent layout (sidebar + header + routed content)
    Header.js               // top header with logo, notifications, theme toggle
    Sidebar.js              // navigation links for pages
    NotificationDropdown.js // recent activity dropdown
    SummaryCard.js          // reusable overview stat cards
    ChartComponent.js       // chart visualization (Recharts)
    Table.js                // reusable table for projects
    Footer.js               // footer info

  pages/
    Overview.js             // overview stats + recent activities + charts
    Projects.js             // project list view (cards/table)
    Profile.js              // user profile & settings page
    Settings.js             // app preferences, theme, mock options

  data/
    activities.json         // mock recent activities
    projects.json           // mock projects data
    notifications.json      // mock notification data

  styles/
    header.css
    sidebar.css
    dashboard.css
    projects.css
    chart.css
    table.css
    profile.css
    settings.css

  App.jsx                   // routing + layout
  main.jsx                  // entry point

```

⚙️ Getting Started
Prerequisites

Node.js (≥ 18.x recommended)

npm or yarn

Installation
```
git clone https://github.com/tijani-web/clientsphere-dashboard.git
cd clientSphere
npm install

```
```
npm run dev
Visit http://localhost:5173
to view the dashboard.
```
Build for production
```
npm run build
npm run preview

```

🙌 Acknowledgements

This project was completed as part of the Elevvo Pathways Front-End Web Development Internship.

Special thanks to:

Elevvo Pathways ([https://www.linkedin.com/company/elevvopaths/
]) for the opportunity

Lucide React ([https://lucide.dev/
]) – modern icon library

Recharts ([https://recharts.org/
]) – data visualization library

Vite ([https://vitejs.dev/
]) – fast build tool
