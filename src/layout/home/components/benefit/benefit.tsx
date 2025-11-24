import {
  IconCheck,
  IconEnergy,
  IconFamily,
  IconHerb,
  IconRocket,
  IconWater,
} from '../../../../assets/icons';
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
          <img
            src={Image_benefit}
            alt="Água Eletrólise"
            className="rounded-lg"
          />
        </section>

        <section>
          <div className="flex flex-col justify-center">
            <p className="flex items-start gap-2">
              <img src={IconHerb} alt="Check Icon" />
              <span className="font-bold">
                Hidratação que você sente na pele e na energia
              </span>
            </p>
            <p className="ml-1">
              Você bebe e o corpo absorve rápido — a sensação de “leveza” é
              imediata.
            </p>
          </div>
        </section>

        <section>
          <div className="flex flex-col justify-center">
            <p className="flex items-start gap-2">
              <img src={IconEnergy} alt="Check Icon" />
              <span className="font-bold">Menos cansaço ao longo do dia</span>
            </p>
            <p className="ml-1">
              Com hidrogênio molecular ajudando o corpo a combater estresse
              oxidativo.
            </p>
          </div>
        </section>

        <section>
          <div className="flex flex-col justify-center">
            <p className="flex items-start gap-2">
              <img src={IconWater} alt="Check Icon" />
              <span className="font-bold">
                Alimentação saudável e livre de impurezas
              </span>
            </p>
            <p className="ml-1">
              Seus alimentos ficam mais saborosos, como se fossem mais frescos
              além de retirar agrotóxicos
            </p>
          </div>
        </section>

        <section>
          <div className="flex flex-col justify-center">
            <p className="flex items-start gap-2">
              <img src={IconFamily} alt="Check Icon" />
              <span className="font-bold">Família toda se beneficia</span>
            </p>
            <p className="ml-1">
              Crianças amam o sabor e pedem mais. Quem bebe nunca quer outra.
              (Sim, é real.)
            </p>
          </div>
        </section>

        <section>
          <div className="flex flex-col justify-center">
            <p className="flex items-start gap-2">
              <img src={IconRocket} alt="Check Icon" />
              <span className="font-bold">
                Melhor performance física e mental
              </span>
            </p>
            <p className="ml-1">
              Hidratação celular é combustível de alta performance.
            </p>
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
            <img
              src={Image_benefit}
              alt="Água Eletrólise"
              className="rounded-lg"
            />
          </section>

          <section className="flex flex-col gap-6">
            <div>
              <p className="flex items-start gap-2">
                <img src={IconHerb} alt="Check Icon" />
                <span className="font-bold">
                  Hidratação que você sente na pele e na energia
                </span>
              </p>
              <p className="ml-1">
                Você bebe e o corpo absorve rápido — a sensação de “leveza” é
                imediata.
              </p>
            </div>

            <div>
              <p className="flex items-start gap-2">
                <img src={IconEnergy} alt="Check Icon" />
                <span className="font-bold">Menos cansaço ao longo do dia</span>
              </p>
              <p className="ml-1">
                Com hidrogênio molecular ajudando o corpo a combater estresse
                oxidativo.
              </p>
            </div>

            <div>
              <p className="flex items-start gap-2">
                <img src={IconWater} alt="Check Icon" />
                <span className="font-bold">
                  Alimentação saudável e livre de impurezas
                </span>
              </p>
              <p className="ml-1">
                Seus alimentos ficam mais saborosos, como se fossem mais frescos
                além de retirar agrotóxicos
              </p>
            </div>

            <div>
              <p className="flex items-start gap-2">
                <img src={IconFamily} alt="Check Icon" />
                <span className="font-bold">Família toda se beneficia</span>
              </p>
              <p className="ml-1">
                Crianças amam o sabor e pedem mais. Quem bebe nunca quer outra.
                (Sim, é real.)
              </p>
            </div>

            <div>
              <p className="flex items-start gap-2">
                <img src={IconRocket} alt="Check Icon" />
                <span className="font-bold">
                  Melhor performance física e mental
                </span>
              </p>

              <p className="ml-1">
                Hidratação celular é combustível de alta performance.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export { Benefit };
