//instaall dotenv
//npm install dotenv
//place the variables in .env file as variable='value'
//or in the command line as $env:TestVar="Varun" npx playwright test 

import dotenv from 'dotenv';
// dotenv.config();     //checks at root level for .env file
dotenv.config({path: './env_variables_usage/.env'});    //we can give custom path for .env file

console.log(process.env.TestVar)

console.log(process.env.username_)
console.log(process.env.password)
console.log(process.env.url)