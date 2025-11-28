function updateTimer(targetDate) {
    const now = new Date().getTime();
    const distance = targetDate - now;

    // Calculate days, hours, minutes and seconds
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Update the DOM elements, padding single digits with a leading zero
    document.getElementById("timer-days").innerHTML = String(days).padStart(2, '0');
    document.getElementById("timer-hours").innerHTML = String(hours).padStart(2, '0');
    document.getElementById("timer-mins").innerHTML = String(minutes).padStart(2, '0');
    document.getElementById("timer-secs").innerHTML = String(seconds).padStart(2, '0');

    // If the countdown is over
    if (distance < 0) {
        clearInterval(timerInterval);
        document.getElementById("timer-days").innerHTML = "00";
        document.getElementById("timer-hours").innerHTML = "00";
        document.getElementById("timer-mins").innerHTML = "00";
        document.getElementById("timer-secs").innerHTML = "00";
    }
}

// Set the target date (e.g., 4 days from now)
const initialDays = 4;
const targetDate = new Date();
targetDate.setDate(targetDate.getDate() + initialDays); 

// Update the timer every 1 second
const timerInterval = setInterval(() => {
    updateTimer(targetDate.getTime());
}, 1000);

// Initialize the timer immediately on load
updateTimer(targetDate.getTime());
