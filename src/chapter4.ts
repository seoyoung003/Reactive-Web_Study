//사용자 정의 타입 가드

type Dog = {
    name: string;
    isBark: boolean;
}

type Cat = {
    name: string;
    isScratch: boolean;
}

type Animal = Dog | Cat;


function isDog(animal: Animal): animal is Dog {
    return (animal as Dog).isBark !== undefined
}


//서로소 없이 타입 좁히기
function warning(animal: Animal) {
    if(isDog(animal)){
        animal//(parameter) animal: Dog 도그 타입으로 잘 추론됨

    } else if("isScrach" in animal){

    }

}