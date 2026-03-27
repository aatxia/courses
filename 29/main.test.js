const {ageClassification} = require('./main');
const {weekFn} = require('./main');

describe( "тестування 1", () => {
   test.each([[-1, null],
    [0, null],
    [1, 'Дитинство'],
    [24, 'Дитинство'],
    [24.01, 'Молодість'],
    [44, 'Молодість'],
    [44.01, 'Зрілість'],
    [65, 'Зрілість'],
    [65.1, 'Старість'],
    [75, 'Старість'],
    [75.01, 'Довголіття'],
    [90, 'Довголіття'],
    [90.01, 'Рекорд'],
    [122, 'Рекорд'],
    [122.01, null],
    [150, null]]) ('вік %p має повернути %p',  (age, exc) => {
        expect(ageClassification(age)).toBe(exc);
    } ); 
}
);

describe("тестування 2", () =>{
    test("правильний день тижня", ()=>{
        expect(weekFn(1)).toBe("Понеділок");
        expect(weekFn(2)).toBe("Вівторок");
        expect(weekFn(3)).toBe("Середа");
        expect(weekFn(4)).toBe("Четвер");
        expect(weekFn(5)).toBe("П'ятниця");
        expect(weekFn(6)).toBe("Субота");
        expect(weekFn(7)).toBe("Неділя");
    });
    test("значення null", ()=>{
        expect(weekFn(9)).toBeNull();
        expect(weekFn(1.5)).toBeNull();
        expect(weekFn('2')).toBeNull();
        expect(weekFn(-5)).toBeNull();
    } );
});