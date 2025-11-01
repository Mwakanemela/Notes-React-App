### initialize node backend project
npm init
### You can make the server track our changes by starting it with the --watch option:
node --watch index.js

### Let's activate the json-parser and implement an initial handler for dealing with the HTTP POST requests:
app.use(express.json())