# Dreamy Dessert Shop

A one-page website that sells dessert items in Shreveport, LA. It has an Ai assistant to answer common question for customers visiting the site.

-**LIVE SITE:** [Dreamy Dessert Shop](https://babysodacodex.github.io/level-2-capstone/)

-**REPO SITE:** 
https://github.com/BabySodaCodex/level-2-capstone.git

![Dreamy Dessert Shop Homepage](images/hero.png)

Dreamy Dessert Shop sells hand crafted desserts and offers catering on larger orders:

- 4 desserts for sale with quantity and price
- 4 shop location and hours
- an AI assitant that can answer common questions

## How the AI Assistant works

1. The user asks a question and click **Ask Us**.
2. `script.js` sends the question and system prompt to the **proxy-key** server on Render.
3. *proxy-key* adds my Gemini key and asks Gemini.
4. The answer comes back and shows up in the message bubble. 


> My API key is not in my repo. It only live in Render

## System Prompt
- Answers **only questions about Dreamy Dessert Shop.
- Use only facts that I gave it, never makes up prices or locations.
- Politely says no to anything else

## My Challenges 
| Challenge | What it does | Where the code is |
| --- | --- | --- |
| G | Toggle Darkmode| ` "text/tailwindcss custom-variant|
| H | Quick questions | Event listeners at the bottom of `script.js` | 

## Built with

- HTML
- Tailwind CSS
- JavaScript (`fetch`, `async/await`)
- My proxy-key server on Render + Gemini

## What I Learned

How to keep an API key out of my code using a proxy server.
How to give my chatbot rules, using a system prompt. 