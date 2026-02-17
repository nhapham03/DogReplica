# 🐶 Dog Facts API

A simple REST API built with Node.js and Express.js that returns dog facts in JSON format.
Video Demo: https://youtu.be/LMjnWGQWUfo

## Features

- GET endpoint to retrieve dog facts
- Optional query parameter to limit results
- Basic error handling

## Installation

1. Clone the repository:
   git clone https://github.com/nhapham03/DogReplica.git
2. Install dependencies:
   npm install
3. Start the server:
   npm start

## API Usage

### GET /facts

Returns all dog facts.

### GET /facts?number=3

Returns the specified number of dog facts.

### Error Handling

If `number` is invalid (non-numeric or less than 1), the API returns a 400 error.

## Example Response

```json
{
  "facts": ["A group of pugs is called a grumble."],
  "success": true
}
```
