# Flight Search Engine

[![React](https://img.shields.io/badge/React-61DAFB?logo=react\&logoColor=ffffff)](https://react.dev)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-06B6D4?logo=tailwind-css\&logoColor=ffffff)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript\&logoColor=ffffff)](https://www.typescriptlang.org)

## Description

A **modern, responsive, high-performance flight search frontend** built with **Vite + React + TypeScript**, featuring:

* Real-time filtering
* Price histogram and trend charts
* Virtualized flight lists
* Mobile-first design with sticky search and collapsible filters
* Amadeus API integration (Test environment)

You can check the **[Live Demo](https://evanigwilo.github.io/flight-search)**.

<p align="middle">
  <img src="/capture/desktop.jpg" width="63%" height='1024px' />
  <img src="/capture/mobile.jpg" width="33%"  height='1024px' />
</p>


## Features

* **Flight Search**: Origin, Destination, and Date inputs
* **Amadeus API Integration** (Test environment)
* **Complex Filters**: Stops, Airlines, Price, Duration
* **Virtualized Flight List** using `react-window`
* **Price Insights**: Histogram and trend charts using `recharts`
* **Mobile-first UI**: Sticky search bar, collapsible filters
* **Selected Flight Panel**: Highlights cheapest, fastest, and best-value flights
* **Clean Architecture**: Reusable components, stores, and thin separation of concerns


## Requirements

* [Node.js](https://nodejs.org/) (v20 or higher)
* [Yarn Package Manager](https://yarnpkg.com/)
* Modern browser for testing


## Run The Project Locally

1. **Clone the repository**

```bash
# Clone the repo
$ git clone https://github.com/evanigwilo/flight-search.git

# Change to the project directory
$ cd flight-search
```

2. **Install dependencies**

```bash
yarn install
```

3. **Set up environment variables**

Create a `.env` file in the root:

```env
VITE_AMADEUS_CLIENT_ID=your_client_id
VITE_AMADEUS_CLIENT_SECRET=your_client_secret
```

4. **Run the project locally**

```bash
yarn dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser.



## Tech Stack

* **Frontend:** React, TypeScript, Tailwind CSS
* **Build Tool:** Vite
* **Charts & Visualization:** Recharts
* **Virtualization:** react-window
* **State Management:** Custom hooks + stores



## References

* [React](https://react.dev/)
* [Tailwind CSS](https://tailwindcss.com/)
* [TypeScript](https://www.typescriptlang.org/)
* [Vite](https://vitejs.dev/)
* [Amadeus API](https://developers.amadeus.com/)
