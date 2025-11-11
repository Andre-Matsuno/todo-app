export function Header(props){
    const {todos} = props 

    const todosLength = todos.length

    const isTasksPlural = todos.length != 1

    const taskOrTaks = isTasksPlural ? 'Tasks' : 'Task'

    return(
        <header>
            <h1 className="text-gradient">You have {todosLength} {taskOrTaks}.</h1>
        </header>
    )
}