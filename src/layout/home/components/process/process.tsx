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
          <img
            src={Image_filter}
            alt="Água Eletróolse"
            className="rounded-lg"
          />
        </section>

        <section>
          <div className="flex flex-col justify-center ">
            <ul className="space-y-2 mt-2">
              <ol>
                <p className="*:mr-1">
                  <span className="font-bold">1. Filtragem avançada:</span>
                  <span>remove cloro, impurezas e metais pesados.</span>
                </p>
              </ol>
              <ol>
                <p className="*:mr-1">
                  <span className="font-bold">
                    2. Eletrólise em placas de titânio banhadas a platina:
                  </span>
                  <span>processo utilizado no Japão desde os anos 70.</span>
                </p>
              </ol>
              <ol>
                <p className="*:mr-1">
                  <span className="font-bold">
                    3. Água gerada mede pH e ORP:
                  </span>
                  <span>
                    produzindo tipos diferentes para beber, cozinhar e até
                    limpeza.
                  </span>
                </p>
              </ol>
              <ol>
                <p className="*:mr-1">
                  <span className="font-bold">4. Pronto.</span>
                  <span>Você nunca mais compra galões.</span>
                </p>
              </ol>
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

        <div className="flex items-center gap-22">
          <section>
            <img
              src={Image_filter}
              alt="Água Eletrólise"
              className="rounded-lg max-w-[118%]"
            />
          </section>

          <section className="flex flex-col gap-6">
            <div>
              <ul className="space-y-4 mt-4">
                <ol>
                  <p className="*:mr-1">
                    <span className="font-bold">1. Filtragem avançada:</span>
                    <span>remove cloro, impurezas e metais pesados.</span>
                  </p>
                </ol>
                <ol>
                  <p className="*:mr-1">
                    <span className="font-bold">
                      2. Eletrólise em placas de titânio banhadas a platina:
                    </span>
                    <span>processo utilizado no Japão desde os anos 70.</span>
                  </p>
                </ol>
                <ol>
                  <p className="*:mr-1">
                    <span className="font-bold">
                      3. Água gerada mede pH e ORP:
                    </span>
                    <span>
                      produzindo tipos diferentes para beber, cozinhar e até
                      limpeza.
                    </span>
                  </p>
                </ol>
                <ol>
                  <p className="*:mr-1">
                    <span className="font-bold">4. Pronto.</span>
                    <span>Você nunca mais compra galões.</span>
                  </p>
                </ol>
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
