const quotes = [
    '"strive not to be a success, but rather to be of value" -albert einstein',
    '"two roads diverged in a wood, and i—i took the one less traveled by, and that has made all the difference." -robert frost',
    `"you miss 100% of the shots you don't take." -wayne gretzky`,
    '"the most difficult thing is the decision to act, the rest is merely tenacity." -amelia earhart',
    '"every strike brings me closer to the next home run." -babe ruth',
    '"life is 10% what happens to me and 90% how i react to it." -charles swindoll',
    '"80% of success is showing up." -woody allen',
    '"the best revenge is massive success." -frank sinatra',
    '"there is only one way to avoid criticism: do nothing, say nothing, and be nothing." -aristotle',
    `"i didn't fail the test. i just found 100 ways to do it wrong." -benjamin franklin`
];

const states = [
    'Alabama',
    'Alaska',
    'Arizona',
    'Arkansas',
    'California',
    'Colorado',
    'Connecticut',
    'Delaware',
    'Florida',
    'Georgia',
    'Hawaii',
    'Idaho',
    'Illinois',
    'Indiana',
    'Iowa',
    'Kansas',
    'Kentucky',
    'Louisiana',
    'Maine',
    'Maryland',
    'Massachusetts',
    'Michigan',
    'Minnesota',
    'Mississippi',
    'Missouri',
    'Montana',
    'Nebraska',
    'Nevada',
    'New Hampshire',
    'New Jersey',
    'New Mexico',
    'New York',
    'North Carolina',
    'North Dakota',
    'Ohio',
    'Oklahoma',
    'Oregon',
    'Pennsylvania',
    'Rhode Island',
    'South Carolina',
    'South Dakota',
    'Tennessee',
    'Texas',
    'Utah',
    'Vermont',
    'Virginia',
    'Washington',
    'West Virginia',
    'Wisconsin',
    'Wyoming'
];

stateAbbreviations = [
    'Ala.',
    'Alaska',
    'Ariz.',
    'Ark.',
    'Calif.',
    'Colo.',
    'Conn.',
    'Del.',
    'Fla.',
    'Ga.',
    'Hawaii',
    'Idaho',
    'Ill.',
    'Ind.',
    'Iowa',
    'Kans.',
    'Ky.',
    'La.',
    'Maine',
    'Md.',
    'Mass.',
    'Mich.',
    'Minn.',
    'Miss.',
    'Mo.',
    'Mont.',
    'Neb.',
    'Nev.',
    'N.H.',
    'N.J.',
    'N.M.',
    'N.Y.',
    'N.C.',
    'N.D.',
    'Ohio',
    'Okla.',
    'Ore.',
    'Pa.',
    'R.I.',
    'S.C.',
    'S.D.',
    'Tenn.',
    'Tex.',
    'Utah',
    'Vt.',
    'Va.',
    'Wash.',
    'W.Va.',
    'Wis.',
    'Wyo.'
];

console.log('%ctaskly', 'font-family: Lato, Helvetica, sans-serif;font-size: 30px;');
console.log(`%cthe best way to organize and prioritize.\n${quotes[Math.floor(Math.random() * 10)]}`, 'font-family: Lato, Helvetica, sans-serif;');
console.log('%csource code copyright © 2025 taskly productivity, inc. all rights reserved. \nreplication of this or any code involved in the operation and maintenance of the taskly application in any form is unlawful.', 'font-family: Lato, Helvetica, sans-serif');
const userBrowser = () => {
    const userAgent = navigator.userAgent;
    let browserType;

    if (userAgent.includes('Firefox')) {
        browserType = 'Firefox';
    } else if (userAgent.includes('Chrome') && !userAgent.includes('Edg')) {
        browserType = 'Chrome';
    } else if (userAgent.includes('Safari') && !userAgent.includes('Chrome')) {
        browserType = 'Safari';
    } else if (userAgent.includes('Edg')) {
        browserType = 'Microsoft Edge';
    } else if (userAgent.includes('Trident') || userAgent.includes('MSIE')) {
        browserType = 'Internet Explorer';
    } else {
        browserType = 'unknown browser';
    }

    return browserType;
}

if (userBrowser() === 'unknown browser') {
    // don't add anything
} else {
    console.log(`%cyou're visiting taskly on ${userBrowser()}`, 'font-family: Lato, Helvetica, sans-serif;');
}
console.warn('Taskly Security: Only input code into the console that you fully understand. The console can be used to tamper with and gain unauthorized access to your computer.');

let locality;
let temperature;

if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(async (position) => {
        const userLatitude = position.coords.latitude;
        const userLongitude = position.coords.longitude;
        getLocality(userLatitude, userLongitude);
        await getTempForCoords(userLatitude, userLongitude);
    });
}

function getLocality(latitude, longitude) {
    const openStreetMapAPI = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&addressdetails=1&accept-language=en`;

    fetch(openStreetMapAPI).then((response) => response.json()).then((data) => {
        let city = data.address.village || data.address.town || data.address.city || data.address.municipality;
        let administrativeRegion = data.address.state;
        const stateArray = states.indexOf(administrativeRegion);
        if (stateArray >= 0 && stateArray <= 49) {
            administrativeRegion = stateAbbreviations[stateArray];
        }
        locality = `${city}, ${administrativeRegion}`;
        if (administrativeRegion === undefined) {
            locality = `${city}, ${data.address.country}`;
        }

    }).catch((error) => {
        console.error('Issue with OpenStreetMap API.', error);
        locality = undefined;
    });
}

async function getTempForCoords(latitude, longitude) {
    try {
        const response = await fetch(`https://api.weather.gov/points/${latitude},${longitude}`);

        if (!response.ok) {
            throw new Error(`Issue with NWS API. ${response.status}`);
        }

        const data = await response.json();
        const forecastURL = data.properties.forecastHourly;
        const forecastResponse = await fetch(forecastURL);

        if (!forecastResponse.ok) {
            throw new Error(`Error with NWS API. ${forecastResponse.status}`);
        }

        const forecastData = await forecastResponse.json();

        const currentTemp = forecastData.properties.periods[0].temperature;
        const unit = forecastData.properties.periods[0].temperatureUnit;
        const weatherDescription = forecastData.properties.periods[0].shortForecast;

        temperature = `${currentTemp}º${unit} & ${weatherDescription}`;
    } catch (error) {
        console.error(`${error.message}`);
    }
}

const quoteText = document.getElementById('inspirationalQuote');
const quoteCheckbox = document.getElementById('quoteToggle');
quoteText.textContent = quotes[Math.floor(Math.random() * 10)];

function quoteToggle() {
    if (quoteCheckbox.checked) {
        quoteText.textContent = quotes[Math.floor(Math.random() * 10)];
    } else {
        quoteText.textContent = '';
    }
}

let timeZoneInUTC;

function getTime() {
    let time = new Date()
    let rawDayOfWeek = time.getDay();
    let rawMonth = time.getMonth();
    let rawDay = time.getDate();
    let rawYear = time.getFullYear();
    let rawHour = time.getHours();
    let rawMinute = time.getMinutes();
    let rawSecond = time.getSeconds();
    let amOrPm;
    const secondsToggle = document.getElementById('secondsToggle')
    const timeInText = document.getElementById('currentTime');
    const timeZoneInText = document.getElementById('timeZonePresenter');
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const dateInText = document.getElementById('currentDate');
    const selectedColor = document.getElementById('colorSelector').value;
    const militaryTime = document.getElementById('militaryTime');
    const timeMessage = document.getElementById('timeMessage');
    const timeMessageCheckbox = document.getElementById('messageToggle');

    timeZoneInUTC = () => {
        const offset = time.getTimezoneOffset();
        const offsetHours = Math.abs(Math.floor(offset / 60));
        const offsetMinutes = Math.abs(offset % 60);
        const positiveOrNegative = offset <= 0 ? '+' : '-';
        if (offsetHours !== 0) {
            return `UTC${positiveOrNegative}${offsetHours}${offsetMinutes === 0 ? "" : `:${String(offsetMinutes).padStart(2, '0')}`}`;
        } else if (offsetHours === 0) {
            return 'UTC';
        }
    }

    let daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    let monthsOfYear = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

    const timeZoneSelector = document.getElementById('timeZoneToggle');
    let timeZoneCountry;
    let timeZoneCity;
    let timeZoneCityFirst;
    let timeZoneCitySecond;

    if (timeZoneSelector.checked) {
        [timeZoneCountry, timeZoneCity] = timeZone.split('/');
        [timeZoneCityFirst, timeZoneCitySecond] = timeZoneCity.split('_');

        if (locality === undefined) {
            if (timeZoneCitySecond !== undefined) {
                timeZoneInText.textContent = `${timeZoneCityFirst} ${timeZoneCitySecond}`;
            } else if (timeZoneCitySecond === undefined) {
                timeZoneInText.textContent = `${timeZoneCityFirst}`;
            }
        } else {
            timeZoneInText.textContent = locality;
        }

        if (temperature === undefined) {

        } else {
            timeZoneInText.textContent += ` | ${temperature}`;
        }

    } else {
        timeZoneInText.textContent = '';
    }

    timeZoneInText.addEventListener('click', () => {
        if (timeZoneSelector.checked) {

        }
    });

    if (rawHour < 12 && rawHour > 0) {
        amOrPm = 'AM';
        if (timeMessageCheckbox.checked) {
            timeMessage.textContent = '☀️ good morning! what are your plans for the day?';
        } else {
            timeMessage.textContent = '';
        }
    } else if (rawHour > 12 && !militaryTime.checked) {
        amOrPm = 'PM';
        rawHour -= 12;
        if (timeMessageCheckbox.checked) {
            timeMessage.textContent = "🌅 you've made it to the second half of the day! what have you accomplished so far?"
        } else {
            timeMessage.textContent = '';
        }
    } else if (rawHour > 12 && militaryTime.checked) {
        if (timeMessageCheckbox.checked) {
            timeMessage.textContent = "🌅 you've made it to the second half of the day! what have you accomplished so far?"
        } else {
            timeMessage.textContent = '';
        }
    } else if (rawHour === 0 && !militaryTime.checked) {
        rawHour = 12;
        amOrPm = 'AM';
        if (timeMessageCheckbox.checked) {
            timeMessage.textContent = '☀️ good morning! what are your plans for the day?';
        } else {
            timeMessage.textContent = '';
        }
    } else if (rawHour === 12 && !militaryTime.checked) {
        amOrPm = 'PM';
        if (timeMessageCheckbox.checked) {
            timeMessage.textContent = "🌅 you've made it to the second half of the day! what have you accomplished so far?"
        } else {
            timeMessage.textContent = '';
        }
    }

    if (rawMinute < 10) {
        rawMinute = `0${rawMinute}`;
    }

    if (rawSecond < 10) {
        rawSecond = `0${rawSecond}`;
    }

    if (militaryTime.checked) {
        if (rawHour < 10) {
            rawHour = `0${rawHour}`;
        }
        if (secondsToggle.checked) {
            timeInText.textContent = `${rawHour}:${rawMinute}:${rawSecond}`;
        } else {
            timeInText.textContent = `${rawHour}:${rawMinute}`;
        }
    } else {
        if (secondsToggle.checked) {
            timeInText.textContent = `${rawHour}:${rawMinute}:${rawSecond} ${amOrPm}`;
        } else {
            timeInText.textContent = `${rawHour}:${rawMinute} ${amOrPm}`;
        }
    }

    dateInText.textContent = `${daysOfWeek[rawDayOfWeek]}, ${monthsOfYear[rawMonth]} ${rawDay}, ${rawYear}`;
    const customColorContainer = document.getElementById('customColors');
    const colorPicker = document.getElementById('customColor').value;

    if (selectedColor !== 'custom') {
        customColorContainer.style.display = 'none';
        timeInText.style.color = selectedColor;
        timeZoneInText.style.color = selectedColor;
        dateInText.style.color = selectedColor;
        timeMessage.style.color = selectedColor;
        quoteText.style.color = selectedColor;
        document.getElementById('UTCPresenter').style.color = selectedColor;
    } else if (selectedColor === 'custom') {
        customColorContainer.style.display = 'flex';
        timeInText.style.color = colorPicker;
        timeZoneInText.style.color = colorPicker;
        dateInText.style.color = colorPicker;
        timeMessage.style.color = colorPicker;
        quoteText.style.color = colorPicker;
        document.getElementById('UTCPresenter').style.color = colorPicker;
    }
}

setInterval(getTime, 1);

function showUTC() {
    if (document.getElementById('timeZoneToggle').checked) {
        document.getElementById('UTCPresenter').textContent = timeZoneInUTC();
        setTimeout(() => {
            document.getElementById('UTCPresenter').textContent = '';
        }, 3000);
    }
}

const timeSettingsMenu = document.getElementById('dateSettings');
const timeSettingsButton = document.getElementById('timeSettingsToggle');

function togglePopup() {
    if (timeSettingsMenu.style.display === 'block') {
        timeSettingsMenu.style.display = 'none';
    } else {
        timeSettingsMenu.style.display = 'block';
    }
}

const releaseNotes = document.getElementById('releaseNotes');

function closeBetaMenu() {
    let betaMenuObject = document.getElementById('betaNotice');

    betaMenuObject.style.display = 'none';
    releaseNotes.style.display = 'none';
}

document.addEventListener('click', (event) => {
    if (!timeSettingsMenu.contains(event.target) && !timeSettingsButton.contains(event.target)) {
        timeSettingsMenu.style.display = 'none';
    }
});

const feedbackForm = document.getElementById('feedbackForm');
const feedbackSubmit = document.getElementById('submitButton');
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const formStatus = () => {
    const formName = document.getElementById('name').value;
    const formEmail = document.getElementById('email').value.trim();
    const formSubject = document.getElementById('subject').value;
    const formBody = document.getElementById('message').value;
    return !!(formName && formEmail && emailRegex.test(formEmail) && formSubject && formBody);
}

feedbackSubmit.addEventListener('click', () => {
    if (formStatus() === true) {
        feedbackForm.submit();
        feedbackForm.reset();
        document.getElementById('formMessage').textContent = '';
    } else {
        document.getElementById('formMessage').textContent = 'Please fill out all required fields.';
    }
});

let releaseNotesStatus = false;

function showIssues() {
    if (releaseNotesStatus === false) {
        releaseNotes.style.display = 'block';
        document.getElementById('releaseNotesButton').textContent = 'hide release notes';
        releaseNotesStatus = true;
    } else if (releaseNotesStatus === true) {
        releaseNotes.style.display = 'none';
        document.getElementById('releaseNotesButton').textContent = 'view release notes';
        releaseNotesStatus = false;
    }
}

let timerHours = document.getElementById('timerHours').value;
let timerMinutes = document.getElementById('timerMinutes').value;
let timerSeconds = document.getElementById('timerSeconds').value;
let timerValue;
let timerNameForNotification;
let timerInterval;

function setTimer() {
    if (Notification.permission !== 'granted') {
        Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
                console.log('User has allowed notifications.');
                const welcomeToNotifications = new Notification("taskly notification manager", {
                    body: "this is how you'll receive notifications from taskly applications such as timers and alarms."
                });
            } else {
                console.log('User has blocked access to notifications.');
            }
        });
    }
    timerHours = parseInt(document.getElementById('timerHours').value);
    timerMinutes = parseInt(document.getElementById('timerMinutes').value);
    timerSeconds = parseInt(document.getElementById('timerSeconds').value);

    if (isNaN(timerHours)) {
        timerHours = 0;
    }

    if (isNaN(timerMinutes)) {
        timerMinutes = 0;
    }

    if (isNaN(timerSeconds)) {
        timerSeconds = 0;
    }

    if (timerHours === 0 && timerMinutes === 0 && timerSeconds === 0) {
        // do nothing
    } else {
        let secondsValue = parseInt(timerSeconds, 10);
        if (secondsValue < 0) {
            timerSeconds = 0;
        } else if (secondsValue > 59) {
            timerSeconds = 59;
        }

        let minutesValue = parseInt(timerMinutes, 10);
        if (minutesValue < 0) {
            timerMinutes = 0;
        } else if (minutesValue > 59) {
            timerMinutes = 59;
        }

        if (timerName.value === '') {
            timerNameInText.textContent = 'untitled timer';
            timerNameForNotification = 'untitled timer';
        } else {
            timerNameInText.textContent = timerName.value;
            timerNameForNotification = timerName.value;
        }

        timerInterval = setInterval(runTimer, 1000);
    }
}

const timerAlarmPopup = document.getElementById('timerAlarmPopup');
const timerEndAudio = document.getElementById('timerAlarm');
const timerAlertText = document.getElementById('timerOrAlarm');

let buttonIntervalAlarm;

function alarmRunner() {
    if (Notification.permission === 'granted') {
        const timerIsDone = new Notification("taskly timer client", {
            body: `your timer on taskly has elapsed. (name: ${timerNameForNotification})`,
            icon: 'taskly-timer-icon.png'
        });
    }
    timerEndAudio.play();
    timerAlertText.textContent = 'your timer has elapsed.';
    document.getElementById('dismissNudge').textContent = 'dismiss nudge (15)';
    timerAlarmPopup.style.display = 'flex';
    clearTimer();
    dismissNudgeButtonTimer = 15;
    clearInterval(buttonIntervalAlarm);
    buttonIntervalAlarm = setInterval(dismissButtonTimer, 1000);
    setTimeout(closeTimerAlert, 15000);
}

let timerName = document.getElementById('timerName');
let timerNameInText = document.getElementById('timerNameShown');

function runTimer() {

    function padZero(value) {
        return value.toString().padStart(2, '0');
    }

    timerValue = `${padZero(timerHours)}:${padZero(timerMinutes)}:${padZero(timerSeconds)}`;
    // timerName.value === '' ? timerNameInText.textContent = 'untitled timer' : timerNameInText.textContent = timerName.value;
    document.getElementById('timerPresenter').textContent = timerValue;
    document.getElementById('clearTimer').style.display = 'inline-block';

    timerSeconds -= 1;

    if (timerSeconds < 0) {
        timerSeconds = 59;
        timerMinutes -= 1;
    }

    if (timerMinutes < 0) {
        timerMinutes = 59;
        timerHours -= 1;
    }

    if (timerHours < 0) {
        clearInterval(timerInterval);
        document.getElementById('timerPresenter').textContent = '00:00:00';
        alarmRunner();
    }
}

function clearTimer() {
    clearInterval(timerInterval);
    timerNameInText.textContent = '';
    document.getElementById('timerPresenter').textContent = '';
    document.getElementById('clearTimer').style.display = 'none';
}

function closeTimerAlert() {
    timerEndAudio.pause();
    timerEndAudio.currentTime = 0;
    timerAlarmPopup.style.display = 'none'
}

let dismissNudgeButtonTimer;

function dismissButtonTimer() {
    document.getElementById('dismissNudge').textContent = `dismiss nudge (${dismissNudgeButtonTimer})`

    if (dismissNudgeButtonTimer === 0) {
        dismissNudgeButtonTimer = 0;
        document.getElementById('dismissNudge').textContent = `dismiss nudge (${dismissNudgeButtonTimer})`
    } else {
        dismissNudgeButtonTimer -= 1;
        document.getElementById('dismissNudge').textContent = `dismiss nudge (${dismissNudgeButtonTimer})`
    }
}

let alarmHours;
let alarmMinutes;
let alarmCheck;
let alarmNameForNotification;

function setAlarm() {
    if (Notification.permission !== 'granted') {
        Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
                console.log('User has allowed notifications.');
                const welcomeToNotifications = new Notification("taskly notification manager", {
                    body: "this is how you'll receive notifications from taskly applications such as timers and alarms."
                });
            } else {
                console.log('User has blocked access to notifications.');
            }
        });
    }
    const alarmTime = document.getElementById('alarmSelect').value;
    [alarmHours, alarmMinutes] = alarmTime.split(':');

    if (isNaN(alarmHours) || isNaN(alarmMinutes)) {
        // does nothing
    } else {
        document.getElementById('clearAlarm').style.display = 'flex';
        let alarmName = document.getElementById('alarmName');
        let shownAlarmName = document.getElementById('alarmNameShown');
        if (alarmName.value !== '') {
            shownAlarmName.textContent = alarmName.value;
            alarmNameForNotification = alarmName.value;
        } else {
            shownAlarmName.textContent = 'untitled alarm';
            alarmNameForNotification = 'untitled alarm';
        }
        if (parseInt(alarmHours) < 12 && parseInt(alarmHours) !== 0) {
            document.getElementById('alarmPresenter').textContent = `${alarmHours}:${alarmMinutes} AM`;
        } else if (parseInt(alarmHours) > 12) {
            document.getElementById('alarmPresenter').textContent = `${alarmHours - 12}:${alarmMinutes} PM`;
        } else if (parseInt(alarmHours) === 0) {
            document.getElementById('alarmPresenter').textContent = `12:${alarmMinutes} AM`;
        } else if (parseInt(alarmHours) === 12) {
            document.getElementById('alarmPresenter').textContent = `${alarmHours}:${alarmMinutes} PM`;
        }

        alarmCheck = setInterval(runAlarm, 1000);
    }
}

function runAlarm() {
    const alarmTime = new Date();
    if (parseInt(alarmHours) === alarmTime.getHours() && parseInt(alarmMinutes) === alarmTime.getMinutes()) {
        alarmAlert()
    }
}

function alarmAlert() {
    if (Notification.permission === 'granted') {
        const alarmIsRinging = new Notification("taskly alarm client", {
            body: `your alarm on taskly is ringing. (name: ${alarmNameForNotification})`,
            icon: 'taskly-timer-icon.png'
        });
    }
    timerEndAudio.play();
    timerAlertText.textContent = 'your alarm is ringing.';
    document.getElementById('dismissNudge').textContent = 'dismiss nudge (15)';
    timerAlarmPopup.style.display = 'flex';
    clearAlarm();
    dismissNudgeButtonTimer = 15;
    clearInterval(buttonIntervalAlarm);
    buttonIntervalAlarm = setInterval(dismissButtonTimer, 1000);
    setTimeout(closeTimerAlert, 15000);
}

function clearAlarm() {
    clearInterval(alarmCheck);
    document.getElementById('clearAlarm').style.display = 'none';
    document.getElementById('alarmPresenter').textContent = '';
    document.getElementById('alarmNameShown').textContent = '';
}

let taskList = JSON.parse(localStorage.getItem("taskList")) || [];
const addTaskInput = document.getElementById('addTask');
const taskCompleteConfirmation = document.getElementById('taskCompleteConfirmation');

function refreshTaskList(addingATask) {
    document.getElementById('taskList').innerHTML = '';
    if (addTaskInput.value !== '' && addingATask === true) {
        taskList.push(addTaskInput.value);
    }

    if (taskList.length > 0) {
        document.getElementById('taskSearchContainer').style.display = 'flex';
    } else {
        document.getElementById('taskSearchContainer').style.display = 'none';
    }

    for (let i = 0; i < taskList.length; i++) {
        document.getElementById('taskList').innerHTML += `<div  id="task${i}" class="taskListItem" onclick="removeTaskItem(${i})"><img style="padding: 0 5px;" src="radio-button-unchecked.png" width="20" height="20"><p id="taskListText${i}"></p></div>`;
        document.getElementById(`taskListText${i}`).textContent = taskList[i];
    }
    localStorage.setItem('taskList', JSON.stringify(taskList));
    refreshProgressBar();
    refreshCompletedTasks();
    if (removedTasks.length === 0) {
        document.getElementById('removedTaskSearch').style.display = 'none';
    } else {
        document.getElementById('removedTaskSearch').style.display = 'flex';
    }
}

function refreshCompletedTasks() {
    document.getElementById('completedTaskList').innerHTML = '';
    if (removedTasks.length > 0) {
        document.getElementById('completedTaskHeader').textContent = 'completed tasks';
        for (let i = 0; i < removedTasks.length; i++) {
            document.getElementById('completedTaskList').innerHTML += `<div id="completedTask${i}" class="removedTaskItem" onclick="restoreTask(${i})"><img style="padding: 0 5px;" src="radio-button-checked.png" width="20" height="20"><p id="completedTaskText${i}"></p></div>`;
            document.getElementById(`completedTaskText${i}`).textContent = removedTasks[i];
        }
    } else {
        document.getElementById('completedTaskHeader').textContent = '';
    }
    localStorage.setItem('removedTasks', JSON.stringify(removedTasks));
}

function restoreTask(removedNum) {
    taskList.push(removedTasks[removedNum])
    removedTasks.splice(removedNum, 1);
    refreshTaskList();
    runCompletedTaskSearch();
}

addTaskInput.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        refreshTaskList(true);
        addTaskInput.value = '';
    }
});

let taskListTotal = taskList.length;

function buttonSelectForTaskList() {
    refreshTaskList(true);
    taskListTotal += 1;
    addTaskInput.value = '';
}

let removedTasks = JSON.parse(localStorage.getItem('removedTasks')) || [];

function removeTaskItem(itemNumber) {
    document.getElementById(`task${itemNumber}`).remove();
    removedTasks.push(taskList[itemNumber]);
    taskList.splice(itemNumber, 1);
    localStorage.setItem('taskList', JSON.stringify(taskList));
    localStorage.setItem('removedTasks', JSON.stringify(taskList));
    taskCompleteConfirmation.currentTime = 0;
    taskCompleteConfirmation.play();
    refreshTaskList();
    runTaskSearch();
}

function clearAllTasks() {
    if (taskList.length > 0 || removedTasks.length > 0) {
        document.getElementById('taskList').innerHTML = '';
        taskList = [];
        removedTasks = [];
        localStorage.setItem('taskList', JSON.stringify(taskList));
        localStorage.setItem('removedTasks', JSON.stringify(removedTasks));
        taskCompleteConfirmation.currentTime = 0;
        taskCompleteConfirmation.play();
        refreshTaskList();
        refreshProgressBar();
        document.getElementById('noTasksAlert').style.color = 'green';
        document.getElementById('noTasksAlert').textContent = 'all pending and completed tasks have been cleared.';
        setTimeout(clearNoTasks, 3000);
    } else {
        noTasks();
    }
}

function noTasks() {
    document.getElementById('noTasksAlert').style.color = 'red';
    document.getElementById('noTasksAlert').textContent = 'there are no tasks to clear.'
    setTimeout(clearNoTasks, 3000);
}

function clearNoTasks() {
    document.getElementById('noTasksAlert').textContent = '';
}

refreshTaskList();

const element = document.documentElement;
let fullscreenStatus = false;
const fullscreenButton = document.getElementById('fullscreenToggle');

function fullscreenToggle() {
    if (fullscreenStatus === false) {
        element.requestFullscreen().then(() => {
            console.log('Fullscreen activated through Taskly request.');
            fullscreenButton.textContent = 'exit full screen';
            fullscreenStatus = true;
        }).catch((error) => {
            console.log('Issue activating fullscreen.');
            alert('there was an issue activating fullscreen.')
        });
    } else if (fullscreenStatus === true) {
        document.exitFullscreen().then(() => {
            console.log('Fullscreen deactivated through Taskly request.');
            fullscreenButton.textContent = 'full screen';
            fullscreenStatus = false;
        }).catch((error) => {
            console.log('Issue exiting fullscreen.');
            alert('there was an issue exiting fullscreen.');
        });
    }
}

document.addEventListener("fullscreenchange", () => {
    if (document.fullscreenElement) {
        fullscreenButton.textContent = 'exit';
        fullscreenStatus = true;
    } else {
        fullscreenButton.textContent = 'fullscreen';
        fullscreenStatus = false;
    }
});

const amtOfAssignments = document.getElementById('amtOfGraded');
const className = document.getElementById('className');

function openPointsBoxes() {
    document.getElementById('pointsModeInputs').innerHTML = '';
    for (let i = 0; i < amtOfAssignments.value; i++) {
        document.getElementById('pointsModeInputs').innerHTML += `
        <hr><label for="assignment${i}Points">points earned on assignment ${i+1}: </label>
        <input type="number" id="assignment${i}Points"><br><br>
        <label for="assignment${i}Weight">total points for assignment ${i+1}: </label>
        <input type="number" id="assignment${i}Weight"><br>`;
    }
}

amtOfAssignments.addEventListener('input', openPointsBoxes);

let totalPoints = 0;
let totalWeight = 0;
let finalGrade;

function calculatePointsGrade() {
    totalPoints = 0;
    totalWeight = 0;
    finalGrade = 0;
    for (let i=0; i < amtOfAssignments.value; i++) {
        totalPoints += parseInt(document.getElementById(`assignment${i}Points`).value);
        totalWeight += parseInt(document.getElementById(`assignment${i}Weight`).value);
    }

    finalGrade = (totalPoints / totalWeight) * 100
    finalGrade = finalGrade.toFixed(2);

    if (isNaN(finalGrade)) {
        document.getElementById('finalGrade').textContent = 'invalid result. please make sure all fields are filled out.'
    } else {
        if (className.value !== '') {
            document.getElementById('finalGrade').textContent = `your grade in ${className.value} is: ${finalGrade}%`;
        } else {
            document.getElementById('finalGrade').textContent = `your grade is: ${finalGrade}%`;
        }
    }
}

const notes = document.getElementById('quickNotes');
const notesConfirmation = document.getElementById('notesConfirmation');
notes.value = JSON.parse(localStorage.getItem('notes')) || '';

function saveNotes() {
    localStorage.setItem('notes', JSON.stringify(notes.value));
    if (notes.value === '') {
        notesConfirmation.style.color = 'red';
        notesConfirmation.textContent = `there's nothing to save! any previously saved notes have been cleared.`;
    } else {
        notesConfirmation.style.color = 'green';
        notesConfirmation.textContent = 'notes successfully saved.';
    }
    setTimeout(clearNotesConfirmation, 3000);
}

function clearNotes() {
    if (notes.value === '') {
        notesConfirmation.style.color = 'red';
        notesConfirmation.textContent = `there's nothing to clear!`;
    } else {
        notesConfirmation.style.color = 'green';
        notesConfirmation.textContent = 'notes successfully cleared.';
    }
    notes.value = '';
    localStorage.setItem('notes', JSON.stringify(notes.value));
    setTimeout(clearNotesConfirmation, 3000);
}

function loadNotes() {
    notes.value = JSON.parse(localStorage.getItem('notes'));
    notesConfirmation.style.color = 'green';
    notesConfirmation.textContent = 'the most recent save has been loaded.';
    setTimeout(clearNotesConfirmation, 3000);
}

function clearNotesConfirmation() {
    notesConfirmation.textContent = '';
}

window.addEventListener('beforeunload', (event) => {
    localStorage.setItem('notes', JSON.stringify(notes.value));
});

const musicSecurityWarning = document.getElementById('securityWarning');
const musicCanceled = document.getElementById('musicCanceled');
const musicPlayer = document.getElementById('musicPlayer');

function cancelMusic() {
    musicSecurityWarning.style.display = 'none';
    musicCanceled.style.display = 'block';
}

function approveMusic() {
    musicSecurityWarning.style.display = 'none';
    musicCanceled.style.display = 'none';
    musicPlayer.style.display = 'block';
    musicPlayer.src = 'https://embed.music.apple.com/us/playlist/top-100-global/pl.d25f5d1181894928af76c85c967f8f31';
}

let linkSecurity;
let linkDomain;
let currentLink;

document.addEventListener('DOMContentLoaded', function () {
    const externalLinks = document.querySelectorAll('a');
    let url;
    externalLinks.forEach(link => {
        link.addEventListener('click', function (event) {
            url = link.href;
            if (!url.includes(window.location.hostname)) {
                event.preventDefault();
                [linkSecurity, linkDomain] = url.split('://');
                const baseDomain = linkDomain.split('/');
                document.getElementById('mainPageContent').style.display = 'none';
                document.getElementById('externalLinkWarning').style.display = 'block';
                document.getElementById('personalizedLinkWarning').innerHTML = `a taskly widget is attempting to open an external website hosted at <a href="${url}" class="externalLink" target="_blank">${baseDomain[0]}</a>. are you sure you want to continue?`;
                currentLink = url;
                document.getElementById('declineExternalLink').addEventListener('click', () => {
                    document.getElementById('mainPageContent').style.display = 'block';
                    document.getElementById('externalLinkWarning').style.display = 'none';
                    document.getElementById('personalizedLinkWarning').textContent = `a taskly widget is attempting to open an external website hosted at . are you sure you want to continue?`;
                });
            }
        });
    });
});

function acknowledgeSecurityWarning() {
    document.getElementById('linksWarning').style.display = 'none';
    document.getElementById('linksList').style.display = 'block';
}

const taskSearch = document.getElementById('taskSearch');

taskSearch.addEventListener('input', () => {
    const tasks = document.querySelectorAll('.taskListItem');
    const taskSearchText = taskSearch.value.toLowerCase();

    tasks.forEach(task => {
        const taskText = task.textContent.toLowerCase();
        if (taskText.includes(taskSearchText)) {
            task.classList.remove('hiddenTaskFromSearch');
        } else {
            task.classList.add('hiddenTaskFromSearch');
        }
    });
});

function runTaskSearch() {
    const tasks = document.querySelectorAll('.taskListItem');
    const taskSearchText = taskSearch.value.toLowerCase();

    tasks.forEach(task => {
        const taskText = task.textContent.toLowerCase();
        if (taskText.includes(taskSearchText)) {
            task.classList.remove('hiddenTaskFromSearch');
        } else {
            task.classList.add('hiddenTaskFromSearch');
        }
    });
}

function clearGradeCalculator() {
    document.getElementById('finalGrade').textContent = '';
    document.getElementById('amtOfGraded').value = '';
    document.getElementById('className').value = '';
    finalGrade = undefined;
    openPointsBoxes();
}

function gradeToQuickNotes() {
    if (finalGrade && !isNaN(finalGrade)) {
        if (notes.value !== '') {
            if (className.value !== '') {
                notes.value += `\n\nGrade in ${className.value}: ${finalGrade}%`;
            } else {
                notes.value += `\n\nUnnamed grade: ${finalGrade}%`;
            }
        } else {
            if (className.value !== '') {
                notes.value += `Grade in ${className.value}: ${finalGrade}%`;
            } else {
                notes.value += `Unnamed grade: ${finalGrade}%`;
            }
        }

        clearGradeCalculator();

        document.getElementById('logConfirmation').style.color = 'green';
        document.getElementById('logConfirmation').textContent = 'your grade was successfully logged to quick notes!';
    } else {
        document.getElementById('logConfirmation').style.color = 'red';
        document.getElementById('logConfirmation').textContent = 'there is no grade to log. make sure to calculate a grade before you try to log it.';
    }

    setTimeout(() => {
        document.getElementById('logConfirmation').textContent = '';
    }, 3000);
}

function refreshProgressBar() {
    const totalTasks = removedTasks.length + taskList.length;
    const completedPercentage = removedTasks.length / totalTasks;
    const formattedPercentage = completedPercentage * 100
    if (isNaN(completedPercentage)) {
        document.getElementById('noProgressError').style.display = 'block';
        document.getElementById('progressPercentage').style.display = 'none';
        document.getElementById('progressLineContainer').style.display = 'none';
        localStorage.setItem('removedTasks', JSON.stringify(removedTasks));
        document.getElementById('progressStatsContainer').style.display = 'none';
        document.getElementById('pendingTaskInformation').innerHTML = '';
        document.getElementById('completedTasksInformation').innerHTML = '';
        document.getElementById('estimatedTimeContainer').style.display = 'none';
        document.getElementById('estimatedTime').innerHTML = '';
        localStorage.setItem('totalTasks', JSON.stringify(totalTasks));
    } else {
        document.getElementById('noProgressError').style.display = 'none';
        document.getElementById('progressPercentage').style.display = 'block';
        document.getElementById('progressLineContainer').style.display = 'flex';
        document.getElementById('progressPercentage').textContent = `${Math.round(formattedPercentage)}%`;
        document.getElementById('completeLine').style.width = `${formattedPercentage}%`;
        document.getElementById('pendingLine').style.width = `${100 - formattedPercentage}%`;
        localStorage.setItem('totalTasks', JSON.stringify(totalTasks));
        localStorage.setItem('removedTasks', JSON.stringify(removedTasks));
        document.getElementById('progressStatsContainer').style.display = 'flex';
        if (taskList.length === 1) {
            document.getElementById('pendingTaskInformation').innerHTML = `<b>${taskList.length}</b> task is incomplete of <b>${totalTasks}</b> total.<br><b>${(100 - (completedPercentage * 100)).toFixed(2)}%</b> are incomplete.`;
        } else {
            document.getElementById('pendingTaskInformation').innerHTML = `<b>${taskList.length}</b> tasks are incomplete of <b>${totalTasks}</b> total.<br><b>${(100 - (completedPercentage * 100)).toFixed(2)}%</b> are incomplete.`;
        }
        if (removedTasks.length === 1) {
            document.getElementById('completedTasksInformation').innerHTML = `<b>${removedTasks.length}</b> task is complete of <b>${totalTasks}</b> total.<br><b>${(completedPercentage * 100).toFixed(2)}%</b> are complete.`;
        } else {
            document.getElementById('completedTasksInformation').innerHTML = `<b>${removedTasks.length}</b> tasks are complete of <b>${totalTasks}</b> total.<br><b>${(completedPercentage * 100).toFixed(2)}%</b> are complete.`;
        }
        const taskTimeRemaining = () => {
            const totalTasks = taskList.length;
            const totalMinutes = totalTasks * 15;
            const differenceMinutes = Math.floor(totalMinutes / 60) * 60;
            const formattedMinutes = totalMinutes - differenceMinutes;
            const formattedHours = differenceMinutes / 60;
            if (formattedHours === 0 && formattedMinutes === 0) {
                return 'great job, you finished all your tasks! go do something fun.'
            } else {
                if (formattedHours === 1) {
                    if (formattedMinutes === 1) {
                        return `if each task takes an average of 15 minutes to complete, you will finish your task list in <b>${formattedHours} hour</b> and <b>${formattedMinutes} minute</b>.`;
                    } else {
                        return `if each task takes an average of 15 minutes to complete, you will finish your task list in <b>${formattedHours} hour</b> and <b>${formattedMinutes} minutes</b>.`;
                    }
                } else {
                    if (formattedMinutes === 1) {
                        return `if each task takes an average of 15 minutes to complete, you will finish your task list in <b>${formattedHours} hours</b> and <b>${formattedMinutes} minute</b>.`;
                    } else {
                        return `if each task takes an average of 15 minutes to complete, you will finish your task list in <b>${formattedHours} hours</b> and <b>${formattedMinutes} minutes</b>.`;
                    }
                }
            }
        }
        document.getElementById('estimatedTimeContainer').style.display = 'block';
        document.getElementById('estimatedTime').innerHTML = taskTimeRemaining();
    }
}

const completedTaskSearch = document.getElementById('completedTaskSearch');

completedTaskSearch.addEventListener('input', () => {
    const removedTasks = document.querySelectorAll('.removedTaskItem');
    const removedTaskSearchText = completedTaskSearch.value.toLowerCase();

    removedTasks.forEach(removedTask => {
        const removedTaskText = removedTask.textContent.toLowerCase();
        if (removedTaskText.includes(removedTaskSearchText)) {
            removedTask.classList.remove('hiddenTaskFromSearch');
        } else {
            removedTask.classList.add('hiddenTaskFromSearch');
        }
    });
});

function runCompletedTaskSearch() {
    const removedTasks = document.querySelectorAll('.removedTaskItem');
    const removedTaskSearchText = completedTaskSearch.value.toLowerCase();

    removedTasks.forEach(removedTask => {
        const removedTaskText = removedTask.textContent.toLowerCase();
        if (removedTaskText.includes(removedTaskSearchText)) {
            removedTask.classList.remove('hiddenTaskFromSearch');
        } else {
            removedTask.classList.add('hiddenTaskFromSearch');
        }
    });
}

// NYTimes API
let titles;
let storyUrls;
let abstracts;
let imageUrls;
let loadedConf;

async function fetchNYTimesStories() {
    try {
        const response = await fetch('https://taskly.fieldstoncalculator.com:4000/top-stories');

        if (!response.ok) {
            throw new Error(`Error communicating with the Taskly server. ${response.status}`);
        }

        const data = await response.json();
        titles = data.titles;
        storyUrls = data.storyUrls;
        abstracts = data.abstracts;
        imageUrls = data.imageUrls;
        loadedConf = true;
    } catch (error) {
        console.error('Error with NYTimes API: ', error);
    }
}

async function displayTopStories() {
    await fetchNYTimesStories();

    if (!titles || !storyUrls || !abstracts || !imageUrls) {
        console.error('NYTimes data was not received properly from the Taskly server.');
        return;
    }

    const container = document.getElementById('topStoriesText');
    container.innerHTML = '';
    let storyCount = 0;
    for (let i = 0; i < titles.length; i++) {
        let time = new Date();
        const storyElement = document.createElement('div');
        storyElement.classList.add('newsStory');
        storyElement.innerHTML = `
        <hr>
        <h4><a class="storyHeadline" id="story${storyCount}" href="${storyUrls[i]}" target="_blank">${titles[i]}</a></h4>
        <p>${abstracts[i]}</p>
        <img src="${imageUrls[i]}" alt="${titles[i]}" style="max-width: 100%; height: auto;">
        <div style="display: flex;">
            <p style="text-align: left;">© ${time.getFullYear()} The New York Times Company.</p>
            <p style="margin-left: auto;">${storyCount + 1} of ${titles.length}.</p>
        </div>`;
        container.appendChild(storyElement);
        storyCount += 1;
    }

    let storyLinkSecurity;
    let storyLinkDomain;
    for (let i = 0; i <= storyCount; i++) {
        document.getElementById(`story${i}`).addEventListener('click', function (event) {
            let url = document.getElementById(`story${i}`).href;
            if (!url.includes(window.location.hostname)) {
                event.preventDefault();
                [storyLinkSecurity, storyLinkDomain] = url.split('://');
                const baseDomain = storyLinkDomain.split('/');
                document.getElementById('mainPageContent').style.display = 'none';
                document.getElementById('externalLinkWarning').style.display = 'block';
                document.getElementById('personalizedLinkWarning').innerHTML = `a taskly widget is attempting to open an external website hosted at <a href="${url}" class="externalLink" target="_blank">${baseDomain[0]}</a>. are you sure you want to continue?`;
                currentLink = url;
                document.getElementById('declineExternalLink').addEventListener('click', () => {
                    document.getElementById('mainPageContent').style.display = 'block';
                    document.getElementById('externalLinkWarning').style.display = 'none';
                    document.getElementById('personalizedLinkWarning').textContent = `a taskly widget is attempting to open an external website hosted at . are you sure you want to continue?`;
                });
            }
        });
    }
    // Search bar not working.
    /*
    const storySearch = document.getElementById('storySearch');
    const newsStoriesList = document.querySelectorAll('.newsStory');

    storySearch.addEventListener('input', () => {
        newsStoriesList.forEach(story => {
            const storyText = story.textContent;
            if (storyText.includes(storySearch.value)) {
                story.classList.remove('hiddenStoryFromSearch');
            } else {
                story.classList.add('hiddenStoryFromSearch');
            }
        });
    }); */
}

function authorizeStories() {
    document.getElementById('newsWarning').style.display = 'none';
    displayTopStories();
}

function denyStories() {
    document.getElementById('newsWarningText').textContent = 'this taskly widget was blocked from loading external information.';
    document.getElementById('allowNewsAnyway').style.display = 'block';
    document.getElementById('allowNews').style.display = 'none';
    document.getElementById('blockNews').style.display = 'none';
}

function openLink() {
    document.getElementById('mainPageContent').style.display = 'block';
    document.getElementById('externalLinkWarning').style.display = 'none';
    document.getElementById('personalizedLinkWarning').textContent = `a taskly widget is attempting to open an external website hosted at . are you sure you want to continue?`;
    window.open(currentLink, '_blank');
}

function openAccountsCenter() {
    document.getElementById('popupShadow').style.display = 'block';
    document.getElementById('accountsCenter').style.display = 'block';
    document.body.style.overflow = 'hidden';
    document.title = 'accounts center | taskly';
}

document.addEventListener('click', (event) => {
    if (document.getElementById('popupShadow').contains(event.target) && !event.target.contains(document.getElementById('accountsButton'))) {
        document.getElementById('popupShadow').style.display = 'none';
        document.getElementById('accountsCenter').style.display = 'none';
        document.body.style.overflow = 'visible';
        document.title = 'taskly';
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        if (document.getElementById('accountsCenter').style.display === 'block') {
            document.getElementById('popupShadow').style.display = 'none';
            document.getElementById('accountsCenter').style.display = 'none';
            document.body.style.overflow = 'visible';
            document.title = 'taskly';
        }
    }
});

function switchToSignup() {
    document.getElementById('signUp').style.display = 'block';
    document.getElementById('signIn').style.display = 'none';
}

function switchToSignIn() {
    document.getElementById('signUp').style.display = 'none';
    document.getElementById('signIn').style.display = 'block';
}

document.getElementById('signInForm').addEventListener('submit', async (event) => {
    event.preventDefault();
    const username = document.getElementById('userName').value;
    const password = document.getElementById('password').value;

    const response = await fetch('https://www.tasklyproductivity.com:5000/login', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({username, password})
    });
    if (response.ok) {
        localStorage.setItem('token', response.token);
    }
});

document.getElementById('taskLengthHours').addEventListener('input', () => {
    if (document.getElementById('taskLengthHours').value < 0) {
        document.getElementById('taskLengthHours').value = 0;
    }
});

document.getElementById('taskLengthMinutes').addEventListener('input', () => {
    if (document.getElementById('taskLengthMinutes').value > 59) {
        document.getElementById('taskLengthMinutes').value = 59;
    }

    if (document.getElementById('taskLengthMinutes').value < 0) {
        document.getElementById('taskLengthMinutes').value = 0
    }
});

document.getElementById('popupShadow').addEventListener('click', () => {
    document.getElementById('taskSettings').style.display = 'none';
    document.body.overflow = 'visible';
    document.getElementById('popupShadow').style.display = 'none';
});

function openTaskSettings() {
    document.getElementById('taskSettings').style.display = 'block';
    document.body.style.overflow = 'hidden';
    document.getElementById('popupShadow').style.display = 'block';
}

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        document.getElementById('taskSettings').style.display = 'none';
        document.body.overflow = 'visible';
        document.getElementById('popupShadow').style.display = 'none';
    }
});

// Working on reminders:

let deadlines = []

function taskSettingsSet() {
    const taskDeadline = document.getElementById('taskDateTime')
    if (taskDeadline.value) {
        const taskDeadlineMilliseconds = () => {
            let deadlineDateObject = new Date(taskDeadline.value);
            let now = Date.now;
            return deadlineDateObject.getTime - now;
        }
        setReminderInterval(addTaskInput, taskDeadlineMilliseconds());
    }
}

function setReminderInterval(reminderName, datetime) {
    taskList.forEach(task, () => {
        if (task === reminderName) {

        }
    })
}

let pageIsScrolled = false;

document.addEventListener('scroll', () => {
    if (window.scrollY > 0) {
        document.getElementById('header').style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)';
        document.getElementById('header').style.width = '80%';
        document.getElementById('header').style.margin = '10px 10%';
        document.getElementById('header').style.borderRadius = '10px';
        document.getElementById('header').style.border = '1px solid black';
        pageIsScrolled = true;
    } else {
        document.getElementById('header').style.boxShadow = 'none';
        document.getElementById('header').style.width = '100%';
        document.getElementById('header').style.margin = '0';
        document.getElementById('header').style.borderRadius = '0';
        document.getElementById('header').style.border = 'none';
        document.getElementById('header').style.borderBottom = '1px solid black';
        document.getElementById('header').classList.remove('headerHovered');
        pageIsScrolled = false;
    }
});

document.addEventListener('mousemove', (event) => {
    if (pageIsScrolled === true) {
        if (document.getElementById('header').contains(event.target)) {
            document.getElementById('header').classList.add('headerHovered');
        } else {
            document.getElementById('header').classList.remove('headerHovered');
        }
    }
});

function backToTop() {
    pageIsScrolled = false;
    document.getElementById('header').classList.remove('headerHovered');
    window.scrollTo({ top: 0, behavior: "smooth" });
}