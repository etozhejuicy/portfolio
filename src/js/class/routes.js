class Routes {
    constructor() {
        this.urls = {
            index: './',
            works: './works.html',
            about: './about.html',
            contacts: './contacts.html',
        };
    }

    getUrl(route) {
        return this.urls[route] || null;
    }
}

const routes = new Routes();

export default routes;
