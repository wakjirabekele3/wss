'use client';
import react from "react";
import {Button} from "@/components/ui/button";
import { toast } from "sonner";
const Text = () => {
    const handleClick = (mode) => {
        mode ? toast.success("Button clicked!") : toast.error("An error occurred!");
    }
  return (
    <div >
        <Button className="bg-red-600" variant="default" size="default" onClick={() => handleClick(true)}>
            click me
        </Button>
    </div>
  );
};
export default Text;