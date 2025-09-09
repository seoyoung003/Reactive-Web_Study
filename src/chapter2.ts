//함수 타입의 호환성
//반환값이 호환되는가 (조건)
type A = () => number;
type B = () => 10;

let a: A = () => 10;
let b: B = () => 10;

a = b;
//Type 'A' is not assignable to type 'B'.
//Type 'number' is not assignable to type '10'.ts(2322)
//에러 발생
// b = a;

//매개변수가 호환되는가

//첫번째 상황= 매개변수의 개수가 같을 때
type C = (value: number) => void;
type D = (value: 10) => void;

let c: C = (value) => {};
let d: D = (value) => {};

// c=d;
d = c;

type Animal = {
  name: string;
};

type Dog = {
  name: string;
  color: string;
};

let animalFunc = (animal: Animal) => {
  console.log(animal.name);
};
let DogFunc = (dog: Dog) => {
  console.log(dog.name);
  console.log(dog.color);
};

//DogFunc에서 animalFunc로 업캐스팅 시 에러 발생
animalFunc = DogFunc;
DogFunc = animalFunc

let testFunc = (animal:Animal) => {
    console.log(animal.name);
    //color속성을 animal은 갖고 있지 않아 에러 발생
  console.log(animal.color);
}

let testFunc2 = (dog: Dog) => {
    //dog타입은 animal의 서브 타입으로 animal이 가진 모든 속성을 갖고 있어서 문제없음
    console.log(dog.name);
 
}


type Func1 = (a: number, b: number) => void;
type Func2 = (a: number) => void;

let func1: Func1 = (a, b) => {};


let func2: Func2 = (a) => {};


func1 = func2;

// Type 'Func1' is not assignable to type 'Func2'.
//   Target signature provides too few arguments. Expected 2 or more, but got 1.ts(2322)
// func2 = func1;
//두번째 상황= 매개변수의 개수가 다를 때
