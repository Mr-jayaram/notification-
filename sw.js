self.addEventListener('message', function(event) {
    if (event.data && event.data.type === 'SEND_NOTIFICATION') {
        const title = event.data.title;
        const options = {
            body: event.data.body,
            vibrate: [200, 100, 200, 100, 200, 100, 200],
        };

        // Show the notification
        event.waitUntil(
            self.registration.showNotification(title, options)
        );
    }
});

self.addEventListener('notificationclick', function(event) {
    console.log('Notification click received.');
    event.notification.close();

    // Focus the window if it's already open, or open a new one
    event.waitUntil(
        clients.matchAll({ type: 'window' }).then(windowClients => {
            for (let i = 0; i < windowClients.length; i++) {
                let client = windowClients[i];
                if (client.url === '/' && 'focus' in client) {
                    return client.focus();
                }
            }
            if (clients.openWindow) {
                return clients.openWindow('/');
            }
        })
    );
});
