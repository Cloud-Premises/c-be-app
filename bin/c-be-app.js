#!/usr/bin/env node

import inquirer from "inquirer";

async function mainMenu() {
  const { category } = await inquirer.prompt([
    {
      type: "list",
      name: "category",
      message: "Select a type of backend framework:",
      choices: [
        { name: "1. Full-Featured Web Frameworks", value: "full" },
        { name: "2. Lightweight & Microservice-Oriented", value: "micro" },
        { name: "3. API & GraphQL Specific", value: "api" },
        { name: "4. Serverless & Edge-Oriented", value: "serverless" },
        new inquirer.Separator(),
        { name: "X Exit", value: "exit" },
      ],
    },
  ]);

  if (category === "exit") {
    console.log("Exited!");
    process.exit(0);
  }

  await frameworkMenu(category);
  await mainMenu();
}

async function frameworkMenu(category) {
  let frameworks = [];

  switch (category) {
    case "full":
      frameworks = [
        "Express.js",
        "Koa.js",
        "Fastify",
        "NestJS",
        "Hapi.js",
        "AdonisJS",
        "Sails.js",
        new inquirer.Separator(),
        "← Back to Main Menu",
      ];
      break;
    case "micro":
      frameworks = [
        "Micro",
        "Moleculer",
        "FeathersJS",
        "ActionHero",
        new inquirer.Separator(),
        "← Back to Main Menu",
      ];
      break;
    case "api":
      frameworks = [
        "Apollo Server",
        "GraphQL Yoga",
        "Restify",
        new inquirer.Separator(),
        "← Back to Main Menu",
      ];
      break;
    case "serverless":
      frameworks = [
        "Serverless Framework",
        "Architect",
        "Vercel/Netlify Functions",
        new inquirer.Separator(),
        "← Back to Main Menu",
      ];
      break;
  }

  const { framework } = await inquirer.prompt([
    {
      type: "list",
      name: "framework",
      message: "Choose a framework:",
      choices: frameworks,
    },
  ]);

  if (framework === "← Back to Main Menu") {
    return;
  }

  console.log(`You selected: ${framework}`);
  // TODO: Add logic to scaffold or configure selected framework
}

mainMenu();
