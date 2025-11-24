import { IconCheck } from '../../../../assets/icons';
import { Image_Eletrolyze } from '../../../../assets/image';

function Hydrogen() {
  return (
    <div className="min-h-screen w-full bg-linear-to-b from-[#324391] to-[#A4ADD8] text-white flex justify-center p-8">
      <div className="flex flex-col justify-evenly gap-8 md:text-center md:items-center lg:hidden">
        <section>
          <div className="flex justify-center">
            <p className="text-center text-xl font-bold">
              O que faz a água Kangen® ser diferente de todas
            </p>
          </div>
        </section>

        <section>
          <div className="flex flex-col justify-center">
            <p className="*:mr-1">
              <span>A</span>
              <span className="font-bold">Kangen®</span>
              <span>não é só uma “água alcalina”.</span>
            </p>

            <p className="*:mr-1">
              <span>Ela é água</span>
              <span className="font-bold">hidrogenada</span>
              <span>e</span>
              <span className="font-bold">ionizada.</span>
            </p>
          </div>
        </section>

        <section>
          <div className="flex flex-col justify-center">
            <p>
              Esse é o ponto que muda tudo — e é onde sua hidratação realmente
              acontece.
            </p>
          </div>
        </section>

        <section>
          <img
            src={Image_Eletrolyze}
            alt="Água Eletrólise"
            className="rounded-lg"
          />
        </section>

        <section>
          <div className="flex flex-col justify-center">
            <p> Essa água passa por um processo de eletrólise que:</p>

            <ul className="md:text-start space-y-2 mt-2">
              <li className="flex items-start gap-2">
                <img src={IconCheck} alt="Check Icon" />
                <p className="*:mr-1">
                  <span>Carrega o líquido com</span>
                  <span className="font-bold">hidrogênio molecular</span>
                  <span>(um dos antioxidantes mais potentes conhecidos)</span>
                </p>
              </li>
              <li className="flex items-start gap-2">
                <img src={IconCheck} alt="Check Icon" />
                <p className="*:mr-1">
                  <span>Transforma a estrutura da água para</span>
                  <span className="font-bold">melhorar a absorção</span>
                </p>
              </li>
              <li className="flex items-start gap-2">
                <img src={IconCheck} alt="Check Icon" />
                <p className="*:mr-1">
                  <span>Entrega um ORP negativo (mais poder</span>
                  <span className="font-bold">antioxidante)</span>
                </p>
              </li>
              <li className="flex items-start gap-2">
                <img src={IconCheck} alt="Check Icon" />
                <p className="*:mr-1">
                  <span>Mantém os minerais naturais que seu corpo precisa</span>
                  <span>
                    <span className="font-bold">minerais naturais</span>
                  </span>
                  <span>que seu corpo precisa</span>
                </p>
              </li>
            </ul>
          </div>
        </section>
      </div>

      <div className="hidden lg:flex flex-col justify-evenly items-center lg:w-[960px]">
        <div>
          <p className="text-center text-xl font-bold">
            O que faz a água Kangen® ser diferente de todas
          </p>
        </div>

        <div className="flex items-center gap-16">
          <section className="flex flex-col gap-6">
            <div>
              <p className="*:mr-1">
                <span>A</span>
                <span className="font-bold">Kangen®</span>
                <span>não é só uma “água alcalina”.</span>
              </p>

              <p className="*:mr-1">
                <span>Ela é água</span>
                <span className="font-bold">hidrogenada</span>
                <span>e</span>
                <span className="font-bold">ionizada.</span>
              </p>
            </div>

            <div>
              <p>
                Esse é o ponto que muda tudo — e é onde sua hidratação realmente
                acontece.
              </p>
            </div>

            <div>
              <p> Essa água passa por um processo de eletrólise que:</p>

              <ul className="space-y-4 mt-4">
                <li className="flex items-start gap-2">
                  <img src={IconCheck} alt="Check Icon" />
                  <p className="*:mr-1">
                    <span>Carrega o líquido com</span>
                    <span className="font-bold">hidrogênio molecular</span>
                    <span>(um dos antioxidantes mais potentes conhecidos)</span>
                  </p>
                </li>
                <li className="flex items-start gap-2">
                  <img src={IconCheck} alt="Check Icon" />
                  <p className="*:mr-1">
                    <span>Transforma a estrutura da água para</span>
                    <span className="font-bold">melhorar a absorção</span>
                  </p>
                </li>
                <li className="flex items-start gap-2">
                  <img src={IconCheck} alt="Check Icon" />
                  <p className="*:mr-1">
                    <span>Entrega um ORP negativo (mais poder</span>
                    <span className="font-bold">antioxidante)</span>
                  </p>
                </li>
                <li className="flex items-start gap-2">
                  <img src={IconCheck} alt="Check Icon" />
                  <p className="*:mr-1">
                    <span>
                      Mantém os minerais naturais que seu corpo precisa
                    </span>
                    <span>
                      <span className="font-bold">minerais naturais</span>
                    </span>
                    <span>que seu corpo precisa</span>
                  </p>
                </li>
              </ul>
            </div>
          </section>

          <section>
            <img
              src={Image_Eletrolyze}
              alt="Água Eletrólise"
              className="rounded-lg max-w-[130%]"
            />
          </section>
        </div>
      </div>
    </div>
  );
}

export { Hydrogen };
