type Priority = "low" | "medium" | "high";

interface Todo {
    id: number;
    title: string;
    done: boolean;
    priority: Priority;
}

class TodoList {
    private todos: Todo[] = [];
    private nextId = 0;

    add(title: string, priority: Priority = "medium"): Todo {
        const todo: Todo = {
            id: this.nextId++,
            title,
            done: false,
            priority
        }
        this.todos.push(todo);
        return todo;
    }

    complete(id: number): boolean {
        const todo = this.todos.find((t) => t.id === id);
        if (!todo) return false;
        todo.done = true;
        return true;
    }

    pending(): Todo[] {
        return this.todos.filter((t) => !t.done);
    }
}