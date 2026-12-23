function getSquareNumbers(arr: number[]): { number: number; square: number }[] {
    return arr.map((number) => {
        return {
            number: number,
            square: number * 2
        };
    });

}
const arr: number[] = [4, 5, 6, 7, 8];
console.log(getSquareNumbers(arr));