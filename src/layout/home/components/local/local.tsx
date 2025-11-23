import { Image_map } from '../../../../assets/image';

function Local() {
  return (
    <div className="w-full bg-[#324391] text-white flex flex-col gap-16 p-8">
      <section>
        <div className="flex justify-center">
          <p className="text-center text-2xl font-bold">
            Países que já usam Kangen
          </p>
        </div>
      </section>
      <section>
        <img src={Image_map} alt="" />
      </section>
      <section>
        <div className="flex gap-2">
          <div className="p-4 rounded-lg bg-white text-black text-xl font-bold">
            2
          </div>
          <div className="p-4 rounded-lg bg-white text-black text-xl font-bold">
            9
          </div>
        </div>
      </section>
    </div>
  );
}

export { Local };
