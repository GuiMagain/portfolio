import FundoCircuitos from './components/FundoCircuitos';
import Header from './components/Header';
import SobreMim from './sections/SobreMim';
import Projetos from './sections/Projetos';
import Habilidades from './sections/Habilidades';
import Contato from './sections/Contato';

export default function App() {
  return (
    <>
    <FundoCircuitos />
    <Header />
    <main>
      <SobreMim />
      <Projetos />
      <Habilidades />
      <Contato />
    </main>
    </>
  );
}