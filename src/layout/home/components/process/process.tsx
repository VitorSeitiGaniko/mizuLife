import { Image_filter } from '../../../../assets/image';

function Process() {
  return (
    <div className="h-screen w-full bg-[#324391] text-white flex justify-center p-8">
      <div className="flex flex-col justify-evenly md:items-center md:text-center lg:hidden">
        <section>
          <div className="flex justify-center">
            <p className="text-center text-xl font-bold">
              Como a máquina transforma a água da sua torneira em água premium?
            </p>
          </div>
        </section>

        <section>
          <img src={Image_filter} alt="Água Eletróolse" />
        </section>

        <section>
          <div className="flex flex-col justify-center ">
            <ul className="">
              <ol>
                Filtragem avançada: remove cloro, impurezas e metais pesados.
              </ol>
              <ol>
                Eletrólise em placas de titânio banhadas a platina: processo
                utilizado no Japão desde os anos 70.
              </ol>
              <ol>
                Água gerada mede pH e ORP: produzindo tipos diferentes para
                beber, cozinhar e até limpeza.
              </ol>
              <ol>Pronto. Você nunca mais compra galões.</ol>
            </ul>
          </div>
        </section>

        <section>
          <div className="flex flex-col justify-center ">
            <p>
              Economia real: você para de comprar garrafas e galões para sempre.
            </p>
          </div>
        </section>
      </div>

      <div className="hidden lg:flex flex-col justify-evenly items-center lg:w-[960px]">
        <div>
          <p className="text-center text-xl font-bold">
            Como a máquina transforma a água da sua torneira em água premium?
          </p>
        </div>

        <div className="flex items-center gap-16">
          <section>
            <img src={Image_filter} alt="Água Eletrólise" />
          </section>

          <section className="flex flex-col gap-6">
            <div>
              <ul className="">
                <ol>
                  Filtragem avançada: remove cloro, impurezas e metais pesados.
                </ol>
                <ol>
                  Eletrólise em placas de titânio banhadas a platina: processo
                  utilizado no Japão desde os anos 70.
                </ol>
                <ol>
                  Água gerada mede pH e ORP: produzindo tipos diferentes para
                  beber, cozinhar e até limpeza.
                </ol>
                <ol>Pronto. Você nunca mais compra galões.</ol>
              </ul>
            </div>

            <div>
              <p>
                Economia real: você para de comprar garrafas e galões para
                sempre.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export { Process };
