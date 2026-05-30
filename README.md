# Little Lemon Restaurant App

React capstone project for the Little Lemon restaurant. The application presents a responsive restaurant website and includes a functional table booking flow with form validation, available time updates, and a booking confirmation screen.

## Project Overview

The goal of this project is to demonstrate core front-end development skills from the Meta Front-End Developer Capstone:

- Building a React single-page application with reusable components.
- Creating a user-friendly booking form for restaurant reservations.
- Applying semantic HTML, accessible labels, ARIA attributes, and responsive layout rules.
- Validating user input and showing meaningful error messages.
- Covering the booking flow with unit tests.
- Providing clear setup and testing instructions for peer review.

The reservation feature is the main completed workflow. Menu, order online, and login pages are included as placeholder routes because they are outside the required scope of the capstone submission.

## Features

- Responsive home page with hero content, specials, testimonials, and restaurant information.
- Reservation page with a Formik and Yup powered booking form.
- Required-field validation for name, email, phone, date, time, and guest count.
- Guest count limits from 1 to 12.
- Date-based available time updates through the mock API.
- Disabled submit button until the form is valid.
- Confirmation page after a successful booking submission.
- Basic route coverage through React Router.
- Unit tests for booking page behavior and form validation.

## Assignment Criteria Checklist

- UX/UI design is implemented with a clear restaurant experience and responsive pages.
- Accessibility tags are included through form labels, alt text, form roles, and ARIA attributes.
- Unit tests are included for the booking form and booking page.
- The booking form is functional and applies validation before submission.
- Layouts use semantic structure and adapt to mobile and desktop screens.
- The project is ready to be committed to a Git repository.
- Code is organized into components, data, styles, assets, and mock API folders.
- Edge cases such as missing fields, invalid email, invalid phone number, and guest limits show meaningful messages.
- This README explains how to install, run, test, and build the project.

## Tech Stack

- React
- React Router
- JavaScript
- CSS
- Formik
- Yup
- React Testing Library
- Jest
- Font Awesome
- React Items Carousel

## Project Structure

```text
public/
  index.html
  manifest.json
src/
  assets/
  components/
    booking-form/
    booking-page/
    confirmed-booking/
    footer/
    header/
    home/
    reusable form controls
  data/
  mock-api/
  styles/
  App.js
  index.js
```

## Getting Started

### Prerequisites

- Node.js
- npm
- A modern browser such as Chrome, Edge, Firefox, or Safari

### Install Dependencies

```bash
npm install
```

### Run The App

```bash
npm start
```

The development server opens the app at:

```text
http://localhost:3000
```

### Run Tests

```bash
npm test -- --watchAll=false
```

### Create A Production Build

```bash
npm run build
```

The optimized output is generated in the `build/` folder.

## Booking Form Validation

The booking form validates the following fields:

- Full name is required.
- Email is required and must use a valid email format.
- Phone number is required and accepts digits with an optional leading `+`.
- Date is required.
- Time is required and must match `HH:MM`.
- Number of guests is required and must be between 1 and 12.
- Occasion and message fields are optional.

If a field is invalid, an error message appears near the related input. The booking button remains disabled until the entered data is valid.

## Notes For Reviewers

This project focuses on the required reservation workflow for the capstone. The menu, login, and online order routes are intentionally shown as under-construction pages. The mock API is used locally to simulate available booking times and successful form submission.
