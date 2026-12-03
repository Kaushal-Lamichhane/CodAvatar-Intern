# GraphQL Response Examples

These are illustrative examples, not responses from a live server.

## Successful query

```json
{
  "data": {
    "tasks": {
      "items": [
        {
          "id": "1",
          "title": "Learn GraphQL",
          "priority": "HIGH",
          "status": "OPEN"
        }
      ],
      "total": 1
    }
  }
}