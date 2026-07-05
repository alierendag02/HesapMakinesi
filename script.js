const display = document.getElementById("display");

function ekle(deger) {
    display.value += deger;
}

function temizle() {
    display.value = "";
}

function geriSil() {
    display.value = display.value.slice(0, -1);
}

function hesapla() {
    try {
        if (display.value.trim() === "") return;

        display.value = eval(display.value);
    } catch {
        display.value = "Hata";
    }
}

document.addEventListener("keydown", function (e) {

    if ("0123456789+-*/().".includes(e.key)) {
        display.value += e.key;
        e.preventDefault();
    }

    if (e.key === "Enter") {
        hesapla();
        e.preventDefault();
    }

    if (e.key === "Backspace") {
        geriSil();
        e.preventDefault();
    }

    if (e.key === "Escape") {
        temizle();
        e.preventDefault();
    }
});