//어떤 타입의 매개변수를 받고 어떤 타입의 결과값을 반환하는지 이야기
function fuc(a:number,b:number) {
    return a + b;
}

//화살표 함수 타입 정의 방법
const add = (a:number, b:number) => a+b;

function introduce(name = "김서영", age:number, tall?:number) {

    console.log(name)

    if(typeof tall == "number") {
    console.log(tall + 10)

    }
}

function getSum(...rest: [number, number]) {
    let sum = 0;
    rest.forEach((num) => (sum += num))
    
    return sum;

}

