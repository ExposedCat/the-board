import { computed, effect, Signal, useSignal } from "@preact/signals";
import { useRef } from "preact/hooks";

export type Task = {
  id: string;
  title: string;
  description: string;
}

type ColumnProps = {
  title: string;
	tasks: Task[];
	someTaskDragging: Signal<boolean>;
}

function Task({task, someTaskDragging, isHoveringCard}: {task: Task, someTaskDragging: Signal<boolean>, isHoveringCard: Signal<boolean>}) {
	const taskRef = useRef<HTMLDivElement>(null);
	const showBottomSlot = useSignal(false);

	const isDragging = useSignal(false);

	const onMouseDown = (event: MouseEvent) => {
		isDragging.value = true;
		someTaskDragging.value = true;
		if (typeof document !== 'undefined') {
			document.documentElement.style.cursor = 'grabbing';
			document.documentElement.style.userSelect = 'none';
		}
		if (!taskRef.current || !isDragging.value) return;
		taskRef.current.style.top = `${event.clientY}px`;
		taskRef.current.style.left = `${event.clientX}px`;
	};

	const onMouseUp = (event: MouseEvent) => {
		isDragging.value = false;
		someTaskDragging.value = false;
		if (typeof document !== 'undefined') {
			document.documentElement.style.cursor = 'unset';
			document.documentElement.style.userSelect = 'unset';
		}
	};

	const onMouseMove = (event: MouseEvent) => {
		if (!taskRef.current || !isDragging.value) return;
		taskRef.current.style.top = `${event.clientY}px`;
		taskRef.current.style.left = `${event.clientX}px`;
	};

	const onTaskMouseEnter = (event: MouseEvent) => {
		console.log('onTaskMouseEnter', event.target);
		showBottomSlot.value = someTaskDragging.value;
		isHoveringCard.value = someTaskDragging.value;
	};

	const onTaskMouseLeave = (event: MouseEvent) => {
		showBottomSlot.value = false;
		isHoveringCard.value = false;
	};

	const style = computed(() => isDragging.value ? ({
		opacity: 0.5,
		position: 'absolute',
		pointerEvents: 'none'
	}) : {});

	effect(() => {
		if (typeof document === 'undefined') return;
		document.addEventListener('mousemove', onMouseMove);
		document.addEventListener('mouseup', onMouseUp);
		return () => {
			document.removeEventListener('mousemove', onMouseMove);
			document.removeEventListener('mouseup', onMouseUp);
		}
	})

	return (
		<div
			class="task-container"
			ref={taskRef}
			style={style.value}
			onMouseLeaveCapture={onTaskMouseLeave}
			onMouseEnter={onTaskMouseEnter}
			onMouseDown={onMouseDown}
		>
			<div
				class="task"
				style={{
					pointerEvents: 'none'
				}}
			>
				<p class="task-title">{task.title}</p>
				<p class="task-description">{task.description}</p>
			</div>
			{showBottomSlot.value && <div class="task-slot"></div>}
		</div>
	)
}

export function Column({title, tasks, someTaskDragging}: ColumnProps) {
	const isHoveringColumn = useSignal(false);
	const isHoveringCard = useSignal(false);

	const onColumnMouseEnter = (event: MouseEvent) => {
		isHoveringColumn.value = true;
	}

	const onColumnMouseLeave = (event: MouseEvent) => {
		isHoveringColumn.value = false;
	}

  return (
		<div class="column" onMouseEnter={onColumnMouseEnter} onMouseLeave={onColumnMouseLeave}>
			<p class="title">{title}</p>
			{!isHoveringCard.value && isHoveringColumn.value && someTaskDragging.value && <div class="task-slot"></div>}
			{tasks.map((task) => <Task key={task.id} task={task} someTaskDragging={someTaskDragging} isHoveringCard={isHoveringCard} />)}
		</div>
  );
}
