document.addEventListener('DOMContentLoaded', function() {
    // Current date and selected date
    let currentDate = new Date();
    let selectedDate = null;
    let selectedTime = null;

    // DOM elements
    const monthYearElement = document.getElementById('month-year');
    const daysGridElement = document.getElementById('days-grid');
    const prevMonthButton = document.getElementById('prev-month');
    const nextMonthButton = document.getElementById('next-month');
    const timeslotsGridElement = document.getElementById('timeslots-grid');
    const selectedDateDisplay = document.getElementById('selected-date-display');
    const bookingForm = document.getElementById('booking-form');
    const hiddenDateInput = document.getElementById('selected-date');
    const hiddenTimeInput = document.getElementById('selected-time');

    // Initialize calendar
    renderCalendar(currentDate);

    // Event listeners
    prevMonthButton.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() - 1);
        renderCalendar(currentDate);
    });

    nextMonthButton.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() + 1);
        renderCalendar(currentDate);
    });

    bookingForm.addEventListener('submit', function(e) {
        if (!selectedDate || !selectedTime) {
            e.preventDefault();
            alert('Please select both date and time before confirming');
        } else {
            // Format date as YYYY-MM-DD
            const year = selectedDate.getFullYear();
            const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
            const day = String(selectedDate.getDate()).padStart(2, '0');
            hiddenDateInput.value = `${year}-${month}-${day}`;
            hiddenTimeInput.value = selectedTime;
        }
    });

    function renderCalendar(date) {
        // Update month/year display
        const monthNames = ["January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"];
        monthYearElement.textContent = `${monthNames[date.getMonth()]} ${date.getFullYear()}`;

        // Clear previous days
        daysGridElement.innerHTML = '';

        // Get first day of month and total days in month
        const firstDay = new Date(date.getFullYear(), date.getMonth(), 1).getDay();
        const daysInMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
        const prevMonthDays = new Date(date.getFullYear(), date.getMonth(), 0).getDate();

        // Add days from previous month (inactive)
        for (let i = 0; i < firstDay; i++) {
            const dayElement = document.createElement('div');
            dayElement.classList.add('day', 'inactive');
            dayElement.textContent = prevMonthDays - firstDay + i + 1;
            daysGridElement.appendChild(dayElement);
        }

        // Add days of current month
        const today = new Date();
        for (let i = 1; i <= daysInMonth; i++) {
            const dayElement = document.createElement('div');
            dayElement.classList.add('day');
            dayElement.textContent = i;

            const dayDate = new Date(date.getFullYear(), date.getMonth(), i);
            if (dayDate < new Date(today.getFullYear(), today.getMonth(), today.getDate())) {
                dayElement.classList.add('unavailable');
            } else {
                dayElement.addEventListener('click', () => selectDate(dayDate));
            }

            if (selectedDate && dayDate.toDateString() === selectedDate.toDateString()) {
                dayElement.classList.add('selected');
            }

            daysGridElement.appendChild(dayElement);
        }

        // Add days from next month (inactive)
        const totalCells = firstDay + daysInMonth;
        const remainingCells = totalCells <= 35 ? 35 - totalCells : 42 - totalCells;
        for (let i = 1; i <= remainingCells; i++) {
            const dayElement = document.createElement('div');
            dayElement.classList.add('day', 'inactive');
            dayElement.textContent = i;
            daysGridElement.appendChild(dayElement);
        }
    }

    function selectDate(date) {
        selectedDate = date;
        document.querySelectorAll('.day.selected').forEach(el => el.classList.remove('selected'));
        event.target.classList.add('selected');

        // Update selected date display
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        selectedDateDisplay.textContent = date.toLocaleDateString('en-US', options);

        // Load available time slots for selected date
        loadTimeSlots(date);
    }

    function loadTimeSlots(date) {
        timeslotsGridElement.innerHTML = '';
        selectedTime = null;

        // Generate time slots (9AM to 8PM)
        const startHour = 9;
        const endHour = 20;

        for (let hour = startHour; hour < endHour; hour++) {
            // Random availability simulation
            const isAvailable = Math.random() > 0.3;

            // Only create timeslot if it's available
            if (isAvailable) {
                const timeSlotElement = document.createElement('div');
                timeSlotElement.classList.add('timeslot');
                const timeString = hour > 12 ? `${hour - 12}:00 PM` : `${hour}:00 AM`;
                timeSlotElement.textContent = timeString;

                timeSlotElement.addEventListener('click', () => {
                    document.querySelectorAll('.timeslot.selected').forEach(el => el.classList.remove('selected'));
                    timeSlotElement.classList.add('selected');
                    selectedTime = timeString;
                });

                timeslotsGridElement.appendChild(timeSlotElement);
            }
        }

        // If no available timeslots, show message
        if (timeslotsGridElement.children.length === 0) {
            const noSlotsMessage = document.createElement('div');
            noSlotsMessage.textContent = 'No available time slots for this date';
            noSlotsMessage.classList.add('no-slots-message');
            timeslotsGridElement.appendChild(noSlotsMessage);
        }
    }
});