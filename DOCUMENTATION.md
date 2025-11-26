## Approach
I approached this challenge by breaking it down into distinct layers: Backend logic first, then HTML structure, JavaScript functionality, and finally CSS styling. My reasoning was that the backend/JS needed to be functional before I worried about the CSS.

I used the official Python documentation to understand file handling for the average function and MDN Web Docs for refreshing my memory on the fetch API and CSS Grid.

## Objectives - Innovative Solutions
1. Handling Missing Data

For the objective regarding data gaps (e.g. missing prices), I had to make a design choice. I considered simply hiding the broken records, but decided that was bad User Experience (UX). Instead I implemented a check in the JavaScript loop:

If a price is null, the UI displays "Contact for pricing" instead of crashing or showing "null".

This ensures the application remains robust even when the database is imperfect.

2. User-Friendly Input

The backend endpoint used Form(...) parameters, which meant I couldn't just send a standard JSON object. I researched how to replicate an HTML form submission via JavaScript and found the FormData() object. I implemented this in the createMedicine function to correctly package the user's input before sending the POST request.

3. Design Improvements

The original design was a basic list. I significantly improved this by implementing a CSS Grid Layout:

I used grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)) to create a responsive card layout.

This allows the medicines to display as cards that automatically adjust to fit the screen size (mobile vs desktop) without needing complex media queries.

I also added hover effects and a "medical" color scheme (Blue/Red) to make the app feel more professional.

4. Backend Analytics

For the quarterly report objective, I wrote a Python function @app.get("/average"). A key challenge here was the "dirty data"—calculating the average of null values causes errors. I added logic to explicitly filter out None values before performing the division to ensure the server wouldn't crash.

## Problems Faced
Setup & Environment

Issue: I initially struggled to set up the environment. The provided start.ps1 script failed because it couldn't find requirements.txt.
Solution: I realized the script was looking in the root directory, but the file was inside the backend folder. I manually ran pip install -r backend/requirements.txt and started the server using python backend/main.py from the root.

Git & OneDrive Conflict

Issue: My local file system (OneDrive) locked files while Git was trying to rename remote references, causing permission errors.
Solution: I paused OneDrive syncing and manually configured the remotes using git remote set-url to point to my own repository while keeping the upstream link for reference.

Relative File Paths in Python

Issue: The frontend displayed a "Failed to load data" error. Upon checking the terminal, the backend was crashing with a FileNotFoundError because it could not locate data.json.
Solution: The issue was caused by running the server from the project root (python backend/main.py), which made the relative path open('data.json') look in the wrong folder. I resolved this by navigating into the backend directory (cd backend) before running python main.py, ensuring the script's working directory matched the file location.

## Evaluation
Overall, I am happy with the outcome. The application is functional, robust against bad data, and looks significantly better than the starting template.

If I had more time, I would improve the following:

Validation: currently, the backend accepts any string. I would add validation to ensure prices are positive numbers.

Edit Functionality: The backend supports updates, but I didn't have time to build a frontend UI for editing existing medicines.
