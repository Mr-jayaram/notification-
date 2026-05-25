const notifyBtn = document.getElementById('notifyBtn');

// Check if service workers and push messaging is supported
if ('serviceWorker' in navigator && 'PushManager' in window) {
    console.log('Service Worker and Push is supported');

    // Register the service worker
    navigator.serviceWorker.register('sw.js')
    .then(function(swReg) {
        console.log('Service Worker is registered', swReg);

        notifyBtn.addEventListener('click', () => {
            requestNotificationPermission();
        });
    })
    .catch(function(error) {
        console.error('Service Worker Error', error);
    });
} else {
    console.warn('Push messaging is not supported');
    notifyBtn.textContent = 'Push Not Supported';
    notifyBtn.disabled = true;
}

function requestNotificationPermission() {
    Notification.requestPermission().then(function(permission) {
        if (permission === 'granted') {
            console.log('Notification permission granted.');
            sendTestNotification();
        } else {
            console.warn('Notification permission denied.');
            alert('You have blocked notifications. Please enable them in your browser settings to receive updates.');
        }
    });
}

function sendTestNotification() {
    const statusMsg = document.getElementById('statusMsg');
    if (statusMsg) statusMsg.style.display = 'block';

    navigator.serviceWorker.ready.then(registration => {
        registration.showNotification('Hello from Web App! (SW)', {
            body: 'This is a service worker test notification.',
            icon: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI0MCIgZmlsbD0icmVkIi8+PC9zdmc+'
        }).then(() => {
            console.log('SW notification fired successfully.');
        }).catch((err) => {
            console.error('SW notification failed:', err);
        });
    });
}
