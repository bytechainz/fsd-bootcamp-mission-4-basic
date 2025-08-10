let todos = [
  { id: 0, task: 'Belanja bahan makanan', prior: 'Low', date: '20250626', done: false }
];

const currentCalendar = { month: 7, year: 2025 };

const days = { Sunday: 'SUN', Monday: 'MON', Tuesday: 'TUE', Wednesday: 'WED', Thursday: 'THU', Friday: 'FRI', Saturday: 'SAT' };
const months = { January: 'Jan', February: 'Feb', March: 'Mar', April: 'Apr', May: 'May', June: 'Jun', July: 'Jul', August: 'Aug', September: 'Sep', October: 'Oct', November: 'Nov', December: 'Dec' };

const padNumber = num => String(num).padStart(2, '0');

const resetForm = () => {
  document.querySelector('[name="task"]').value = "";
  document.querySelector('[name="date"]').value = "";
  document.querySelector('[name="priority"]').value = "Low";
};

const toggleDone = el => {
  const todoId = Number(el.dataset.id);
  todos = todos.map(todo => todo.id === todoId ? { ...todo, done: !todo.done } : todo);
  renderTaskByDate(el.dataset.group);
};

const renderTaskByDate = date => {
  const getTodos = todos.filter(e => e.date === date);

  const makeTodoHTML = todo => {
    const colors = { Low: 'green', Medium: 'yellow', High: 'orange', Urgent: 'red' };
    const color = colors[todo.prior] || 'gray';
    return `
      <div data-id="${todo.id}" data-group="${date}" onclick="toggleDone(this)" 
           class="flex items-start py-6 border-b border-gray-200 cursor-pointer">
        <input type="checkbox" class="w-5 h-5 accent-black peer" ${todo.done ? "checked" : ""}>
        <div class="ml-4 -mt-1">
          <span class="block text-gray-600 mb-1 ${todo.done ? "line-through" : ""}">${todo.task}</span>
          <span class="bg-${color}-50 text-sm text-${color}-600 px-2 rounded-sm">${todo.prior} - ${formatDate(todo.date)}</span>
        </div>
      </div>`;
  };

  console.log(getTodos.filter(t => t.done))

  document.querySelector('#todos-section').innerHTML = getTodos.map(makeTodoHTML).join('');
  document.querySelector('#done-section').innerHTML = getTodos.filter(t => t.done).map(makeTodoHTML).join('');
};

const formatDate = (date) => {
  const year = date.substring(0, 4);
  const month = date.substring(4, 6);
  const day = date.substring(6, 8);

  // Option 1: YYYY-MM-DD
  return `${year}-${month}-${day}`;
};

const renderByDate = el => {
  document.querySelectorAll('#calendar-section div').forEach(d => {
    d.classList.remove('bg-orange-600', '!text-black', '!border-gray-700');
  });
  el.classList.add('bg-orange-600', '!text-black', '!border-gray-700');
  renderTaskByDate(String(el.dataset.date));
};

const renderTime = () => {
  const dateNow = document.querySelector('#date-today');
  const timeNow = document.querySelector('#time-now');
  setInterval(() => {
    const now = new Date();
    dateNow.innerHTML = `${Object.keys(days)[now.getDay()]}, ${padNumber(now.getDate())} ${Object.keys(months)[now.getMonth()]} ${now.getFullYear()}`;
    timeNow.innerHTML = `${padNumber(now.getHours())}:${padNumber(now.getMinutes())}:${padNumber(now.getSeconds())}`;
  }, 1000);
};

const renderCard = () => {
  const tasks = { Low: 0, Medium: 0, High: 0, Urgent: 0 };
  todos.forEach(todo => tasks[todo.prior] = (tasks[todo.prior] || 0) + 1);
  document.querySelector('#card-urgent').innerText = tasks.Urgent;
  document.querySelector('#card-high').innerText = tasks.High;
  document.querySelector('#card-medium').innerText = tasks.Medium;
  document.querySelector('#card-low').innerText = tasks.Low;
};

const renderCalendar = (year, month) => {
  const totalDays = new Date(year, month + 1, 0).getDate();
  const html = Array.from({ length: totalDays }, (_, i) => {
    const date = new Date(year, month, i + 1);
    return `
      <div onclick="renderByDate(this)" data-date="${date.getFullYear()}${padNumber(date.getMonth() + 1)}${padNumber(date.getDate())}"
           class="group items-center w-20 flex flex-col text-center gap-1 px-4 py-3 
                  text-black-400 font-medium rounded cursor-pointer hover:border-gray-400 
                  hover:text-black hover:bg-gray-100">
        <span class="text-sm">${Object.values(days)[date.getDay()]}</span>
        <span class="text-lg -mt-1">${padNumber(date.getDate())}</span>
      </div>`;
  }).join('');
  document.querySelector('#calendar-section').innerHTML = html;
};

const renderCalendarSection = () => {
  document.querySelector('#calendar-current').innerHTML = `${Object.keys(months)[currentCalendar.month]} ${currentCalendar.year}`;
  renderCalendar(currentCalendar.year, currentCalendar.month);
};

const submitForm = () => {
  const task = document.querySelector('[name="task"]').value.trim();
  const date = document.querySelector('[name="date"]').value;
  const priority = document.querySelector('[name="priority"]').value;
  if (!task || !date || !priority) {
    Toastify({
      text: "⚠ Please fill out all fields!",
      duration: 2000,
      gravity: "top",
      position: "right",
      style: { background: "linear-gradient(to right, #ff5f6d, #ffc371)" }
    }).showToast();
    return;
  }

  const dateSelected = new Date(date);
  const getLastId = todos.length ? todos[todos.length - 1].id : 0;
  todos.push({
    id: getLastId + 1,
    task,
    prior: priority,
    date: `${dateSelected.getFullYear()}${padNumber(dateSelected.getMonth() + 1)}${padNumber(dateSelected.getDate())}`,
    done: false
  });
  resetForm();
  renderCard();
  document.querySelector('#form-modal').classList.add('hidden');

  // Simulate API submit delay
  setTimeout(() => {
    Toastify({
      text: "✅ Form submitted successfully!",
      duration: 2000,
      close: true,
      gravity: "top",
      position: "right",
      stopOnFocus: true,
      style: {
        background: "linear-gradient(to right, #00b09b, #96c93d)",
      }
    }).showToast();
  }, 500);
  
};

const deleteAll = () => {
  todos = [];
  resetForm();
  renderCard();
  document.querySelector('#todos-section').innerHTML = "";
  document.querySelector('#done-section').innerHTML = "";

    setTimeout(() => {
    Toastify({
      text: "✅ Delete All successfully!",
      duration: 2000,
      close: true,
      gravity: "top",
      position: "right",
      stopOnFocus: true,
      style: {
        background: "linear-gradient(to right, #00b09b, #96c93d)",
      }
    }).showToast();
  }, 500);
};

const fungsiload = () => {
  document.querySelector('#calendar-prev').addEventListener('click', () => {
    currentCalendar.month--;
    if (currentCalendar.month < 0) { currentCalendar.month = 11; currentCalendar.year--; }
    renderCalendarSection();
  });

  document.querySelector('#calendar-next').addEventListener('click', () => {
    currentCalendar.month++;
    if (currentCalendar.month > 11) { currentCalendar.month = 0; currentCalendar.year++; }
    renderCalendarSection();
  });

  document.querySelector('#btn-add-task').addEventListener('click', () => {
    resetForm();
    document.querySelector('#form-modal').classList.remove('hidden');
  });

  document.querySelector('#btnclose-form-modal').addEventListener('click', () => {
    document.querySelector('#form-modal').classList.add('hidden');
  });

  document.querySelector('#btn-completed').addEventListener('click', () => {
    document.querySelector('#done-modal').classList.remove('hidden');
  });

  document.querySelector('#btnclose-done-modal').addEventListener('click', () => {
    document.querySelector('#done-modal').classList.add('hidden');
  });

  document.querySelector('#btn-submit').addEventListener('click', submitForm);
  document.querySelector('#btn-delete').addEventListener('click', deleteAll);

  renderTime();
  renderCard();
  renderCalendarSection();
};

document.addEventListener('DOMContentLoaded', fungsiload);
