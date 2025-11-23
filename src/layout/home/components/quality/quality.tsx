import { Image_selo } from '../../../../assets/image';

function Quality() {
  return (
    <div className="min-h-screen w-full flex flex-col justify-evenly p-8">
      <section>
        <div className="flex justify-center">
          <p className="text-center text-2xl font-bold">
            Certificada internacionalmente com altos padrões de qualidade
          </p>
        </div>
      </section>

      <div className="flex flex-col justify-evenly items-center lg:flex-row">
        <section className="flex flex-col justify-center items-center">
          <img className="block" src={Image_selo} alt="Água Eletróolse" />
          <p className="text-center">
            A Enagic® é certificada pela ISO 9001 (Gestão de Qualidade) e ISO
          </p>
        </section>

        <section className="flex flex-col justify-center items-center">
          <img src={Image_selo} alt="Água Eletróolse" />
          <p className="text-center">
            A Enagic® é certificada pela ISO 9001 (Gestão de Qualidade) e ISO
          </p>
        </section>

        <section className="flex flex-col justify-center items-center">
          <img src={Image_selo} alt="Água Eletróolse" />
          <p className="text-center">
            A Enagic® é certificada pela ISO 9001 (Gestão de Qualidade) e ISO
          </p>
        </section>

        <section className="flex flex-col justify-center items-center">
          <img src={Image_selo} alt="Água Eletróolse" />
          <p className="text-center">
            A Enagic® é certificada pela ISO 9001 (Gestão de Qualidade) e ISO
          </p>
        </section>
      </div>
    </div>
  );
}

export { Quality };
