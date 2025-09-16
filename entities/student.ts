{
  "name": "Student",
  "type": "object",
  "properties": {
    "student_id": {
      "type": "string",
      "description": "Unique student identifier"
    },
    "name": {
      "type": "string",
      "description": "Student's full name"
    },
    "email": {
      "type": "string",
      "format": "email",
      "description": "Student's email address"
    },
    "school_name": {
      "type": "string",
      "description": "School or college name"
    },
    "grade_level": {
      "type": "string",
      "description": "Grade or class level"
    },
    "total_xp": {
      "type": "number",
      "default": 0,
      "description": "Total experience points earned"
    },
    "badges": {
      "type": "array",
      "items": {
        "type": "string"
      },
      "default": [],
      "description": "Array of earned badge names"
    },
    "completed_modules": {
      "type": "array",
      "items": {
        "type": "string"
 