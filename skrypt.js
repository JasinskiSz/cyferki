function przelicz() {
    // K1: Czytaj liczba dziesiętna (L)
    let liczba = document.getElementById("liczba").value;

    // K2: Liczba binarna (B) przypisz pusty napis ""
    let wynik = "";

    // K5: Jeśli L = 0 idź do K6; w przeciwnym razie idź do K3
    // K5a: Dopóki L > 0 idź do K3; w przeciwnym razie idź do K6
    while (liczba > 0) {
        // K3: B przypisz L mod 2
        wynik += liczba % 2; // trzeba dodać do poprzedniej wartości, a nie nadpisać

        // K4: L = L/ 2 (zaokrąglona do niższej całkowitej)
        liczba = Math.floor(liczba / 2);
    }

    console.log("wynik: " + wynik)

    // K6: Odwróć napis B tak że ostatnia cyfra staje się pierwszą itd. wypisz B
    let odwroconyWynik = "";
    // console.log(odwroconyWynik[2])
    for (let i = wynik.length - 1; i >= 0; i--) {
        odwroconyWynik += wynik[i];
    }

    document.getElementById("wynik").innerHTML = odwroconyWynik;
    console.log(odwroconyWynik)
}
