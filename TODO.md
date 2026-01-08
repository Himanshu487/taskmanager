# TODO: Add Comment Feature to Tasks in Calendar and Dashboard

## Overview
Implement the ability for users to add comments to tasks directly from the calendar view and dashboard. When clicking on calendar dates, display tasks with existing comments and provide a way to add new comments.

## Tasks
- [ ] Update Task model to include a comments array field
- [ ] Add backend API endpoint for adding comments to tasks
- [ ] Update taskController.js to handle comment addition
- [ ] Update taskRoutes.js to include comment route
- [ ] Modify CalendarView.js to display comments and add comment input
- [ ] Update CalendarView.css for comment styling
- [ ] Modify Dashboard.js to display comments and add comment input (if not already present)
- [ ] Update Dashboard.css for comment styling (if needed)
- [ ] Test the comment functionality in both calendar and dashboard views
