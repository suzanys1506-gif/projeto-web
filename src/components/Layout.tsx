import Cabecalho from "./Cabecalho";

import Page from "./Page";
import Equipe from "./Equipe";
import Rodape from "./Rodape";

export default function Layout() {
  return (
    <>
      <Cabecalho />

      <main className="max-w-7xl mx-auto p-6">
        <section className="grid md:grid-cols-5 gap-6">
          <aside className="md:col-span-1">
            
          </aside>

          <section className="md:col-span-3">
            <div className="site-container">
              <Page />
              <Equipe />
            </div>
          </section>

          
        </section>
      </main>

      <Rodape />
    </>
  );
}
