import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { OrganizationProfile } from "@clerk/nextjs";
import { Plus, X } from "lucide-react";

export default function InviteButton() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Plus className="mr-2 h-4 w-4" />
          Invite Members
        </Button>
      </DialogTrigger>

      <DialogContent
        showCloseButton={false}
        className="max-w-[880px] border-none bg-transparent p-0"
      >
        <div className="relative">
          <DialogClose asChild>
            <button className="absolute right-4 top-4 z-50 rounded-full bg-white p-2 shadow-md hover:bg-gray-100
            cursor-pointer">
              <X className="h-4 w-4" />
            </button>
          </DialogClose>

          <OrganizationProfile routing="hash" />
        </div>
      </DialogContent>
    </Dialog>
    // <Dialog>
    //   <DialogTrigger asChild>
    //     <Button variant={"outline"}>
    //       <Plus className="h-4 w-4 mr-2" />
    //       Invite Members
    //     </Button>
    //   </DialogTrigger>
    //   <DialogContent className="p-0 bg-transparent border-none max-w-[880px]">
    //       <OrganizationProfile routing="hash" />
    //   </DialogContent>
    // </Dialog>
  );
}
