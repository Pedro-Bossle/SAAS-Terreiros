import { Link } from 'react-router-dom';
import { PageMeta } from '../components/Seo/PageMeta';
import { dominioPublico } from '../lib/plataforma';
import './Plataforma.css';

const RECURSOS: Array<{ titulo: string; itens: string[] }> = [
  {
    titulo: 'Agenda e atendimentos',
    itens: ['Eventos da casa e compromissos internos', 'Atendimento com comanda e recibo', 'Clientes com histórico de visitas'],
  },
  {
    titulo: 'Membros',
    itens: ['Ficha completa com orisás, orumalé, exus e umbanda', 'Cadastro pelo próprio filho, com aprovação', 'Ficha em PDF e planilha'],
  },
  {
    titulo: 'Financeiro',
    itens: ['Mensalidades por filho, com baixa em lote', 'Cobranças avulsas ou parceladas', 'Fluxo de caixa com lançamentos automáticos'],
  },
  {
    titulo: 'Portal do membro',
    itens: ['Comunicados e calendário da casa', 'Débitos e pagamento por Pix', 'Agendamento nos horários livres'],
  },
];

/** Início da plataforma. Cada casa tem o próprio endereço: /<nome-da-casa>. */
export default function Plataforma() {
  return (
    <div className="plat">
      <PageMeta title="Início" path="/" />
      <section className="plat-hero">
        <h1>Gestão completa para casas de religião de matriz africana</h1>
        <p>
          Agenda, membros, mensalidades, caixa, catálogo e portal do membro em um só lugar. Cada casa tem a sua área
          restrita e o seu endereço próprio, e os filhos acompanham tudo pelo celular.
        </p>
        <div className="plat-hero__acoes">
          <Link className="plat-btn plat-btn--ouro" to="/cadastrar-casa">
            Cadastrar minha casa
          </Link>
          <Link className="plat-btn plat-btn--linha" to="/login">
            Entrar
          </Link>
        </div>
      </section>

      <section className="plat-secao">
        <h2>O que a casa ganha</h2>
        <div className="plat-grade">
          {RECURSOS.map((r) => (
            <article key={r.titulo} className="plat-cartao">
              <h3>{r.titulo}</h3>
              <ul>
                {r.itens.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="plat-secao">
        <h2>Como funciona</h2>
        <ol className="plat-passos">
          <li>
            <span>A casa faz o cadastro e o dirigente recebe o acesso por e-mail.</span>
          </li>
          <li>
            <span>A associação libera a casa, que usa tudo grátis por 30 dias.</span>
          </li>
          <li>
            <span>
              Os filhos entram pelo endereço da casa ({dominioPublico()}/nome-da-casa) com CPF ou e-mail e a data de
              nascimento.
            </span>
          </li>
        </ol>
      </section>
    </div>
  );
}
