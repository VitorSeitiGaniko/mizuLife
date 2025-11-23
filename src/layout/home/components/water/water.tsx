import { Image_water, Image_water_desktop } from '../../../../assets/image';

function Water() {
  return (
    <div className="relative h-screen w-full flex flex-col justify-evenly px-8 text-white md:py-8 md:items-center md:text-center lg:text-start">
      <div
        className="absolute lg:hidden inset-0 bg-cover bg-no-repeat opacity-90 z-[-1]"
        style={{
          backgroundImage: `url(${Image_water})`,
          backgroundPositionX: '-80px',
        }}
      />

      <div
        className="hidden lg:block absolute inset-0 bg-cover bg-no-repeat opacity-90 z-[-1]"
        style={{
          backgroundImage: `url(${Image_water_desktop})`,
        }}
      />

      <div className="absolute inset-0 bg-[#1E1E1E]/64 z-[-1]" />

      <section className="lg:w-[960px]">
        <div className="flex justify-center">
          <p className="text-center text-xl font-bold">
            Seu corpo é 70% água — mas quase ninguém se pergunta que tipo de
            água está colocando pra dentro
          </p>
        </div>
      </section>

      <section className="lg:w-[960px]">
        <div className="flex flex-col gap-4 justify-center md:items-center lg:items-start">
          <p>
            A indústria quer que você acredite que todas as águas são iguais.
          </p>

          <p>Mas isso não é verdade.</p>

          <p className="*:mr-1">
            <span>A maior parte das águas que você</span>
            <span className="font-bold">consome</span>
            <span>e utiliza para</span>
            <span className="font-bold">cozinhar</span>
            <span>passa por processos que:</span>
          </p>

          <ul className="md:text-start font-bold">
            <li>• Retiram minerais essenciais;</li>
            <li>• Deixam resíduos ácidos</li>
            <li>• Possuem baixa capacidade antioxidante</li>
            <li>• E não ajudam na hidratação celular profunda</li>
          </ul>
        </div>
      </section>

      <section className="lg:w-[960px]">
        <div>
          <p className="*:mr-1">
            <span>Enquanto isso, a</span>
            <span className="font-bold">Kangen®</span>
            <span>
              faz o oposto — ela devolve sua água ao estado original, como a
              natureza pretendia.
            </span>
          </p>
        </div>
      </section>
    </div>
  );
}

export { Water };
