function operFeatures() {
    var allelem = document.querySelectorAll(".elem")
var allfullelem = document.querySelectorAll(".fullelem")
    var allback = document.querySelectorAll(".fullelem .back")
    var nav = document.querySelector("nav")

allelem.forEach(function (elem) {
    elem.addEventListener("click", function () {
        allfullelem[elem.id].style.display = 'block'
        nav.style.display = 'none'
    })
    
})

allback.forEach(function (back) {
    back.addEventListener("click", function () {
        allfullelem[back.id].style.display = 'none'
        nav.style.display = 'block'
    })
    
})
}
operFeatures()
// To Do List
function todoList() {
    

let form = document.querySelector(".addtask form")
let input = document.querySelector(".addtask form #task-input")
let details = document.querySelector(".addtask form textarea")
let taskCheckbox = document.querySelector(".addtask form #check")


var alldetails = []

if (localStorage.getItem('alldetails')) {
    alldetails = JSON.parse(localStorage.getItem('alldetails'))
} else {
    console.log('Task list is Empty')
}

function rendertask() {
    let alltask = document.querySelector(".alltask")

let sum = ''

alldetails.forEach(function (elem,idx) {
    sum =  sum + `<div class="task">
                        <h5> ${elem.task} <span class="${elem.imp}">imp</span></h5>
                        <button id=${idx}>Mark as Completed </button>
                    </div>`
})

    alltask.innerHTML = sum
        localStorage.setItem('alldetails', JSON.stringify(alldetails))
    
    document.querySelectorAll('.task button').forEach(function (btn) {
    btn.addEventListener("click", function () {
        alldetails.splice(btn.id, 1)
        
        rendertask()
    })
})
}
rendertask()

form.addEventListener("submit", function (e) {
    e.preventDefault()
    alldetails.push({
        task: input.value,
        details: details.value,
        imp: taskCheckbox.checked
    })
    input.value = ''
    details.value = ''
    taskCheckbox = false
   
    rendertask()
})

}

todoList()

// Daily Planner

function DailyPlannerPage() {
    var dayplanner = document.querySelector('.day-planner')

var dayplanData = JSON.parse(localStorage.getItem('dayplanData')) || {}

var houres = Array.from({ length: 18 }, (_, idx) => `${6 + idx}:00 - ${7 + idx}:00`) 


var wholeDaysum = ''

houres.forEach(function (elem, idx) {

    var savedData = dayplanData[idx] || ''

    wholeDaysum = wholeDaysum + `<div class="day-panner-time">
                    <p>${elem}</p>
                    <input id=${idx} type="text" placeholder="..." value=${savedData} >
                </div>`
})

dayplanner.innerHTML = wholeDaysum

var dayplannerInput = document.querySelectorAll('.day-planner input')

dayplannerInput.forEach(function (elem) {
    elem.addEventListener("input", function () {
        dayplanData[elem.id] = elem.value 

        localStorage.setItem('dayplanData', JSON.stringify(dayplanData))
    })
})
}

DailyPlannerPage()

// motivation

function motivation() {
    var motivationQuote = document.querySelector('.motivation-2 h1')
var motivationAuther = document.querySelector('.motivation-3 h2 i')

async function fetchQuote() {
    let response = await fetch('https://thequoteshub.com/api/random')
    let data = await response.json()

    motivationQuote.innerHTML = data.text
    motivationAuther.innerHTML = data.author
}

fetchQuote()
}

motivation()

// pomodoro Timer

function pomodoroTimer() {
    let timer = document.querySelector('.pomo-timer h1')
var start = document.querySelector('.pomo-timer .start-timer')
var pause = document.querySelector('.pomo-timer .pause-timer')
var reset = document.querySelector('.pomo-timer .reset-timer')
var sesion = document.querySelector('.pomo-fullpage .session')
var isWorksession = true
let timeInterval = null
let totalSecond = 25 * 60

function updatetimer() {
    let minutes = Math.floor(totalSecond / 60)
    let second = totalSecond % 60
    

    timer.innerHTML = `${String(minutes).padStart('2','0')}:${String(second).padStart('2','0')}`
}

function startTimer() {
   clearInterval(timeInterval)
    
    if (isWorksession) {
        timeInterval = setInterval(function () {
        if (totalSecond > 0) {
            totalSecond--
            updatetimer()
        } else {
            isWorksession = false
            clearInterval(timeInterval)
            timer.innerHTML = '05:00'
            sesion.innerHTML = 'Break'
            sesion.style.backgroundColor = 'blue'
             totalSecond = 5 * 60
        }
    },1000)
    } else {
       
        timeInterval = setInterval(function () {
        if (totalSecond > 0) {
            totalSecond--
            updatetimer()
        } else {
            isWorksession = true
            clearInterval(timeInterval)
            timer.innerHTML = '25:00'
            sesion.innerHTML = 'Working Session'
            sesion.style.backgroundColor = 'green'
            totalSecond = 25 * 60
        }
    },1000)
    }
}

function pauseTimer() {
   clearInterval(timeInterval)
}

function resetTimer() {
    clearInterval(timeInterval)
    totalSecond = 25 * 60
    updatetimer()
}

start.addEventListener("click", startTimer)
pause.addEventListener("click", pauseTimer)
reset.addEventListener("click", resetTimer)


}

pomodoroTimer()

// wwather 

function weatherfunction() {
    let Apikey = `bbd3855352cd4ce283685612252612`;
let city = 'Nagpur'

// bbd3855352cd4ce283685612252612
var header1time = document.querySelector('.header1 h1')
var header1date = document.querySelector('.header1 h2')
var header2temp = document.querySelector('.header2 h2')
var header2text = document.querySelector('.header2 h4')
var header2pri = document.querySelector('.header2 .Precipitation')
var header2hum = document.querySelector('.header2 .Humidity')
var header2wind = document.querySelector('.header2 .Wind')




async function weatherAPICall() {
    var responses = await fetch(`http://api.weatherapi.com/v1/current.json?key=${Apikey}&q=${city}`)
    var data = await responses.json()

    console.log(data.current)

    header2temp.innerHTML = `${data.current.temp_c}°C`
    header2text.innerHTML = `${data.current.condition.text}`
    header2wind.innerHTML = `Wind: ${data.current.wind_kph} km/h `
    header2hum.innerHTML = `Humidity: ${data.current.humidity}%`
    header2pri.innerHTML = `Precipitation: ${data.current.precip_in}%`
}
weatherAPICall()

var date = null
function timedate() {
    const totalDayOfweek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    const totalmonth = ["January", "February", "March", "April", "May", "June","July", "August", "September", "October", "November", "December"];
    var date = new Date()
    var dayofWeek = totalDayOfweek[date.getDay()]
    var hours = date.getHours()
    var minutes = date.getMinutes()
    var second = date.getSeconds()
    var dates = date.getDate()
    var months = totalmonth[date.getMonth()]
    var years = date.getFullYear()

    header1date.innerHTML = `${dates} ${months} , ${years}`

    if (hours > 12) {
        header1time.innerHTML = `${dayofWeek}, ${hours-12}:${String(minutes).padStart('2','0')}:${String(second).padStart('2','0')} PM`
    } else {
        header1time.innerHTML = `${dayofWeek}, ${hours}:${String(minutes).padStart('2','0')}:${String(second).padStart('2','0')} AM`
    }
}

setInterval(() => {
   timedate()
}, 1000);
}

weatherfunction()

function Changetheme() {

    var theme = document.querySelector('.theme')
var rootelement = document.documentElement

var flag = 0
theme.addEventListener("click", function () {
    // console.log("hello")
    // --pri:#1B262C;
    // --sec:#0F4C75;
    // --tir1:#3282B8;
    // --tir2:#BBE1FA;

    if (flag == 0) {
        rootelement.style.setProperty('--pri', '#FFFDE1')
        rootelement.style.setProperty('--sec','#185578ff')
        rootelement.style.setProperty('--tir1', '#93BD57')
        rootelement.style.setProperty('--tir2','#980404')
        flag = 1
    } else if (flag == 1) {
        rootelement.style.setProperty('--pri', '#3F9AAE')
        rootelement.style.setProperty('--sec','#79C9C5')
        rootelement.style.setProperty('--tir1', '#FFE2AF')
        rootelement.style.setProperty('--tir2', '#F96E5B')
        flag = 2
    } else if (flag == 2) {
        rootelement.style.setProperty('--pri', '#005461')
        rootelement.style.setProperty('--sec','#018790')
        rootelement.style.setProperty('--tir1', '#00B7B5')
        rootelement.style.setProperty('--tir2', '#F4F4F4')
        flag = 3
    } else if (flag == 3) {
         rootelement.style.setProperty('--pri', '#F8F4E1')
        rootelement.style.setProperty('--sec','#381c0a')
        rootelement.style.setProperty('--tir1', '#FEBA17')
        rootelement.style.setProperty('--tir2', '#74512D')
        flag = 4
    } else {
         rootelement.style.setProperty('--pri', '#1B262C')
        rootelement.style.setProperty('--sec','#0F4C75')
        rootelement.style.setProperty('--tir1', '#3282B8')
        rootelement.style.setProperty('--tir2', '#BBE1FA')
        flag = 0
    }
})
}

Changetheme()


function goaltracker() {
    const STORAGE_KEY = 'monthlyGoalTracker';
        
        let trackerData = {
            goals: []
        };

        // Initialize app
        function init() {
            loadData();
            renderTable();
            setupEventListeners();
        }

        // Load data from localStorage
        function loadData() {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                try {
                    trackerData = JSON.parse(saved);
                    // Ensure all goals have 30 days
                    trackerData.goals.forEach(goal => {
                        if (!goal.days || goal.days.length !== 30) {
                            goal.days = new Array(30).fill(false);
                        }
                    });
                } catch (e) {
                    console.error('Error loading data:', e);
                    trackerData = { goals: [] };
                }
            }
        }

        // Save data to localStorage
        function saveData() {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(trackerData));
        }

        // Get current day (1-30)
        function getCurrentDay() {
            const today = new Date();
            const day = today.getDate();
            // Return day if within 1-30, otherwise return null
            return (day >= 1 && day <= 30) ? day : null;
        }

        // Setup event listeners
        function setupEventListeners() {
            const addGoalBtn = document.getElementById('addGoalBtn');
            const goalInput = document.getElementById('goalInput');

            addGoalBtn.addEventListener('click', addGoal);
            goalInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    addGoal();
                }
            });
        }

        // Add a new goal
        function addGoal() {
            const goalInput = document.getElementById('goalInput');
            const goalName = goalInput.value.trim();

            if (!goalName) {
                alert('Please enter a goal name');
                return;
            }

            // Create new goal with 30 days (all false)
            const newGoal = {
                id: Date.now(),
                name: goalName,
                days: new Array(30).fill(false)
            };

            trackerData.goals.push(newGoal);
            saveData();
            goalInput.value = '';
            renderTable();
        }

        // Delete a goal
        function deleteGoal(goalId) {
            if (confirm('Are you sure you want to delete this goal?')) {
                trackerData.goals = trackerData.goals.filter(g => g.id !== goalId);
                saveData();
                renderTable();
            }
        }

        // Toggle checkbox (with date locking)
        function toggleCheckbox(goalId, dayIndex) {
            const currentDay = getCurrentDay();
            
            // Prevent editing if not current day
            if (currentDay === null || dayIndex + 1 !== currentDay) {
                console.warn('Cannot edit this day. Only today can be edited.');
                return false;
            }

            const goal = trackerData.goals.find(g => g.id === goalId);
            if (goal) {
                goal.days[dayIndex] = !goal.days[dayIndex];
                saveData();
                renderTable();
                return true;
            }
            return false;
        }

        // Calculate progress percentage
        function calculateProgress(days) {
            const completed = days.filter(d => d === true).length;
            return Math.round((completed / 30) * 100);
        }

        // Render the table
        function renderTable() {
            const tableHead = document.getElementById('tableHead');
            const tableBody = document.getElementById('tableBody');
            const currentDay = getCurrentDay();

            // Clear existing content
            tableHead.innerHTML = '';
            tableBody.innerHTML = '';

            if (trackerData.goals.length === 0) {
                tableBody.innerHTML = `
                    <tr>
                        <td colspan="32" class="empty-state">
                            <p>No goals yet. Add your first goal above!</p>
                        </td>
                    </tr>
                `;
                return;
            }

            // Create header row
            const headerRow = document.createElement('tr');
            
            // Goal name header
            const goalHeader = document.createElement('th');
            goalHeader.textContent = 'Goal';
            headerRow.appendChild(goalHeader);

            // Progress header
            const progressHeader = document.createElement('th');
            progressHeader.textContent = 'Progress';
            progressHeader.className = 'progress-header';
            headerRow.appendChild(progressHeader);

            // Day headers (1-30)
            for (let day = 1; day <= 30; day++) {
                const dayHeader = document.createElement('th');
                dayHeader.textContent = `Day ${day}`;
                if (day === currentDay) {
                    dayHeader.className = 'current-day';
                }
                headerRow.appendChild(dayHeader);
            }

            tableHead.appendChild(headerRow);

            // Create rows for each goal
            trackerData.goals.forEach(goal => {
                const row = document.createElement('tr');
                
                // Goal name cell with delete button
                const nameCell = document.createElement('td');
                nameCell.className = 'goal-name-cell';
                nameCell.innerHTML = `
                    <span>${escapeHtml(goal.name)}</span>
                    <button class="delete-goal-btn" onclick="deleteGoal(${goal.id})">Delete</button>
                `;
                row.appendChild(nameCell);

                // Progress cell
                const progress = calculateProgress(goal.days);
                const progressCell = document.createElement('td');
                progressCell.className = 'progress-cell';
                progressCell.textContent = `${progress}%`;
                row.appendChild(progressCell);

                // Day checkboxes
                goal.days.forEach((completed, dayIndex) => {
                    const dayCell = document.createElement('td');
                    const dayNumber = dayIndex + 1;

                    // Highlight current day cell
                    if (dayNumber === currentDay) {
                        dayCell.className = 'current-day-cell';
                    }

                    const checkbox = document.createElement('input');
                    checkbox.type = 'checkbox';
                    checkbox.checked = completed;
                    checkbox.setAttribute('data-goal-id', goal.id);
                    checkbox.setAttribute('data-day-index', dayIndex);
                    
                    // Lock checkboxes that are not today
                    if (currentDay === null || dayNumber !== currentDay) {
                        checkbox.disabled = true;
                    } else {
                        // Only allow editing today's checkbox
                        checkbox.addEventListener('change', (e) => {
                            const currentDayCheck = getCurrentDay();
                            // Double-check it's still the current day (protection against manipulation)
                            if (currentDayCheck !== null && dayNumber === currentDayCheck) {
                                toggleCheckbox(goal.id, dayIndex);
                            } else {
                                // Revert if somehow changed
                                checkbox.checked = !checkbox.checked;
                                e.preventDefault();
                            }
                        });
                        
                        // Additional protection against click manipulation
                        checkbox.addEventListener('click', (e) => {
                            const currentDayCheck = getCurrentDay();
                            if (currentDayCheck === null || dayNumber !== currentDayCheck) {
                                e.preventDefault();
                                e.stopPropagation();
                                checkbox.checked = !checkbox.checked;
                                return false;
                            }
                        });
                    }

                    dayCell.appendChild(checkbox);
                    row.appendChild(dayCell);
                });

                tableBody.appendChild(row);
            });
        }

        // Escape HTML to prevent XSS
        function escapeHtml(text) {
            const div = document.createElement('div');
            div.textContent = text;
            return div.innerHTML;
        }

        // Validate and enforce date locking (protection against DevTools manipulation)
        function validateCheckboxStates() {
            const currentDay = getCurrentDay();
            const checkboxes = document.querySelectorAll('#tableBody input[type="checkbox"]');
            
            checkboxes.forEach((checkbox) => {
                const goalId = parseInt(checkbox.getAttribute('data-goal-id'));
                const dayIndex = parseInt(checkbox.getAttribute('data-day-index'));
                const goal = trackerData.goals.find(g => g.id === goalId);
                
                if (!goal || dayIndex < 0 || dayIndex >= 30) return;
                
                const dayNumber = dayIndex + 1;
                const shouldBeEnabled = (currentDay !== null && dayNumber === currentDay);
                const storedValue = goal.days[dayIndex];
                
                // Enforce disabled state
                if (!shouldBeEnabled) {
                    if (!checkbox.disabled) {
                        checkbox.disabled = true;
                    }
                    // Revert to stored value if changed
                    if (checkbox.checked !== storedValue) {
                        checkbox.checked = storedValue;
                    }
                } else {
                    // Today's checkbox should be enabled
                    if (checkbox.disabled) {
                        checkbox.disabled = false;
                    }
                }
            });
            
            // Update progress for all goals
            const rows = document.querySelectorAll('#tableBody tr');
            rows.forEach((row, rowIndex) => {
                const goal = trackerData.goals[rowIndex];
                if (!goal) return;
                const progressCell = row.querySelector('.progress-cell');
                if (progressCell) {
                    const progress = calculateProgress(goal.days);
                    progressCell.textContent = `${progress}%`;
                }
            });
        }

        // Make deleteGoal available globally (needed for onclick)
        window.deleteGoal = deleteGoal;

        // Initialize on page load
        document.addEventListener('DOMContentLoaded', () => {
            init();
            // Validate checkbox states every second (protection against manipulation)
            setInterval(validateCheckboxStates, 1000);
        });
}

goaltracker()