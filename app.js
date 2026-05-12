const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Calculatrice API</title>
            <style>
                body {
                    font-family: Arial;
                    text-align: center;
                    margin-top: 50px;
                }

                input, select, button {
                    padding: 10px;
                    margin: 10px;
                    font-size: 16px;
                }

                #result {
                    margin-top: 20px;
                    font-size: 24px;
                    font-weight: bold;
                }
            </style>
        </head>
        <body>

            <h1>Calculatrice</h1>

            <input type="number" id="a" placeholder="Premier nombre">

            <select id="operation">
                <option value="add">+</option>
                <option value="subtract">-</option>
                <option value="multiply">*</option>
                <option value="divide">/</option>
            </select>

            <input type="number" id="b" placeholder="Deuxième nombre">

            <br>

            <button onclick="calculate()">Calculer</button>

            <div id="result"></div>

            <script>
                async function calculate() {
                    const a = document.getElementById("a").value;
                    const b = document.getElementById("b").value;
                    const operation = document.getElementById("operation").value;

                    const response = await fetch(
                        \`/\${operation}?a=\${a}&b=\${b}\`
                    );

                    const data = await response.json();

                    if (data.error) {
                        document.getElementById("result").innerText = data.error;
                    } else {
                        document.getElementById("result").innerText =
                            "Résultat : " + data.result;
                    }
                }
            </script>

        </body>
        </html>
    `);
});

// Addition
app.get("/add", (req, res) => {
    const a = parseFloat(req.query.a);
    const b = parseFloat(req.query.b);

    res.json({
        operation: "addition",
        result: a + b
    });
});

// Soustraction
app.get("/subtract", (req, res) => {
    const a = parseFloat(req.query.a);
    const b = parseFloat(req.query.b);

    res.json({
        operation: "soustraction",
        result: a - b
    });
});

// Multiplication
app.get("/multiply", (req, res) => {
    const a = parseFloat(req.query.a);
    const b = parseFloat(req.query.b);

    res.json({
        operation: "multiplication",
        result: a * b
    });
});

// Division
app.get("/divide", (req, res) => {
    const a = parseFloat(req.query.a);
    const b = parseFloat(req.query.b);

    if (b === 0) {
        return res.status(400).json({
            error: "Division par zéro impossible"
        });
    }

    res.json({
        operation: "division",
        result: a / b
    });
});


app.listen(PORT, () => {
    console.log(`API Calculatrice démarrée sur le port ${PORT}`);
});