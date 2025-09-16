{
  "name": "Module",
  "type": "object",
  "properties": {
    "title": {
      "type": "string",
      "description": "Module title"
    },
    "disaster_type": {
      "type": "string",
      "enum": [
        "earthquake",
        "flood",
        "fire",
        "cyclone",
        "tsunami",
        "landslide",
        "drought"
      ],
      "description": "Type of disaster covered"
    },
    "description": {
      "type": "string",
      "description": "Module description"
    },
    "difficulty_level": {
      "type": "string",
      "enum": [
        "beginner",
        "intermediate",
        "advanced"
      ],
      "description": "Difficulty level"
    },
    "xp_reward": {
      "type": "number",
      "default": 100,
      "description": "XP points awarded for completion"
    },
    "duration_minutes": {
      "type": "number",
      "description": "Estimated completion time in minutes"
 