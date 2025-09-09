//함수 타입 표현식
type Opertaion = (a: number, b: number) => number;// => number 반환값의 타입을 정의

//선언한 함수 타입을 사용함으로써 함수 선언식에 직접 타입을 정의하지 않아도됨
const add: (a: number, b: number)  => number = (a, b) => a+b;
const sub: Opertaion = (a,b) => a-b;

//호출시그니쳐(콜 시그니쳐)

type Opertaion2 = {
    (a:number, b:number): number;
    name: String;
}

const add2: Opertaion2 = (a, b) => a+b;
const sub2: Opertaion2 = (a,b) => a-b;