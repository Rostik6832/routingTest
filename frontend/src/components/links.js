export class Links {
    constructor() {
        const links = document.querySelectorAll(".link");
        links.forEach(item=>{
            item.onclick = ()=>{
                document.querySelector(".link.active").classList.remove("active");
                item.classList.add("active");
            }
        })
    }
}