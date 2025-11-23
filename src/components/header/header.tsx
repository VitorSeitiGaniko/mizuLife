import { Logo } from '../../assets/image';

function Header() {
  return (
    <div className="w-full bg-white shadow-md fixed z-10 p-3">
      <div className="flex justify-around">
        <div className="flex items-center gap-2">
          <img src={Logo} className="h-14" alt="Mizu Life Kangen Logo" />
          <h1 className="font-manrope font-regular text-2xl ">MizuLife</h1>
        </div>

        <div className="my-auto">
          <button className="text-white text-sm rounded-[60px] bg-[#324391] px-4 py-2">
            Entre em contato
          </button>
        </div>
      </div>
    </div>
  );
}

export { Header };
