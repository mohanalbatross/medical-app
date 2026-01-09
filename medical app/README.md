## MediCare – Online Medical Store Web Application

MediCare is a responsive online medical store web application built using HTML, CSS, and JavaScript.
This project allows users to login securely, browse medicines, upload prescriptions, manage cart, and place orders with a clean and professional UI.

## Project Features
## Authentication System

Login required to access the website

Email validation (@ symbol mandatory)

Password pattern validation:

Total 8 characters

First 5 lowercase letters

Followed by @

Last 2 numbers

Example: abcde@12

Invalid inputs show error messages below fields

Login status stored using localStorage

Logout with confirmation alert

## Home Page

Opens only after successful login

Professional navigation bar with:

Home

Medicines

Prescription

Cart

Contact

Logout

Fully responsive navbar with burger menu for mobile view

## Medicines Page

Displays available medicines

Each product can be added to cart

Cart count updates dynamically

Data stored in localStorage

## Prescription Upload

User can upload prescription image

Ready for future enhancement (medicine detection / API usage)

Clean UI for real-world simulation

## Cart Page

Displays selected medicines

 # Shows

Medicine name

Individual price

Total amount

Cart data retrieved from localStorage

Empty cart message shown if no items

## Order Confirmation

User must be logged in to confirm order

On clicking Confirm Order:

User must fill:

Name

Phone number

Address

Only after valid details:

Order confirmation message is displayed

Order details saved permanently in localStorage:

Items

Total amount

Order date & time

Delivery info

Payment mode

## Delivery & Payment

Delivery within 3 hours

Cash on Delivery option

Professional order success message shown

## Logout Functionality

Logout button available in navbar

Confirmation alert:

OK → Redirects to login page

Cancel → Stays on same page

Clears login session from localStorage

## Fully Responsive Design

Works smoothly on:

Desktop

Tablet

Mobile

Media queries used for all screen sizes

Clean layout and spacing

## Technologies Used

HTML5 – Structure

CSS3 – Styling & Responsive Design

JavaScript (Vanilla JS) – Functionality

LocalStorage – Data persistence

Font Awesome – Icons

Google Fonts (Poppins) – Typography

## Project Structure
MediCare/
│
├── login.html
├── home.html
├── product.html
├── prescription.html
├── cart.html
├── contact.html
│
├── cart.css
├── style.css
│
├── images/
│
└── README.md

## How to Run the Project

Download or clone the project

Open index.html in browser

Enter valid email & password

After login, access all pages

Add medicines → cart → confirm order

## Demo Login Details

Email: any valid email with @

Password format: abcdf@12

## Learning Outcomes

Frontend authentication logic

Form validation using JavaScript

localStorage usage

Responsive navbar design

Cart & order management logic

Real-world project structure

## Future Enhancements

Backend integration (Node.js / Express)

Database support (MongoDB)

Online payment gateway

Admin dashboard

Prescription medicine auto-detection

Order tracking system

## Developed By

mohan kumar
Frontend Developer | MERN Stack Learner