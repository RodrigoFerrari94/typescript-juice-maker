🍹 Juice Maker — Challenge
This project was created as an exercise to practice TypeScript object-oriented programming. This README describes the challenge, requirements, and expected output.

🎯 Objective
-Create a mini "juice factory" that:
-Creates juices with different ingredients
-Allows choosing whether the juice is with sugar or without sugar
-Displays a textual description of the juice

🔧 Requirements
-Type Ingredient with the values: orange, apple, banana, strawberry, pineapple.
-Interface JuiceOrder with the properties:
-name: string
-ingredients: Ingredient[]
-withSugar: boolean
-Class Juice with the properties:
-name, ingredients, withSugar, createdOn
-createdOn should be initialized with the current date in the constructor
-Include a method describe() that returns a readable string describing the juice
-Class JuiceMaker with a static method create(order: JuiceOrder): Juice that constructs and returns a new Juice.

🧾 Expected Output (example)
When creating an order and passing it through the factory, the console output should look similar to the example below. This is only an example of expected output — not a solution.
Juice {
name: 'Energy Boost',
ingredients: [ 'banana', 'strawberry', 'pineapple' ],
withSugar: false,
createdOn: 2025-10-17T18:20:00.000Z
}

Juice "Energy Boost" with banana, strawberry, pineapple — no sugar

⚙️ How to Run / Compilation Instructions

1. Install Dependencies

\*Before running the project, install all required packages:
npm install

-This will install TypeScript and Live Server (used to preview the project in the browser).

2. Check TypeScript Installation

\*Verify that TypeScript is installed and accessible:
tsc -v

-You should see a version number like Version 5.x.x.

3. Run in Development Mode

\*To continuously compile TypeScript as you edit files:
npm run dev

-This command runs tsc --watch, automatically recompiling files in the /src folder and updating the /dist folder whenever you make changes.

4. Build the Project

\*To compile the final version manually and copy the HTML file to /dist:
npm run build

This will:
-Compile TypeScript (tsc)
-Copy src/index.html to dist/index.html

5. Start the Live Server

\*To open the project in your browser on port 3000:
npm run start

-This launches Live Server, serving the compiled files from the /dist directory.
-Your browser will automatically open at:
http://127.0.0.1:3000/index.html

🗂️ Project Structure (Recommended)
typescript-juice-maker/
├── src/
│ ├── index.ts
│ ├── Juice.ts
│ ├── JuiceMaker.ts
│ └── index.html
├── dist/
├── package.json
├── tsconfig.json
└── README.md

💡 Tips

-Use npm run dev during development for automatic TypeScript recompilation.
-Use npm run build before pushing to production or GitHub Pages.
-The generated JavaScript files and HTML are located in the dist/ folder.

✨ Author
Developed by Rodrigo Ferrari — challenge proposed with assistance from ChatGPT.
