const display = document.getElementById("display");

const buttons = document.querySelectorAll("button");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.textContent;
        
        if  (value === "x") {
            display.value += "*";
            return;
        }

        let operator = value;

if (value === "÷") {
    operator = "/";
}
        

        if (value === "C") {
            display.value = "";
        }

        else if (value === "%") {
            display.value = Number(display.value) / 100;
        }

        else if (value === "DEL") {
            display.value = display.value.slice(0, -1);
        }

        else if (value === "=") {
    try {
        let expression = display.value.replace(/×/g, "*");
        expression = expression.replace(/÷/g, "/");

        display.value = eval(expression);
    }

    catch {
        display.value = "Error";
    }
}

        else {
            display.value += operator;
        }

    });

});

document.addEventListener("keydown", (event) => {

    if (event.key >= "0" && event.key <= "9") {
        display.value += event.key;
    }

    else if (event.key === "+") {
        display.value += "+";
    }

    else if (event.key === "-") {
        display.value += "-";
    }

    else if (event.key === "*") {
        display.value += "*";
    }

    else if (event.key === "/") {
        event.preventDefault();
        display.value += "/";
    }

    else if (event.key === "Enter") {
        try {
            display.value = eval(display.value);
        }
        catch {
            display.value = "Error";
        }
    }

    else if (event.key === "Backspace") {
        display.value = display.value.slice(0, -1);
    }

    else if (event.key === "Escape") {
        display.value = "";
    }

    else if (event.key === ".") {
        display.value += ".";
    }

    else if (event.key === "%") {
        display.value = Number(display.value) / 100;
    }

});