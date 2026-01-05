const fs = require('node:fs');

class JSONtools {
  constructor(filePath) {
    this.filePath = filePath;
    this.data = [];
  }

  createTodo(task) {
    try {
      if (task === '') throw new Error('Task cannot be empty');
      this.data.push(task);
      fs.writeFileSync(this.filePath, JSON.stringify(this.data, null, 2));
    } catch (error) {
      if (error.code === 'ENOENT') {
        console.log('This file is not found');
      } else if (error.message) {
        console.log(error.message);
      }
    }
  }
  readTodos() {}
  updateTodo() {}
  deleteTodo() {}
  filterTodos(){}
}

const main = () => {
    const todoApp = new JSONtools('todos.json');
    const args = process.argv.slice(2);

    const options = {
        create: args.includes('--create') || args.includes('-c'),
    }
    if(options.create) {
        todoApp.createTodo(args[0])
    }
}
main();
