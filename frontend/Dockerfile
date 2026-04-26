from node:20

workdir /frontend

copy package*.json ./

run npm i 

copy . . 

expose 5173

cmd ["npm" , "run" , "dev" , "--" , "--host"]
