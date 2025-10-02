import { computed, useSignal } from "@preact/signals";
import { Column, Task } from "./Column.tsx";

export function Board() {
	const someTaskDragging = useSignal(false);
  const tasks = useSignal([
    {
      id: "1",
			column: "To Do",
      title: "Task 1",
      description: "Description 1",
    },
		{
			id: "6",
			column: "To Do",
			title: "Task 6",
			description: "Description 6",
		},
		{
			id: "7",
			column: "To Do",
			title: "Task 7",
			description: "Description 7",
		},
		{
			id: "2",
			column: "Backlog",
			title: "Task 2",
			description: "Description 2",
		},
		{
			id: "3",
			column: "Test",
			title: "Task 3",
			description: "Description 3",
		},
		{
			id: "4",
			column: "Test",
			title: "Task 4",
			description: "Description 4",
		},
		{
			id: "5",
			column: "Test",
			title: "Task 5",
			description: "Description 5",
		}
  ]);

	const columns = computed(() => tasks.value.reduce((list, task) => {
		list[task.column] ??= []
		list[task.column].push(task);
		return list;
	}, {} as Record<string, Task[]>));

	console.log(columns.value);

  return (
    <div class="board">
      {Object.entries(columns.value).map(([column, tasks]) => (
        <Column key={column} title={column} tasks={tasks} someTaskDragging={someTaskDragging} />
      ))}
    </div>
  );
}