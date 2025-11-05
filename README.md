# 🚀 Dynamic Data Table Manager

## 🎯 Objective

[cite_start]Build a fully-featured, **Dynamic Data Table Manager** using Next.js, Redux Toolkit, and Material UI (MUI)[cite: 4]. [cite_start]This project demonstrates the ability to manage complex state, handle dynamic UIs, and implement real-world features like import/export, sorting, searching, and inline editing[cite: 5].

---

## 💻 Tech Stack

[cite_start]The project is implemented using the following required technologies[cite: 36]:

| Category | Technology | Version / Requirement |
| :--- | :--- | :--- |
| **Framework** | **Next.js** | [cite_start]14 (App Router preferred) [cite: 37] |
| **State Management** | **Redux Toolkit** | [cite_start]For global state management [cite: 38] |
| **UI Library** | [cite_start]**Material UI (MUI)** | v5+ [cite: 39] |
| **Language** | **TypeScript** | [cite_start]For type safety [cite: 40] |
| **Forms** | **React Hook Form** | [cite_start]For form handling and validation [cite: 41] |
| **CSV Parsing** | **PapaParse** | [cite_start]For uploading and parsing CSV files [cite: 42] |
| **CSV Export** | **FileSaver.js / Blob** | [cite_start]For exporting data to a `.csv` file [cite: 43] |
| **Persistence** | **localStorage / Redux Persist** | [cite_start]For storing user preferences [cite: 44] |

---

## ✨ Core Features

[cite_start]The application is built around the following features[cite: 7]:

### [cite_start]1. Table View [cite: 8]
* [cite_start]**Default Columns:** Displays the initial fields: **Name, Email, Age, and Role**[cite: 9].
* [cite_start]**Sorting:** Supports **ASC/DESC toggle sorting** on all column headers[cite: 10].
* [cite_start]**Global Search:** Implements a single input field to **search across all fields** in the data[cite: 11].
* [cite_start]**Pagination:** Implements **client-side pagination** displaying **10 rows per page**[cite: 12].

### [cite_start]2. Dynamic Columns [cite: 13]
* [cite_start]**Manage Columns Modal:** A dedicated modal for column management[cite: 14].
    * [cite_start]**Show/Hide:** Uses checkboxes to toggle the visibility of existing columns[cite: 17].
    * [cite_start]**Add New Fields:** Allows adding new columns like Department or Location[cite: 15].
    * [cite_start]**Dynamic Reflection:** Changes are immediately reflected in the main table[cite: 18].
* [cite_start]**Persistence:** Column visibility settings are **persisted** using `localStorage` or Redux Persist[cite: 19, 44].

### [cite_start]3. Import & Export [cite: 20]
* **Import CSV:**
    * [cite_start]Functionality to **upload and parse CSV** files using PapaParse[cite: 21, 22].
    * [cite_start]Displays **errors for invalid format**[cite: 23].
* **Export CSV:**
    * [cite_start]Exports the **current table view** to a `.csv` file[cite: 24, 25].
    * [cite_start]Only includes **visible columns** in the exported file[cite: 26].

---

## 🌟 Bonus Features (Optional)

The following appreciated features have been considered (or implemented):

* [cite_start]**Inline Row Editing:** Double-click a row to edit fields inline[cite: 28, 29].
    * [cite_start]Input validation (e.g., age must be a number)[cite: 30].
    * [cite_start]"Save All" and "Cancel All" buttons for bulk changes[cite: 31].
* [cite_start]**Row Actions:** Dedicated buttons for Edit and Delete (with confirmation)[cite: 32].
* [cite_start]**Theme Toggle:** Light/Dark mode implementation using MUI theming[cite: 33].
* [cite_start]**Column Reordering:** Ability to reorder columns via drag-and-drop[cite: 34].
* [cite_start]**Responsiveness:** Fully responsive design for various devices[cite: 35].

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