import { Image_banner, Image_banner_mobile } from '../../../../assets/image';

function Banner() {
  return (
    <div className="relative h-screen w-full pt-16 pb-4 px-4 md:pt-20 md:px-12">
      <div
        className="lg:hidden absolute inset-0 bg-cover bg-no-repeat opacity-70 z-[-1] bg-position-[5%_center] "
        style={{
          backgroundImage: `url(${Image_banner_mobile})`,
        }}
      />

      <div
        className="hidden lg:block absolute inset-0 bg-cover bg-no-repeat opacity-70 z-[-1]"
        style={{
          backgroundImage: `url(${Image_banner})`,
        }}
      />

      <section className="mt-14 px-4 py-2 font-bold rounded-lg bg-white/20 backdrop-blur-md shadow-[0_20px_20px_rgba(0,0,0,0.2)] md:px-6 md:py-4 lg:hidden">
        <p className="text-2xl">A água que não apenas hidrata:</p>
        <p>transforma sua energia, seu bem-estar e a saúde da sua família</p>
      </section>

      <section className="hidden lg:flex absolute top-48 right-24 flex-col gap-12 w-[612px]">
        <div className="font-bold text-2xl">
          <p>A água que não apenas hidrata:</p>
          <p>transforma sua energia, seu bem-estar e a saúde da sua família</p>
        </div>

        <div className="text-center px-6">
          <p className="*:mr-1">
            <span>
              A verdade é simples: o que determina a qualidade da sua saúde não
              é quanto de água você bebe… mas
            </span>
            <span className="font-bold">qual</span>
            <span>água você bebe.</span>
          </p>
        </div>

        <button className="text-white text-xl rounded-[60px] bg-[#33BD3C] px-4 py-2">
          Quero saber se a Kangen é pra mim
        </button>

        <div className="text-center px-20">
          <p>
            Tecnologia japonesa utilizada há mais de 50 anos em hospitais e
            lares em 27 países.
          </p>
        </div>
      </section>

      <section className="absolute bottom-4 flex flex-col justify-center px-8 lg:hidden">
        <div className="text-center">
          <p>
            A verdade é simples: o que determina a qualidade da sua saúde não é
            quanto de água você bebe… mas qual água você bebe.
          </p>
        </div>

        <button className="text-white rounded-[60px] bg-[#33BD3C] px-4 py-2 mt-2">
          Quero saber se a Kangen é pra mim
        </button>

        <div className="text-center mt-2">
          <p>
            Tecnologia japonesa utilizada há mais de 50 anos em hospitais e
            lares em 27 países.
          </p>
        </div>
      </section>
    </div>
  );
}

export { Banner };
