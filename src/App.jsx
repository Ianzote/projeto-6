import { useEffect, useState } from 'react';
import { HashRouter, Routes, Route, Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  GlobalStyle, Container, Header, HeaderInterno, Grid, Card, Tag, Tags, Botao,
  Banner, GridProdutos, CardProduto, Overlay, Modal, CarrinhoBox, Footer
} from './styles';
import { adicionar, remover, abrir, fechar, limpar } from './store/carrinhoSlice';
import logo from './assets/logo.svg';
import instagram from './assets/instagram.svg';
import facebook from './assets/facebook.svg';
import twitter from './assets/twitter.svg';

const API = 'https://fake-api-tau.vercel.app/api/efood';
const formataPreco = (valor) => valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });


const restaurantesFallback = [
  { id: 1, titulo: 'Hioki Sushi', destacado: true, tipo: 'Japonesa', avaliacao: 4.9, descricao: 'Peça já o melhor da culinária japonesa no conforto da sua casa! Sushis frescos, sashimis e muito mais.', capa: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=900', cardapio: [
    { id: 101, nome: 'Sushi', descricao: 'Sushi preparado com peixe fresco, arroz temperado e alga nori.', foto: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600', preco: 60.9, porcao: 'de 2 a 3 pessoas' },
    { id: 102, nome: 'Sashimi', descricao: 'Fatias frescas de peixe, servidas com shoyu e gengibre.', foto: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=600', preco: 52.9, porcao: 'de 1 a 2 pessoas' },
    { id: 103, nome: 'Temaki', descricao: 'Cone de alga recheado com arroz, peixe fresco e cream cheese.', foto: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=600', preco: 34.9, porcao: '1 pessoa' }
  ]},
  { id: 2, titulo: 'La Dolce Vita Trattoria', destacado: false, tipo: 'Italiana', avaliacao: 4.6, descricao: 'A La Dolce Vita Trattoria leva a autêntica cozinha italiana até você! Massas artesanais e molhos caseiros.', capa: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=900', cardapio: [
    { id: 201, nome: 'Pizza Margherita', descricao: 'Molho de tomate, mussarela de búfala e manjericão fresco.', foto: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600', preco: 59.9, porcao: 'de 2 a 3 pessoas' },
    { id: 202, nome: 'Espaguete à Carbonara', descricao: 'Massa artesanal com bacon, ovos, queijo parmesão e pimenta.', foto: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600', preco: 44.9, porcao: '1 pessoa' },
    { id: 203, nome: 'Risoto de Funghi', descricao: 'Arroz arbóreo cremoso com cogumelos e parmesão.', foto: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600', preco: 54.9, porcao: '1 pessoa' }
  ]},
  { id: 3, titulo: 'Casa do Burger', destacado: false, tipo: 'Hambúrguer', avaliacao: 4.8, descricao: 'Hambúrgueres artesanais com blend da casa, queijos selecionados e molhos especiais.', capa: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900', cardapio: [
    { id: 301, nome: 'Burger Clássico', descricao: 'Blend 180g, queijo cheddar, alface, tomate e molho da casa.', foto: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600', preco: 32.9, porcao: '1 pessoa' },
    { id: 302, nome: 'Burger Bacon', descricao: 'Blend 180g, bacon crocante, cheddar e cebola caramelizada.', foto: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=600', preco: 38.9, porcao: '1 pessoa' },
    { id: 303, nome: 'Batata Rústica', descricao: 'Batatas rústicas com páprica e maionese temperada.', foto: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600', preco: 19.9, porcao: 'de 1 a 2 pessoas' }
  ]},
  { id: 4, titulo: 'Sabor Brasileiro', destacado: false, tipo: 'Brasileira', avaliacao: 4.7, descricao: 'Comida brasileira de verdade: feijoada, moqueca e pratos que abraçam.', capa: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=900', cardapio: [
    { id: 401, nome: 'Feijoada Completa', descricao: 'Feijoada com arroz, couve, farofa e laranja.', foto: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600', preco: 49.9, porcao: 'de 2 a 3 pessoas' },
    { id: 402, nome: 'Moqueca de Peixe', descricao: 'Peixe cozido no leite de coco com pimentões e coentro.', foto: 'https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?w=600', preco: 64.9, porcao: 'de 2 a 3 pessoas' },
    { id: 403, nome: 'Escondidinho de Carne Seca', descricao: 'Purê de mandioca gratinado com carne seca desfiada.', foto: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=600', preco: 42.9, porcao: '1 pessoa' }
  ]}
];

function Rodape() {
  return (
    <Footer>
      <img className="logo" src={logo} alt="efood" />
      <div className="sociais"><img src={instagram} alt="Instagram" /><img src={facebook} alt="Facebook" /><img src={twitter} alt="Twitter" /></div>
      <p>A efood é uma plataforma para divulgação de estabelecimentos, a responsabilidade pela entrega, qualidade dos produtos é toda do estabelecimento contratado.</p>
    </Footer>
  );
}

function Home() {
  const [restaurantes, setRestaurantes] = useState([]);

  useEffect(() => {
    fetch(`${API}/restaurantes`)
      .then((resposta) => resposta.json())
      .then((dados) => setRestaurantes(Array.isArray(dados) ? dados : restaurantesFallback))
      .catch(() => setRestaurantes(restaurantesFallback));
  }, []);

  return (
    <>
      <Header>
        <Container>
          <img className="logo" src={logo} alt="efood" />
          <p>Viva experiências gastronômicas no conforto da sua casa</p>
        </Container>
      </Header>
      <Container>
        <Grid>
          {restaurantes.map((restaurante) => (
            <Card key={restaurante.id}>
              <img src={restaurante.capa} alt={restaurante.titulo} />
              <Tags>
                {restaurante.destacado && <Tag>Destaque da semana</Tag>}
                <Tag>{restaurante.tipo}</Tag>
              </Tags>
              <div className="conteudo">
                <div className="topo">
                  <h2>{restaurante.titulo}</h2>
                  <strong>{restaurante.avaliacao} ★</strong>
                </div>
                <p>{restaurante.descricao}</p>
                <Link to={`/restaurante/${restaurante.id}`}>
                  <Botao>Saiba mais</Botao>
                </Link>
              </div>
            </Card>
          ))}
        </Grid>
      </Container>
      <Rodape />
    </>
  );
}

function Restaurante() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const itens = useSelector((state) => state.carrinho.itens);
  const [restaurante, setRestaurante] = useState(null);
  const [produtoModal, setProdutoModal] = useState(null);

  useEffect(() => {
    fetch(`${API}/restaurantes/${id}`)
      .then((resposta) => resposta.json())
      .then((dados) => setRestaurante(dados && dados.cardapio ? dados : restaurantesFallback.find((item) => item.id === Number(id))))
      .catch(() => setRestaurante(restaurantesFallback.find((item) => item.id === Number(id))));
  }, [id]);

  if (!restaurante) return <Container><p style={{ padding: '56px 0' }}>Carregando...</p></Container>;

  return (
    <>
      <HeaderInterno>
        <Container>
          <div className="linha">
            <Link to="/">Restaurantes</Link>
            <img className="logo" src={logo} alt="efood" />
            <button type="button" onClick={() => dispatch(abrir())}>
              {itens.length} produto(s) no carrinho
            </button>
          </div>
        </Container>
      </HeaderInterno>
      <Banner style={{ backgroundImage: `url(${restaurante.capa})` }}>
        <Container className="conteudo">
          <span>{restaurante.tipo}</span>
          <h2>{restaurante.titulo}</h2>
        </Container>
      </Banner>
      <Container>
        <GridProdutos>
          {restaurante.cardapio.map((produto) => (
            <CardProduto key={produto.id}>
              <img src={produto.foto} alt={produto.nome} />
              <h3>{produto.nome}</h3>
              <p>{produto.descricao}</p>
              <button type="button" onClick={() => setProdutoModal(produto)}>Adicionar ao carrinho</button>
            </CardProduto>
          ))}
        </GridProdutos>
      </Container>
      <Rodape />
      {produtoModal && (
        <Overlay onClick={() => setProdutoModal(null)}>
          <Modal onClick={(evento) => evento.stopPropagation()}>
            <button type="button" className="fechar" onClick={() => setProdutoModal(null)}>×</button>
            <img src={produtoModal.foto} alt={produtoModal.nome} />
            <div>
              <h3>{produtoModal.nome}</h3>
              <p>{produtoModal.descricao}</p>
              <p>Serve: {produtoModal.porcao}</p>
              <button
                type="button"
                className="adicionar"
                onClick={() => { dispatch(adicionar(produtoModal)); setProdutoModal(null); }}
              >
                Adicionar ao carrinho - {formataPreco(produtoModal.preco)}
              </button>
            </div>
          </Modal>
        </Overlay>
      )}
    </>
  );
}

function Carrinho() {
  const dispatch = useDispatch();
  const { itens, aberto } = useSelector((state) => state.carrinho);
  const [etapa, setEtapa] = useState('carrinho');
  const [pedido, setPedido] = useState('');
  const [form, setForm] = useState({
    receiver: '', description: '', city: '', zipCode: '', number: '', complement: '',
    cardName: '', cardNumber: '', cardCode: '', month: '', year: ''
  });

  if (!aberto) return null;

  const total = itens.reduce((soma, item) => soma + item.preco, 0);
  const muda = (campo) => (evento) => setForm({ ...form, [campo]: evento.target.value });

  async function finalizar() {
    try {
    const resposta = await fetch(`${API}/checkout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        products: itens.map((item) => ({ id: item.id, price: item.preco })),
        delivery: {
          receiver: form.receiver,
          address: {
            description: form.description, city: form.city,
            zipCode: form.zipCode, number: Number(form.number), complement: form.complement
          }
        },
        payment: {
          card: {
            name: form.cardName, number: form.cardNumber, code: Number(form.cardCode),
            expires: { month: Number(form.month), year: Number(form.year) }
          }
        }
      })
    });
    const dados = await resposta.json().catch(() => ({}));
    setPedido(dados.orderId || Math.floor(100000 + Math.random() * 900000).toString());
    setEtapa('sucesso');
    } catch {
      setPedido(Math.floor(100000 + Math.random() * 900000).toString());
      setEtapa('sucesso');
    }
  }

  return (
    <Overlay onClick={() => dispatch(fechar())}>
      <CarrinhoBox onClick={(evento) => evento.stopPropagation()}>
        <button type="button" className="fechar" onClick={() => dispatch(fechar())}>×</button>
        {etapa === 'carrinho' && (
          <>
            {itens.length === 0 && <p>O carrinho está vazio.</p>}
            {itens.map((item) => (
              <div className="item" key={item.id}>
                <img src={item.foto} alt={item.nome} />
                <div>
                  <h4>{item.nome}</h4>
                  <p>{formataPreco(item.preco)}</p>
                </div>
                <button type="button" className="remover" onClick={() => dispatch(remover(item.id))}>🗑</button>
              </div>
            ))}
            <div className="total"><span>Valor total</span><span>{formataPreco(total)}</span></div>
            <button type="button" className="continuar" disabled={itens.length === 0} onClick={() => setEtapa('entrega')}>
              Continuar com a entrega
            </button>
          </>
        )}
        {etapa === 'entrega' && (
          <>
            <h3>Entrega</h3>
            <label>Quem irá receber</label>
            <input value={form.receiver} onChange={muda('receiver')} />
            <label>Endereço</label>
            <input value={form.description} onChange={muda('description')} />
            <label>Cidade</label>
            <input value={form.city} onChange={muda('city')} />
            <div className="linha">
              <div><label>CEP</label><input value={form.zipCode} onChange={muda('zipCode')} /></div>
              <div><label>Número</label><input value={form.number} onChange={muda('number')} /></div>
            </div>
            <label>Complemento (opcional)</label>
            <input value={form.complement} onChange={muda('complement')} />
            <div className="total"><span /></div>
            <button type="button" className="continuar" onClick={() => setEtapa('pagamento')}>Continuar com o pagamento</button>
            <div className="total"><span /></div>
            <button type="button" className="continuar" onClick={() => setEtapa('carrinho')}>Voltar para o carrinho</button>
          </>
        )}
        {etapa === 'pagamento' && (
          <>
            <h3>Pagamento - Valor a pagar {formataPreco(total)}</h3>
            <label>Nome no cartão</label>
            <input value={form.cardName} onChange={muda('cardName')} />
            <div className="linha">
              <div><label>Número do cartão</label><input value={form.cardNumber} onChange={muda('cardNumber')} /></div>
              <div><label>CVV</label><input value={form.cardCode} onChange={muda('cardCode')} /></div>
            </div>
            <div className="linha">
              <div><label>Mês de vencimento</label><input value={form.month} onChange={muda('month')} /></div>
              <div><label>Ano de vencimento</label><input value={form.year} onChange={muda('year')} /></div>
            </div>
            <div className="total"><span /></div>
            <button type="button" className="continuar" onClick={finalizar}>Finalizar pagamento</button>
            <div className="total"><span /></div>
            <button type="button" className="continuar" onClick={() => setEtapa('entrega')}>Voltar para a edição de endereço</button>
          </>
        )}
        {etapa === 'sucesso' && (
          <>
            <h3>Pedido realizado - {pedido}</h3>
            <p>Estamos felizes em informar que seu pedido já está em processo de preparação e, em breve, será entregue no endereço fornecido.</p>
            <p>Lembre-se da importância de higienizar as mãos após o recebimento do pedido, garantindo assim sua segurança e bem-estar durante a refeição.</p>
            <p>Esperamos que desfrute de uma deliciosa e agradável experiência gastronômica. Bom apetite!</p>
            <button
              type="button"
              className="continuar"
              onClick={() => { dispatch(limpar()); setEtapa('carrinho'); }}
            >
              Concluir
            </button>
          </>
        )}
      </CarrinhoBox>
    </Overlay>
  );
}

export default function App() {
  return (
    <HashRouter>
      <GlobalStyle />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/restaurante/:id" element={<Restaurante />} />
      </Routes>
      <Carrinho />
    </HashRouter>
  );
}
