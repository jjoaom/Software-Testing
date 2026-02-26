import { Carrinho } from "../domain/Carrinho";
import {User} from "../domain/User";

class CarrinhoBuilder{
    constructor(id, nome, email, tipo){
        this.user = {id:id,nome:nome,email:email,tipo:tipo};
        this.itens = [];
    }

    comUser(user) {
    this.user = user instanceof User ? user : new User(user.id, user.nome, user.email, user.tipo);
    return this;
}

    comItem(item){
        this.itens.push(item);
        return this;
    }

    comItens(itens){
        this.itens = [...this.itens, ...itens];
        return this;
    }

    limparItens(){
        this.itens = [];
        return this;
    }

    build(){
        return new Carrinho(this.user, this.itens);
    }
}

export { CarrinhoBuilder };