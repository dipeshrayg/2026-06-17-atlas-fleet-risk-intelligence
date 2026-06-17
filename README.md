# Atlas Fleet Risk Intelligence

Atlas Fleet Risk Intelligence is a professional-grade web application designed for insurance underwriting and risk assessment of vehicle fleets. It delivers real-time fleet metric visualizations and an intuitive risk assessment dashboard to help analyze and mitigate risks effectively.

---

## Table of Contents

1. [Overview](#overview)
2. [Features](#features)
3. [Getting Started](#getting-started)
4. [How to Use](#how-to-use)
    - [Fleet Overview](#fleet-overview)
    - [Risk Assessment](#risk-assessment)
    - [Settings](#settings)
5. [What It Demonstrates](#what-it-demonstrates)

---

## Overview

Atlas Fleet Risk Intelligence is a single-page application (SPA) built with vanilla JavaScript, HTML, and CSS. Its modern and professional design focuses on data visualization, aiming to assist insurance companies and fleet managers in making data-driven decisions to manage and mitigate risks.

---

## Features

- **Fleet Overview Dashboard:**
  - Interactive chart that displays fleet metrics (e.g., total vehicles, active risks) in real-time.
  - Dynamic updates based on simulated fleet data.

- **Risk Assessment Table:**
  - Detailed table to display risk-related information for each vehicle in the fleet.
  - Filtering and sorting capabilities by risk level.

- **User Settings:**
  - Configure update intervals for the application.
  - Form submission to save user preferences.

- **Responsive Design:**
  - Works seamlessly across desktop, tablet, and mobile interfaces.

---

## Getting Started

To run Atlas Fleet Risk Intelligence, follow these steps:

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/atlas-fleet-risk-intelligence.git
   ```

2. Navigate to the project directory:
   ```bash
   cd atlas-fleet-risk-intelligence
   ```

3. Open the `index.html` file in any modern web browser (e.g., Chrome, Firefox, Edge, Safari).

No additional dependencies or installations are required. The application runs entirely in the browser.

---

## How to Use

### Fleet Overview

1. Open the **Fleet Overview** view by clicking "Fleet Overview" in the sidebar.
2. Observe real-time fleet metrics displayed in the chart and key performance indicators (KPIs), such as:
   - **Total Vehicles**
   - **Active Risks**
3. Metrics automatically update based on simulated data.

### Risk Assessment

1. Navigate to the **Risk Assessment** view by clicking "Risk Assessment" in the sidebar.
2. Use the **Risk Level Filter** dropdown to filter vehicles by their risk level (e.g., All, Low, Medium, High).
3. The table dynamically updates to show relevant vehicles and their most recent risk-related data, including:
   - Vehicle ID
   - Risk Level (Low, Medium, High)
   - Last Incident (e.g., date and description)
4. Click column headers to sort the table by that column.

### Settings

1. Go to the **Settings** view by selecting "Settings" from the sidebar.
2. Adjust the **Update Interval** (in minutes) for updating the fleet dashboard.
3. Click **Save Settings** to apply your changes.

---

## What It Demonstrates

Atlas Fleet Risk Intelligence is designed to showcase the following concepts and features:

1. **Single-Page Application Architecture:**
   - A persistent layout with a sidebar, topbar, and dynamic views toggled through hash-based routing.
2. **Dynamic Data Visualization:**
   - Real-time charting using the `<canvas>` element to display fleet metrics and trends.
   - Demonstrates how to handle and visualize simulated data effectively.
3. **Interactive Tables:**
   - Implementation of interactive sorting and filtering in a risk assessment table.
   - Dynamic DOM manipulation for displaying tabular data.
4. **Customizable Settings:**
   - User-configurable settings (e.g., update interval) that impact the application's behavior.
5. **Modern UI/UX Design:**
   - A clean and professional design using CSS custom properties and reusable design tokens.
   - A responsive layout that adjusts seamlessly across devices.

---

For any questions or issues, feel free to open an issue in the GitHub repository or contact the project maintainers.

Enjoy exploring Atlas Fleet Risk Intelligence, and harness the power of data-driven risk management!