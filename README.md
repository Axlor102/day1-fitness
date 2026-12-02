# Day 1 Fitness

A beginner-friendly workout app. Pick where you train, confirm the equipment you have, and get a simple weekly plan with how-to guides, a rest timer and a history of your progress.

Built as a showcase project for Info Sys 180 at the University of Wisconsin Oshkosh.

## Features

- **Equipment checklist** for a commercial gym or a home gym, with photos and AI photo identification
- **Workout plan** for 2, 3 or 4 days a week: compound lifts first (longer rest), then isolation exercises (shorter rest), about an hour per workout
- **How-to cards** with start and finish diagrams, steps, muscles worked and a safety tip
- **Rest timer, set checkboxes and a weight log**
- **History and progress charts**, saved to a free account (optional)
- Works on phones and can be **installed to the home screen**, and it works offline

## How it's built

Plain HTML, CSS and JavaScript with no build step, hosted on GitHub Pages. Accounts and workout history use [Supabase](https://supabase.com) (email + password sign-in, with row-level security so each person only sees their own data).

## Setting it up yourself

1. Create a free Supabase project. In **SQL Editor**, run `supabase-setup.sql`.
2. In **Project Settings > API**, copy the Project URL and the `anon` public key into `config.js`.
3. In **Authentication > URL Configuration**, set the Site URL to your GitHub Pages address.
4. Push this folder to a GitHub repository and turn on **Settings > Pages** (deploy from the `main` branch, root folder).

## Photo credits

Equipment photos come from Wikimedia Commons. Each photo's credit and license are shown with the photo in the app, linked to its Commons page.
