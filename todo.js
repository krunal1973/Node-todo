const fs = require('fs');
const { json } = require('stream/consumers');
const filePath = './tasks.json';


const loadTasks = () => {
    try {
       const dataBuffer = fs.readFileSync(filePath);
        const dataJSON = dataBuffer.toString();
         return JSON.parse(dataJSON);
    } catch(error){
        return [] ;
    }
}


const savetasks = (tasks) => {
    const dataJSON = JSON.stringify(tasks);
    fs.writeFileSync(filePath, dataJSON);
    
}

const  addTask = (task ) => {
    const tasks = loadTasks();
    tasks.push({task});
    savetasks(tasks);
    console.log("task added",task)
}


const listTasks = () => {
    const tasks = loadTasks();
    tasks.forEach((task, index) => {
        console.log(`${index + 1}. ${task.task}`);
    });
}

const removeTask = (index) => {
    const task = loadTasks();
    if(index>0 && index <= task.length){
        task.splice(index -1,1);
        savetasks(task);
        console.log("task removed");
    }else{
        console.log("invalid index");
    }
}

const command = process.argv[2];
const argument = process.argv[3];


if(command === 'add'){
    addTask(argument );

}else if(command === 'list'){
    listTasks();        
}else if(command === 'remove'){
    removeTask(parseInt(argument));
}
else{
    console.log("command not recognized");
}