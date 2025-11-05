# 🚀 Dynamic Data Table Manager

## 🎯 Objective

Build a fully-featured, **Dynamic Data Table Manager** using Next.js, Redux Toolkit, and Material UI (MUI).This project demonstrates the ability to manage complex state, handle dynamic UIs, and implement real-world features like import/export, sorting, searching, and inline editing.

---

## 💻 Tech Stack

The project is implemented using the following required technologies:

| Category | Technology | Version / Requirement |
| :--- | :--- | :--- |
| **Framework** | **Next.js** | 14 (App Router preferred) |
| **State Management** | **Redux Toolkit** | For global state management |
| **UI Library** | **Material UI (MUI)** | v5+  |
| **Language** | **TypeScript** | For type safety  |
| **Forms** | **React Hook Form** |For form handling and validation |
| **CSV Parsing** | **PapaParse** | For uploading and parsing CSV files |
| **CSV Export** | **FileSaver.js / Blob** |For exporting data to a `.csv` file  |
| **Persistence** | **localStorage / Redux Persist** | For storing user preferences  |

---

## ✨ Core Features

The application is built around the following features:

### 1. Table View
**Default Columns:** Displays the initial fields: **Name, Email, Age, and Role**.
**Sorting:** Supports **ASC/DESC toggle sorting** on all column headers.
**Global Search:** Implements a single input field to **search across all fields** in the data.
**Pagination:** Implements **client-side pagination** displaying **10 rows per page**.

### 2. Dynamic Columns 
**Manage Columns Modal:** A dedicated modal for column management.
**Show/Hide:** Uses checkboxes to toggle the visibility of existing columns.
**Add New Fields:** Allows adding new columns like Department or Location.
**Dynamic Reflection:** Changes are immediately reflected in the main table.
**Persistence:** Column visibility settings are **persisted** using `localStorage` or Redux Persist.

### 3. Import & Export 
* **Import CSV:**
    * Functionality to **upload and parse CSV** files using PapaParse.
    * Displays **errors for invalid format**.
* **Export CSV:**
    * Exports the **current table view** to a `.csv` file.
    * Only includes **visible columns** in the exported file.

---

## 🌟 Bonus Features (Optional)

The following appreciated features have been considered (or implemented):

**Inline Row Editing:** Double-click a row to edit fields inline.
    * Input validation (e.g., age must be a number).
    * "Save All" and "Cancel All" buttons for bulk changes.
**Row Actions:** Dedicated buttons for Edit and Delete (with confirmation).
**Theme Toggle:** Light/Dark mode implementation using MUI theming.
**Column Reordering:** Ability to reorder columns via drag-and-drop.
**Responsiveness:** Fully responsive design for various devices.

---

## 🛠 Getting Started

This project was bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

### Prerequisites

1.  **Clone the repository:**
    ```bash
    git clone [YOUR_REPO_URL]
    cd dynamic-data-table-manager
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or yarn install
    ```

### Running the Development Server

First, run the development server:

```bash
npm run dev
# or
yarn dev