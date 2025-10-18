# To create a react app
# npm 6.x (outdated, but still used by some):
npm create vite@latest introdemo --template react

# npm 7+, extra double-dash is needed:
npm create vite@latest introdemo -- --template react

cd introdemo
npm install

npm run dev

## Create json server
Create a file named db.json in the root directory
npx json-server --port 3001 db.json
http://localhost:3001/notes 

## OR in Reactically
Create a file named db.json in the root directory
npm install axios
npm install json-server --save-dev
(update package.json script)
"server": "json-server -p 3001 db.json"
npm run server

References: 
    1) https://github.com/typicode/json-server
    2) https://fullstackopen.com/en/part2/getting_data_from_server

### event.preventDefault()
// prevents the default action of submitting a form
// The default action would, among other things, cause the page to reload.
    