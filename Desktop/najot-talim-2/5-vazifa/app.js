
let tanlov = +prompt(`
MASALANI TANLANG:

1-6   : Darsdagi For masalalari
7-25  : Uyga vazifa For masalalari
26-35 : While masalalari
`);

switch (tanlov) {


// DARSDA KO'RILADIGAN MASALALAR


// For1
case 1: {
    let k = +prompt("k ni kiriting");
    let n = +prompt("n ni kiriting");

    for (let i = 1; i <= n; i++) {
        console.log(k);
    }
    break;
}

// For2
case 2: {
    let narx = +prompt("1 kg konfet narxini kiriting");

    for (let i = 1; i <= 10; i++) {
        console.log(i / 10, "kg =", narx * i / 10);
    }
    break;
}

// For3
case 3: {
    let n = +prompt("n ni kiriting");
    let S = 0;

    for (let i = n; i <= 2 * n; i++) {
        S += i ** 2;
    }

    console.log("Yig'indi =", S);
    break;
}

// For4
case 4: {
    let n = +prompt("N ni kiriting");
    let S = 0;

    for (let i = 1; i <= n; i++) {
        S += i ** (n - i + 1);
    }

    console.log("Yig'indi =", S);
    break;
}

// For5
case 5: {
    let a = +prompt("A ni kiriting");
    let b = +prompt("B ni kiriting");

    for (let i = a + 1; i < b; i++) {
        for (let j = 1; j <= i; j++) {
            console.log(i);
        }
    }
    break;
}

// For6
case 6: {
    let n = +prompt("Son kiriting");

    for (let i = 1; i <= n; i++) {
        if (n % i === 0) {
            console.log(i);
        }
    }
    break;
}


// UYGA VAZIFA: FOR


// For1
case 7: {
    let a = +prompt("A ni kiriting");
    let b = +prompt("B ni kiriting");
    let sanoq = 0;

    for (let i = a; i <= b; i++) {
        console.log(i);
        sanoq++;
    }

    console.log("Sonlar soni =", sanoq);
    break;
}

// For2
case 8: {
    let a = +prompt("A ni kiriting");
    let b = +prompt("B ni kiriting");
    let sanoq = 0;

    for (let i = b - 1; i > a; i--) {
        console.log(i);
        sanoq++;
    }

    console.log("Sonlar soni =", sanoq);
    break;
}

// For3
case 9: {
    let narx = +prompt("1 kg konfet narxini kiriting");

    for (let i = 1; i <= 10; i++) {
        console.log(i, "kg =", narx * i);
    }
    break;
}

// For4
case 10: {
    let narx = +prompt("1 kg konfet narxini kiriting");

    for (let i = 12; i <= 20; i += 2) {
        console.log(i / 10, "kg =", narx * i / 10);
    }
    break;
}

// For5
case 11: {
    let a = +prompt("A ni kiriting");
    let b = +prompt("B ni kiriting");
    let S = 0;

    for (let i = a; i <= b; i++) {
        S += i;
    }

    console.log("Yig'indi =", S);
    break;
}

// For6
case 12: {
    let a = +prompt("A ni kiriting");
    let b = +prompt("B ni kiriting");
    let P = 1;

    for (let i = a; i <= b; i++) {
        P *= i;
    }

    console.log("Ko'paytma =", P);
    break;
}

// For7
case 13: {
    let a = +prompt("A ni kiriting");
    let b = +prompt("B ni kiriting");
    let S = 0;

    for (let i = a; i <= b; i++) {
        S += i ** 2;
    }

    console.log("Kvadratlar yig'indisi =", S);
    break;
}

// For8
case 14: {
    let n = +prompt("n ni kiriting");
    let S = 0;

    for (let i = 1; i <= n; i++) {
        S += 1 / i;
    }

    console.log("Yig'indi =", S);
    break;
}

// For9
case 15: {
    let n = +prompt("n ni kiriting");
    let S = 1;

    for (let i = 11; i <= n * 10; i++) {
        S *= i / 10;
    }

    console.log("Ko'paytma =", S);
    break;
}

// For10
case 16: {
    let n = +prompt("n ni kiriting");
    let S = 0;

    for (let i = 1; i <= n; i++) {
        S += 2 * i - 1;
        console.log(i, "ning kvadrati =", S);
    }
    break;
}

// For11
case 17: {
    let n = +prompt("n ni kiriting");
    let a = +prompt("a ni kiriting");
    let P = 1;

    for (let i = 1; i <= n; i++) {
        P *= a;
    }

    console.log("a ning n-darajasi =", P);
    break;
}

// For12
case 18: {
    let n = +prompt("n ni kiriting");
    let a = +prompt("a ni kiriting");
    let P = 1;

    for (let i = 1; i <= n; i++) {
        P *= a;
        console.log(a, "^", i, "=", P);
    }
    break;
}

// For13
case 19: {
    let n = +prompt("n ni kiriting");
    let a = +prompt("a ni kiriting");
    let P = 1;
    let S = 1;

    for (let i = 1; i <= n; i++) {
        P *= a;
        S += P;
    }

    console.log("Yig'indi =", S);
    break;
}

// For14
case 20: {
    let n = +prompt("n ni kiriting");
    let faktorial = 1;
    let S = 0;

    for (let i = 1; i <= n; i++) {
        faktorial *= i;
        S += faktorial;
    }

    console.log("Yig'indi =", S);
    break;
}

// For15
case 21: {
    let n = +prompt("N ni kiriting");
    let k = +prompt("K ni kiriting");
    let S = 0;

    for (let i = 1; i <= n; i++) {
        S += i ** k;
    }

    console.log("Yig'indi =", S);
    break;
}

// For16
case 22: {
    let n = +prompt("N ni kiriting");
    let S = 0;

    for (let i = 1; i <= n; i++) {
        S += i ** i;
    }

    console.log("Yig'indi =", S);
    break;
}

// For17
case 23: {
    let a = +prompt("A ni kiriting");
    let b = +prompt("B ni kiriting");

    for (let i = a; i < b; i++) {
        for (let j = 1; j <= i - a + 1; j++) {
            console.log(i);
        }
    }
    break;
}

// For18
case 24: {
    let n = +prompt("Son kiriting");
    let sanoq = 0;
    let S = 0;

    for (let i = 1; i <= n; i++) {
        if (n % i === 0) {
            console.log(i);
            sanoq++;
            S += i;
        }
    }

    console.log("Bo'luvchilar soni =", sanoq);
    console.log("Bo'luvchilar yig'indisi =", S);
    break;
}

// For19
case 25: {
    let n = +prompt("Son kiriting");
    let tub = true;

    for (let i = 2; i < n; i++) {
        if (n % i === 0) {
            tub = false;
            break;
        }
    }

    if (n > 1 && tub) {
        console.log("Tub son");
    } else {
        console.log("Tub son emas");
    }
    break;
}

// WHILE MASALALARI

// While1
case 26: {
    let A = +prompt("A ni kiriting");
    let B = +prompt("B ni kiriting");

    while (A >= B) {
        A -= B;
    }

    console.log("Bo'sh qism =", A);
    break;
}

// While2
case 27: {
    let A = +prompt("A ni kiriting");
    let B = +prompt("B ni kiriting");
    let sanoq = 0;

    while (A >= B) {
        A -= B;
        sanoq++;
    }

    console.log("Joylashtirilgan kesmalar =", sanoq);
    break;
}

// While3
case 28: {
    let n = +prompt("n ni kiriting");
    let daraja = true;

    while (n > 1) {
        let temp = n;
        let qoldiq = 0;
        let bolinma = 0;

        while (temp > 0) {
            temp--;
            qoldiq++;

            if (qoldiq === 3) {
                qoldiq = 0;
                bolinma++;
            }
        }

        if (qoldiq !== 0) {
            daraja = false;
            break;
        }

        n = bolinma;
    }

    if (daraja) {
        console.log("3 ning darajasi");
    } else {
        console.log("3 ning darajasi emas");
    }
    break;
}

// While4
case 29: {
    let n = +prompt("n ni kiriting");
    let m = +prompt("m ni kiriting");
    let butun = 0;

    while (n >= m) {
        n -= m;
        butun++;
    }

    console.log("Butun qism =", butun);
    console.log("Qoldiq =", n);
    break;
}

// While5
case 30: {
    let n = +prompt("Son kiriting");

    while (n > 0) {
        console.log(n % 10);
        n = Math.floor(n / 10);
    }
    break;
}

// While6
case 31: {
    let n = +prompt("Son kiriting");
    let S = 0;
    let sanoq = 0;

    while (n > 0) {
        S += n % 10;
        sanoq++;
        n = Math.floor(n / 10);
    }

    console.log("Raqamlar yig'indisi =", S);
    console.log("Raqamlar soni =", sanoq);
    break;
}

// While7
case 32: {
    let n = +prompt("Son kiriting");
    let bor = false;

    while (n > 0) {
        if (n % 10 === 2) {
            bor = true;
        }

        n = Math.floor(n / 10);
    }

    console.log(bor);
    break;
}

// While8
case 33: {
    let n = +prompt("Son kiriting");
    let bor = false;

    while (n > 0) {
        let raqam = n % 10;

        if (raqam % 2 !== 0) {
            bor = true;
        }

        n = Math.floor(n / 10);
    }

    console.log(bor);
    break;
}

// While9
case 34: {
    let n = +prompt("Son kiriting");
    let asl = n;
    let teskari = 0;

    while (n > 0) {
        let raqam = n % 10;
        teskari = teskari * 10 + raqam;
        n = Math.floor(n / 10);
    }

    console.log(asl === teskari);
    break;
}

// While10
case 35: {
    let n = +prompt("Son kiriting");
    let tub = true;
    let i = 2;

    while (i < n) {
        if (n % i === 0) {
            tub = false;
            break;
        }
        i++;
    }

    if (n > 1 && tub) {
        console.log("Tub son");
    } else {
        console.log("Tub son emas");
    }
    break;
}

default:
    console.log("Bunday masala mavjud emas!");
}
