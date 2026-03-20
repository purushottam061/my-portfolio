# My Portfolio — Lab 2: Web Programming with DB Connection and AJAX

A full-stack portfolio website built with Node.js, Express.js, PostgreSQL, and AJAX.

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** PostgreSQL (via Docker)
- **Frontend:** HTML, CSS, Vanilla JavaScript (AJAX with Fetch API)
- **Security:** Token-based auth middleware, parameterized SQL queries, dotenv
- **SEO:** Meta tags, sitemap.xml, robots.txt, Lighthouse score 100

## Pages

| Route          | Description                          |
| -------------- | ------------------------------------ |
| `/`            | Home page                            |
| `/about`       | About page                           |
| `/projects`    | Projects loaded dynamically via AJAX |
| `/contact`     | Contact form (saves to PostgreSQL)   |
| `/admin`       | Admin panel (token protected)        |
| `/sitemap.xml` | XML sitemap                          |
| `/robots.txt`  | Robots file                          |

## How to Run Locally

### 1. Clone the repo

```bash
git clone https://github.com/your-username/my-portfolio.git
cd my-portfolio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create `.env` file

```env
PORT=3000
ADMIN_TOKEN=mysecrettoken123
DB_USER=admin
DB_HOST=localhost
DB_NAME=portfolio
DB_PASSWORD=secret123
DB_PORT=5432
```

### 4. Start PostgreSQL with Docker

```bash
docker run --name portfolio-db \
  -e POSTGRES_USER=admin \
  -e POSTGRES_PASSWORD=secret123 \
  -e POSTGRES_DB=portfolio \
  -p 5432:5432 -d postgres
```

### 5. Run the server

```bash
npm run dev
```

Visit `http://localhost:3000`
