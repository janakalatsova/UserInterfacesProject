document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const dateParam = urlParams.get('date');
    const timeParam = urlParams.get('time');

    if (dateParam && timeParam) {
        // Format the date nicely
        const [year, month, day] = dateParam.split('-');
        const date = new Date(year, month - 1, day);
        const formattedDate = date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        // Display the values
        document.getElementById('confirmation-date').textContent = formattedDate;
        document.getElementById('confirmation-time').textContent = timeParam;
    } else {
        alert('Missing booking information. Please start over.');
        window.location.href = 'booking.html';
    }
});