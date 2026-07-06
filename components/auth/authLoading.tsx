import { DNA } from "react-loader-spinner";
import { SiMiro } from "react-icons/si";

export default function AuthLoader() {
  return (
    <div className="h-screen w-full flex flex-col justify-center items-center">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <SiMiro className="h-10 w-10 text-yellow-400" />
        <h3 className="text-3xl font-bold">Boardro</h3>
      </div>
      <DNA
        visible={true}
        height="80"
        width="80"
        ariaLabel="dna-loading"
        wrapperStyle={{}}
        wrapperClass="dna-wrapper"
      />
    </div>
  );
}
