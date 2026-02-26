import { CheckoutService } from "../services/CheckoutService";
import { EmailService } from "../services/EmailService";
import { PedidoRepository } from "../services/PedidoRepository";
import { CarrinhoBuilder } from "../builders/CarrinhoBuilder";
import { Pedido } from "../domain/Pedido";

// Observação: os helpers abaixo representam apenas o objeto `user`.
// O teste anterior construía um `Carrinho` aqui por engano e depois
// passava esse carrinho para `comUser`, gerando perda dos campos do usuário.
const umUsuarioPadrao = { id: 1, nome: 'Padrao User', email: 'padrao@email.com', tipo: 'PADRAO' };
const umUsuarioPremium = { id: 1, nome: 'Premium User', email: 'premium@email.com', tipo: 'PREMIUM' };

// Variáveis utilizadas pelos describes (declaradas no escopo adequado)
let carrinho;
let checkoutService;
let gatewayStub;
let dummyRepository;
let dummyEmailService;


//padrao stub
describe('quando o pagamento falha', () => {
    //Arrange
    beforeEach(() => {

        carrinho = new CarrinhoBuilder()
            .comUser({ id: 1, nome: 'Teste User', email: 'teste@gmail.com', tipo: 'PADRAO' })
            .comItem({ nome: 'Item 1', preco: 10 })
            .build();

        gatewayStub = {
            cobrar: jest.fn().mockResolvedValue({ success: false })
        };

        dummyRepository = { salvar: jest.fn() };
        dummyEmailService = { enviarEmail: jest.fn() };

        checkoutService = new CheckoutService(gatewayStub, dummyRepository, dummyEmailService);

    });

    test('retorna null quando o pagamento falha e não chama dependências externas', async () => {
        //Act
        const pedido = await checkoutService.processarPedido(carrinho, '1234-5678');

        //Assert
        expect(pedido).toBeNull();
        expect(gatewayStub.cobrar).toHaveBeenCalledTimes(1);
        expect(dummyRepository.salvar).not.toHaveBeenCalled();
        expect(dummyEmailService.enviarEmail).not.toHaveBeenCalled();

    });

});

//padrao mock
describe('quando um cliente Premium finaliza a compra', () => {
    let carrinho;
    let checkoutService;
    let gatewayStub;
    let PedidoRepositoryStub;
    let emailMock;

    beforeEach(() => {
        carrinho = new CarrinhoBuilder()
            .comUser(umUsuarioPremium)
            .comItem({ nome: 'Item caro', preco: 200 })
            .build();

        gatewayStub = { cobrar: jest.fn().mockResolvedValue({ success: true }) };
        PedidoRepositoryStub = {
  salvar: jest.fn().mockResolvedValue(new Pedido(1, carrinho, 180, 'PROCESSADO'))
};

        emailMock = { enviarEmail: jest.fn().mockResolvedValue('ok') };

        checkoutService = new CheckoutService(gatewayStub, PedidoRepositoryStub, emailMock);
    });

    test('verifica se o pagamento foi realizado com desconto', async () => {
        const pedido = await checkoutService.processarPedido(carrinho, '1234-5678');

        expect(gatewayStub.cobrar).toHaveBeenCalledWith(180, '1234-5678');
        expect(emailMock.enviarEmail).toHaveBeenCalledTimes(1);
        expect(emailMock.enviarEmail).toHaveBeenCalledWith(
            'premium@email.com',
            'Seu Pedido foi Aprovado!',
            'Pedido 1 no valor de R$180'
        );
    });
});



