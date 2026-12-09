import AreaEntrega from '../components/AreaEntrega';
import Cardapio from '../components/Cardapio';
import ComoFunciona from '../components/ComoFunciona';
import Contato from '../components/Contato';
import Crocancia from '../components/Crocancia';
import FaixaMarca from '../components/FaixaMarca';
import Heroi from '../components/Heroi';

/** Landing page do K-BAP: vende o balde e leva para o pedido online. */
export default function Inicio() {
  return (
    <>
      <Heroi />
      <FaixaMarca />
      <ComoFunciona />
      <Crocancia />
      <Cardapio />
      <AreaEntrega />
      <Contato />
    </>
  );
}
