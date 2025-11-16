
const { esPar } = require("../src/esPar");

test("esPar devuelve true para números pares", () => {
    expect(esPar(2)).toBe(true);
    expect(esPar(0)).toBe(true);
});

test("esPar devuelve false para números impares", () => {
    expect(esPar(3)).toBe(false);
    expect(esPar(-1)).toBe(false);
});

