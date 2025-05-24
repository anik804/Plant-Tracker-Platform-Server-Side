# Plant Tracker Server

This is the backend server for the Plant Tracker application. It is built with Node.js, Express, and MongoDB, providing RESTful API endpoints to manage plant data.

## Features

- Add new plants to the database
- Retrieve all plants
- Get details of a specific plant by ID
- Retrieve plants associated with a specific user email
- Fetch the latest 6 added plants
- Delete a plant by ID
- Update plant information by ID
- Basic server status endpoint to check if the server is running

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```bash
   cd plant-tracker-server
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create a `.env` file in the root directory and add your MongoDB credentials:
   ```
   DB_USER=your_db_username
   DB_PASS=your_db_password
   PORT=3000
   ```

## Usage

Start the server with the following command:

```bash
npm start
```

The server will run on the port specified in the `.env` file or default to port 3000.

## API Endpoints

- `POST /plants` - Add a new plant
- `GET /plants` - Get all plants
- `GET /plant/:id` - Get plant details by ID
- `GET /plants/:email` - Get plants by user email
- `GET /new_plants` - Get the latest 6 plants added
- `DELETE /del_plant/:id` - Delete a plant by ID
- `PUT /plant/:id` - Update plant information by ID
- `GET /` - Server status check

## Dependencies

- [express](https://www.npmjs.com/package/express)
- [mongodb](https://www.npmjs.com/package/mongodb)
- [cors](https://www.npmjs.com/package/cors)
- [dotenv](https://www.npmjs.com/package/dotenv)

## License

This project is licensed under the ISC License.
