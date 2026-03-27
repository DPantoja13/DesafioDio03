class hero{
    constructor (name, age, type){
        this.name = name;
        this.age = age;
        this.type = type;
    }
    types() {
        return this.type
    }

    atk() {
                if (this.type === "Guerreiro") {
            return "Espada";
        } else if (this.type === "Mago") {
            return "Magia";
        } else if (this.type === "Monge") {
            return "Artes Marciais";
        } else if (this.type === "Ninja") {
            return "Shuriken";
        }
    }

    res() {
        console.log(`O ${this.types()} atacou usando ${this.atk()}`)
    }
}

let final = new hero("Jorge", 52, "Monge")

final.res()