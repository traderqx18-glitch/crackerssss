self.addEventListener('fetch', (event) => {
    if (event.request.mode !== 'navigate') return;

    const url = new URL(event.request.url);
    if (url.searchParams.get('source') === 'pwa') {
        event.respondWith(Response.redirect('/trade'));
    }
});