export {setDefaultDate}

  // Helper to format any Date object as YYYY-MM-DD in local time
function formatLocalDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function setDefaultDate() {
    const dateInput = document.getElementById('due-date');
    // 1. Set today's date as the minimum allowed date
    const today = new Date();
    dateInput.min = formatLocalDate(today);

    // 2. Calculate one month from today (handling month-end overflow)
    const targetDate = new Date(today.getFullYear(), today.getMonth() + 1, today.getDate());
    if (targetDate.getDate() !== today.getDate()) {
        targetDate.setDate(0);
    }

    // 3. Set the default value to one month from today
    dateInput.value = formatLocalDate(targetDate);
}