import {Links} from "./components/links.js";
import {Home} from "./components/home.js";


export class Router {
    constructor() {
        this.routes = [
            {
                route: "#/home",
                styles: "/styles/home.css",
                js: "/js/home.js",
                template: "/templates/home.html",
                load: ()=> {
                    new Home();
                },
            },
            {
                route: "#/about",
                styles: "/styles/about.css",
                js: "/js/about.js",
                template: "/templates/about.html",
                load: ()=> {
                },
            },
            {
                route: "#/catalog",
                styles: "/styles/catalog.css",
                js: "/js/catalog.js",
                template: "/templates/catalog.html",
                load: ()=> {

                },
            },
        ]
    }

    async openRout() {
        const newRout = this.routes.find(item => {
            return item.route === window.location.hash // возврат всего элемента route
        })
        if (!newRout) {
            window.location.hash = "#/home";
            return;
        }
        new Links()
        document.getElementById("root").innerHTML = await fetch(newRout.template).then(response => response.text());
        document.getElementById("styles").setAttribute("href", newRout.styles);
        newRout.load();
    }
}