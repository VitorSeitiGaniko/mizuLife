import { Image_benefit } from '../../../../assets/image';

function Benefit() {
  return (
    <div className="min-h-screen w-full flex justify-center p-8">
      <div className=" flex flex-col justify-evenly gap-8 md:items-center md:text-center lg:hidden">
        <section>
          <div className="flex justify-center">
            <p className="text-center text-xl font-bold">
              O que você sente quando muda para a água Kangen®?
            </p>
          </div>
        </section>

        <section>
          <img src={Image_benefit} alt="Água Eletrólise" />
        </section>

        <section>
          <div className="flex flex-col justify-center">
            <p>Menos cansaço ao longo do dia</p>

            <p>
              Com hidrogênio molecular ajudando o corpo a combater estresse
              oxidativo.
            </p>
          </div>
        </section>

        <section>
          <div className="flex flex-col justify-center">
            <p>Alimentação saudável e livre de impurezas</p>

            <p>
              Seus alimentos ficam mais saborosos, como se fossem mais frescos
              além de retirar agrotóxicos
            </p>
          </div>
        </section>

        <section>
          <div className="flex flex-col justify-center">
            <p>Família toda se beneficia</p>

            <p>
              Crianças amam o sabor e pedem mais. Quem bebe nunca quer outra.
              (Sim, é real.)
            </p>
          </div>
        </section>

        <section>
          <div className="flex flex-col justify-center">
            <p>Melhor performance física e mental</p>

            <p>Hidratação celular é combustível de alta performance.</p>
          </div>
        </section>

        <section>
          <button className="text-white rounded-[60px] bg-[#33BD3C] px-4 py-2 mt-2">
            Entre em contato
          </button>
        </section>
      </div>

      <div className="hidden lg:flex flex-col justify-evenly items-center lg:w-[960px]">
        <div>
          <p className="text-center text-xl font-bold">
            O que você sente quando muda para a água Kangen®?
          </p>
        </div>

        <div className="flex items-center gap-16">
          <section>
            <img src={Image_benefit} alt="Água Eletrólise" />
          </section>

          <section className="flex flex-col gap-6">
            <div>
              <p>Menos cansaço ao longo do dia</p>
              <p>
                Com hidrogênio molecular ajudando o corpo a combater estresse
                oxidativo.
              </p>
            </div>

            <div>
              <p>Alimentação saudável e livre de impurezas</p>
              <p>
                Seus alimentos ficam mais saborosos, como se fossem mais frescos
                além de retirar agrotóxicos
              </p>
            </div>

            <div>
              <p>Família toda se beneficia</p>
              <p>
                Crianças amam o sabor e pedem mais. Quem bebe nunca quer outra.
                (Sim, é real.)
              </p>
            </div>

            <div>
              <p>Melhor performance física e mental</p>

              <p>Hidratação celular é combustível de alta performance.</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export { Benefit };
