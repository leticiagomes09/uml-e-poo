class Personagem {
    // Atributos (default - automático)
    #vida
    // Métodos
    constructor(nome, poderDeAtaque) {
        this.nome = nome;
        this.poderDeAtaque = Number(poderDeAtaque);
        this.#vida = 200;

    }

    receberDano(valor) {
        this.#vida -= valor;
        if (this.#vida <= 0) {
            this.#vida = 0;
            return `${this.nome} tomou ${valor} de dano e morreu. HP: ${this.#vida}.`;
        } else {
            return `${this.nome} sofreu ${valor} de dano. HP: ${this.#vida}`;
        }
    }

    exibirStatus() {
        if (this.#vida <= 0) {
            return `${this.nome} foi derrotado! HP: ${this.#vida}.`
        } else {
            return `${this.nome} está vivo! HP: ${this.#vida}.`
        }
    }

}


class Guerreiro extends Personagem {
    constructor(nome, poderDeAtaque, forcaFisica) {
        super(nome, poderDeAtaque);
        this.forcaFisica = forcaFisica;
    }

    atacar(alvo) {
        const dano = this.poderDeAtaque + this.forcaFisica;
        return `${this.nome} deu ${dano} de dno em ${alvo} através de um golpe de espada!`;
    }
}

const guerreiro1 = new Guerreiro('Ares', 45, 30);

class Mago extends Personagem {
    constructor(nome, poderDeAtaque, poderMagico) {
        super(nome, poderDeAtaque);
        this.poderMagico = poderMagico;
    }

    atacar(alvo) {
        const dano = this.poderDeAtaque = (this.poderMagico * 2);

        return `${this.nome} deu ${dano} de dano em ${alvo} utilizando uma magia!`
    }
}

const mago1 = new Mago('Frederico', 90, 20);


console.log('------ STATUS INICIAL ------');
console.log(mago1.exibirStatus());
console.log(guerreiro1.exibirStatus());
console.log('');

console.log('------ ATAQUES ------');

// ataques do guerreiro
const danoDoGuerreiro = guerreiro1.poderDeAtaque + guerreiro1.forcaFisica;
console.log(guerreiro1.atacar(mago1.nome));
console.log(mago1.receberDano(danoDoGuerreiro));
console.log('');

// ataques do mago
const danoDoMago = mago1.poderDeAtaque + (mago1.poderMagico * 2);
console.log(mago1.atacar(guerreiro1.nome));
console.log(guerreiro1.receberDano(danoDoMago));
console.log('');

console.log('------ STATUS FINAL ------');
console.log(mago1.exibirStatus());
console.log(guerreiro1.exibirStatus());
