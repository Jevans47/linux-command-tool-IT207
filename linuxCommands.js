const fs = require('fs');

const command = process.argv[2];
const word = process.argv[3];
const file = process.argv[4];

if (command === 'cat'){
  let data = fs.readFileSync(word, 'utf8');
  console.log(data);

}else if (command === 'wc') {
  let data = fs.readFileSync(word, 'utf8');
  let lines = data.split('\n');
  console.log(lines.length);

}else if (command === 'grep') {
  let data = fs.readFileSync(file, 'utf8');
  let lines = data.split('\n');
  for (let i = 0; i < lines.length; i++) {
    if(lines[i].includes(word)) {
      console.log(lines[i]);
    }
  }
}else if (command === 'searchcount') {
  let data = fs.readFileSync(file, 'utf8');
  let lines = data.split('\n');
  let count = 0;
  for(let i = 0; i < lines.length; i++){
    if(lines[i].includes(word)) {
      count++;
    }
  }
  console.log('Matching lines: ' + count);
}else{
  console.log('Invalid command');
}