const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;

app.use((req, res, next)=>{
    console.log(`reqMethod:${req.method}\nreqUrl:${req.url}`);
    next();
})

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/page/:name", (req, res)=>{
    try {
        const pageName = req.params.name;
        const validPages = ["home", "catalog", "about"];

        if (!validPages.includes(pageName)) {
            return res.status(404).json({error: "Страница не найдена", validPages: validPages});
        }

        const pagePath = path.join(__dirname, "templates", `${pageName}.html`);

        if (!fs.existsSync(pagePath)) {
            return res.status(404).json({error: "Страница не найдена", page: pageName});
        }

        res.sendFile(pagePath);

    } catch (err) {
        console.error("Ошибка при обработке запроса")
        res.status(500).json({error: "Ошибка сервера", message: err.message})
    }
});

app.get(/^\/(?!api).*/,(req, res)=>{
    res.sendFile(path.join(__dirname, "/", "index.html"));
})

app.listen(PORT, ()=>{
    console.log(`Server started: localhost:${PORT}`)
})