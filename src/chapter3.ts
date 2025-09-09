//함수 오버로딩

//오버로드 시그니쳐 - 함수의 구현부 없이 선언식만 써놓은 것

//This overload signature is not compatible with its implementation signature.ts(2394)
function func(a: number): void;
function func(a: number, b: number, c: number): void;


//실제 구현부
function func(a: number, b?: number, c?: number) {
    if(typeof b == "number" && typeof c == "number") {
        console.log(a+b+c);
    } else {
        console.log(a * 20);
    }
}

//어떤 함수가 오버로드 시그니쳐를 가지고 있으면 함수 호출 시 인수들의 타입이 구현부에 정의된 매개변수 개수나 타입을 따르지 않는다.

func();//X
func(1);//O
func(1, 2)//X
func(1, 2, 3)//O