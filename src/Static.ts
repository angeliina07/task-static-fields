class TestClass {
    // 1. Публичное поле counter с начальным значением 0
    counter: number = 0;

    // 2. Публичное статическое поле counterStatic с начальным значением 0
    static counterStatic: number = 0;

    // 3. Публичный статический метод PI, возвращающий Math.PI
    static PI(): number {
        return Math.PI;
    }

    // 4. Публичный статический метод ceil, возвращающий число округлённое в большую сторону
    static ceil(num: number): number {
        return Math.ceil(num);
    }
}

export default TestClass;
