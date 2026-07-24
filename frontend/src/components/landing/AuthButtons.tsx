import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const AuthButtons = () => {
  return (
    <div className="hidden items-center gap-4 md:flex">
      <Button
        variant="ghost"
        className="text-sm font-medium text-gray-300 hover:bg-transparent hover:text-white"
      >
        Login
      </Button>

      <Button
        className="group rounded-xl bg-violet-600 px-5 text-sm font-semibold text-white hover:bg-violet-500"
      >
        Sign Up

        <ArrowRight
          className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
        />
      </Button>
    </div>
  );
};

export default AuthButtons;