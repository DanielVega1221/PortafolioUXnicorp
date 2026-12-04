import type { GoalOption, Question } from "./types";

export const GOAL_OPTIONS_EN: GoalOption[] = [
  {
    id: "contact",
    label: "Get in touch",
    detail:
      "Questions, quotes or meetings. The goal is for the person to take the first step and write to you.",
  },
  {
    id: "sell",
    label: "Buy or book",
    detail:
      "The website should lead to a specific purchase or booking, without relying on someone writing to you first.",
  },
  {
    id: "brand",
    label: "Get to know my work",
    detail:
      "You want people to understand what you do and remember you, even if the sale comes later.",
  },
  {
    id: "unclear",
    label: "I'm not entirely sure",
    detail:
      "That's normal. If there's no answer yet, the diagnosis starts by helping you define what you want to happen.",
  },
];

export const GOAL_PROMPT_EN = "What do you want someone who lands on your website to do?";
export const GOAL_HELPER_EN =
  "This doesn't add or subtract points. It helps us tailor the diagnosis to your case.";
export const GOAL_LOOK_EN =
  "Think of the last inquiry or sale that came through your website: what did that person do before writing to you?";

export const QUESTIONS_EN: Question[] = [
  {
    id: "clarity",
    label: "It's clear",
    phase: "Clarity",
    phaseHint: "What's clear on the first screen",
    prompt: "Is it immediately clear what you do and who it's for?",
    helper:
      "Think of someone who has never seen you. If it takes them a while to place you, they leave. The first screen has to answer that without scrolling.",
    look: "Look at your homepage title and subhead without scrolling. Is it clear what you do and who it's for?",
    options: [
      {
        id: "clear",
        label: "It's clear right away",
        detail:
          "The first screen makes clear what you do, who it's for and what problem you solve. No scrolling or guessing needed.",
        score: 100,
      },
      {
        id: "partial",
        label: "It's clear, but it takes effort",
        detail:
          "The information is there, but you have to read a couple of paragraphs to place yourself. Some people leave before they get there.",
        score: 55,
      },
      {
        id: "unclear",
        label: "It's hard to understand",
        detail:
          "The headline is generic or talks about you, not the customer. A first-time visitor can't tell what you offer or whether it's for them.",
        score: 15,
      },
    ],
  },
  {
    id: "trust",
    label: "It builds trust",
    phase: "Trust",
    phaseHint: "What proves you're reliable",
    prompt: "Why would someone choose you over someone else?",
    helper:
      "Trust isn't claimed — it's shown. Case studies, names, results or reviews are worth more than saying you're trustworthy.",
    look: "Look for cases, clients, results or reviews. Do they show up before the middle of the page?",
    options: [
      {
        id: "proof",
        label: "There's clear proof",
        detail:
          "Case studies, named clients, concrete results or real reviews. They're visible without searching and back up what you say.",
        score: 100,
      },
      {
        id: "some",
        label: "There's some, but it's hidden",
        detail:
          "Cases or testimonials exist, but they're at the bottom of the page or in a separate section. Almost nobody gets to see them.",
        score: 55,
      },
      {
        id: "none",
        label: "Almost nothing",
        detail:
          "Only lines like “we're reliable” or “we work with quality”. Without names or results, it's a promise nobody can verify.",
        score: 15,
      },
    ],
  },
  {
    id: "action",
    label: "It's easy to move forward",
    phase: "Action",
    phaseHint: "How short the path is",
    prompt: "How easy is it to find the main button and complete it?",
    helper:
      "The main button is the one that leads to what you want to happen: writing to you, buying, booking or seeing your work. Every extra click or doubt loses people who were already interested.",
    look: "Go through your site as if you were a customer and count the clicks to that button. Can it be completed from a phone in under a minute?",
    options: [
      {
        id: "easy",
        label: "It's very easy to complete",
        detail:
          "The button is easy to find and the action takes a few clicks, phone included. No doubts, no long forms.",
        score: 100,
      },
      {
        id: "friction",
        label: "It works, but there's friction",
        detail:
          "The button is there, but the path has extra steps: long forms, hard-to-see buttons or details asked twice.",
        score: 55,
      },
      {
        id: "hard",
        label: "It's hard or unclear",
        detail:
          "The button can't be found, the form fails or you have to write an email by hand. Interested people get lost along the way.",
        score: 15,
      },
    ],
  },
  {
    id: "mobile",
    label: "It works on mobile",
    phase: "Mobile",
    phaseHint: "How it feels on a phone",
    prompt: "How does your website feel on a phone?",
    helper:
      "It's where problems show the most and are forgiven the least. Test it on mobile data, not on office Wi-Fi.",
    look: "Open it on mobile data and try to reach the button with your thumb. Does it load fast? Can you read it without zooming?",
    options: [
      {
        id: "smooth",
        label: "Fast and comfortable",
        detail:
          "It loads in a few seconds on mobile data, text is readable without zooming and buttons are within thumb reach.",
        score: 100,
      },
      {
        id: "slow",
        label: "It works, but it's awkward",
        detail:
          "It's usable, but it loads slowly, text is too small or buttons are so close together they're easy to mistap.",
        score: 55,
      },
      {
        id: "broken",
        label: "It's a problem",
        detail:
          "It breaks, overflows or takes so long that people leave. Mobile is where opportunities are lost the most.",
        score: 15,
      },
    ],
  },
];
