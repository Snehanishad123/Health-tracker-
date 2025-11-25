
const form = document.getElementById('workout-form');
const workoutNameInput = document.getElementById('workout-name');
const caloriesInput = document.getElementById('calories-burned');
const workoutsList = document.getElementById('workouts');
const totalCaloriesDisplay = document.getElementById('total-calories');

let totalCalories = 0;
let chart;
let workoutData = [];

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = workoutNameInput.value.trim();
    const calories = parseInt(caloriesInput.value);

    if (!name || isNaN(calories) || calories <= 0) {
        alert('Please enter a valid workout and calorie number.');
        return;
    }

    addWorkout(name, calories);

    
    workoutNameInput.value = '';
    caloriesInput.value = '';
});


function addWorkout(name, calories) {
    const li = document.createElement('li');
    li.innerHTML = `
        ${name} - ${calories} cal
        <button class="delete-btn">&times;</button>
    `;

    
    li.querySelector('.delete-btn').addEventListener('click', () => {
        removeWorkout(li, name, calories);
    });

    workoutsList.appendChild(li);

    
    totalCalories += calories;
    totalCaloriesDisplay.textContent = totalCalories;

    workoutData.push({ name, calories });
    updateChart();
}


function removeWorkout(li, name, calories) {
    workoutsList.removeChild(li);

    totalCalories -= calories;
    totalCaloriesDisplay.textContent = totalCalories;

    const index = workoutData.findIndex(w => w.name === name && w.calories === calories);
    if (index !== -1) workoutData.splice(index, 1);

    updateChart();
}


function createChart() {
    const ctx = document.getElementById('caloriesChart').getContext('2d');
    chart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: [],
            datasets: [{
                label: 'Calories Burned',
                data: [],
                backgroundColor: 'rgba(41, 39, 174, 0.7)',
                borderColor: 'rgb(39, 147, 174)',
                borderWidth: 1,
                borderRadius: 5,
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                },
                tooltip: {
                    callbacks: {
                        label: function (context) {
                            return `${context.label}: ${context.parsed.y} cal`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Calories'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Workouts'
                    }
                }
            }
        }
    });
}


function updateChart() {
    chart.data.labels = workoutData.map(w => w.name);
    chart.data.datasets[0].data = workoutData.map(w => w.calories);
    chart.update();
}


window.addEventListener('DOMContentLoaded', createChart);
