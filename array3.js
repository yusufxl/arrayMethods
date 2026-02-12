let kitoblar = [
    { id: 1, title: "JavaScript boshlang'ich", pages: 1000, janr: "dasturlash", retying: 4.5 },
    { id: 2, title: "Uzuklar hukmdori", pages: 1200, janr: "fantastika", reyting: 4.9 },
    { id: 3, title: "CSS chuqur o'rganish", pages: 700, janr: "dasturlash", reyting: 4.3 },
    { id: 4, title: "Garri Potter", pages: 800, janr: "fantastika", reyting: 4.8 },
    { id: 5, title: "JavaScript algoritmlari", pages: 600, janr: "dasturlash", reyting: 4.7 }
];

let dasturlashKitoblari = kitoblar.filter(function (kitob) {
    if (kitob.janr == "dasturlash") {
        return kitob;
    }
});

dasturlashKitoblari.sort(function (a, b) {
    return a.pages - b.pages;
});

let natija = dasturlashKitoblari.map(function (k) {
    return {
        id: "Id: " + k.id,
        info: "Kitob " + k.title + " " + k.pages +
            " sahifa va reytingi " + k.reyting
    };
});

console.log(natija);