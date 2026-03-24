# Images Directory

This folder contains images used in the resume website.

## Required Images

### 1. Avatar
- **File**: `avatar.jpg`
- **Recommended size**: 200x200 to 300x300 pixels
- **Format**: JPG or PNG
- **Purpose**: Profile picture displayed in the hero section

### 2. Project Screenshots
- **Location**: `projects/` subdirectory
- **Recommended size**: 600x400 pixels (or similar aspect ratio)
- **Format**: JPG or PNG
- **Purpose**: Display project screenshots in the projects section

## Image References in resume.json

```json
{
  "avatar": "/images/avatar.jpg",
  "projects": [
    {
      "title": "Project Name",
      "image": "/images/projects/project-name.jpg",
      ...
    }
  ]
}
```

## Tips

- Compress images before adding to keep file size low
- Use JPG for photos, PNG for graphics/screenshots
- Maintain consistent aspect ratio for project images
